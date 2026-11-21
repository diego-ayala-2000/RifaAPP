// Hoja de tickets para recortar y poner en la caja del sorteo.
// Se abre desde admin.html: imprimir.html?k=<clave>&estado=approved|all
const params = new URLSearchParams(location.search);
const ADMIN_KEY = params.get('k') || params.get('key') || '';
const STATUS = params.get('estado') === 'all' ? 'all' : 'approved';
const PER_PAGE = 20;

const accessDenied = document.getElementById('accessDenied');
const toolbarCard = document.getElementById('toolbarCard');
const printSummary = document.getElementById('printSummary');
const printBtn = document.getElementById('printBtn');
const sheets = document.getElementById('sheets');

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// 912345678 → +56 9 1234 5678
function formatPhone(value) {
  const digits = String(value || '').replace(/\D/g, '');
  const local = digits.length === 11 && digits.startsWith('56') ? digits.slice(2) : digits;
  if (local.length === 9) {
    return `+56 ${local[0]} ${local.slice(1, 5)} ${local.slice(5)}`;
  }
  return value || '—';
}

function ticketHtml(item, raffleName) {
  return `
    <div class="draw-ticket">
      <div class="t-raffle">${escapeHtml(raffleName)}</div>
      <div class="t-number"><small>N°</small>${escapeHtml(item.number)}</div>
      <div class="t-field"><span>Comprador</span><strong>${escapeHtml(item.customer)}</strong></div>
      <div class="t-field"><span>Vendedor</span>${escapeHtml(item.seller)}</div>
      <div class="t-field"><span>Teléfono</span>${escapeHtml(formatPhone(item.phone))}</div>
    </div>`;
}

function render(numbers, raffleName) {
  const pages = [];
  for (let i = 0; i < numbers.length; i += PER_PAGE) {
    const slice = numbers.slice(i, i + PER_PAGE);
    const blanks = '<div class="draw-ticket empty"></div>'.repeat(PER_PAGE - slice.length);
    pages.push(`<div class="print-sheet">${slice.map((n) => ticketHtml(n, raffleName)).join('')}${blanks}</div>`);
  }
  sheets.innerHTML = pages.join('');
}

async function load() {
  if (!ADMIN_KEY) {
    accessDenied.hidden = false;
    toolbarCard.hidden = true;
    return;
  }

  try {
    const [response, raffle] = await Promise.all([
      fetch('/api/admin/dashboard', { headers: { 'x-admin-key': ADMIN_KEY } }),
      window.raffleReady
    ]);

    if (response.status === 401 || response.status === 403) {
      accessDenied.hidden = false;
      toolbarCard.hidden = true;
      return;
    }

    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || 'No se pudieron cargar los números.');

    const numbers = (result.data?.numbers || [])
      .filter((n) => n.transactionId)
      .filter((n) => STATUS === 'all' || n.transactionStatus === 'approved')
      .sort((a, b) => a.number - b.number);

    const raffleName = raffle?.shortName || raffle?.title || '';
    render(numbers, raffleName);

    const pages = Math.ceil(numbers.length / PER_PAGE);
    const which = STATUS === 'all' ? 'confirmados y pendientes' : 'de compras confirmadas';
    printSummary.textContent = numbers.length
      ? `${numbers.length} ${numbers.length === 1 ? 'número' : 'números'} ${which} · ${pages} ${pages === 1 ? 'hoja' : 'hojas'} de ${PER_PAGE} tickets.`
      : `No hay números ${which} para imprimir.`;
    printBtn.disabled = numbers.length === 0;
  } catch (error) {
    printSummary.textContent = error.message;
  }
}

printBtn.addEventListener('click', () => window.print());

load();
