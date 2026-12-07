let pricePerTicket = 0;
const totalPrice = document.getElementById('totalPrice');
const ticketInputs = document.querySelectorAll('input[name="tickets"]');
const customQty = document.getElementById('customQty');
const copyTransferBtn = document.getElementById('copyTransferBtn');
const copyFeedback = document.getElementById('copyFeedback');
const transferAmount = document.getElementById('transferAmount');
const mpAmount = document.getElementById('mpAmount');

function getSelectedQuantity() {
  if (customQty && customQty.value !== '') {
    const custom = Math.floor(Number(customQty.value));
    if (Number.isFinite(custom) && custom >= 1) return custom;
  }
  const selected = document.querySelector('input[name="tickets"]:checked');
  return Number(selected?.value || 1);
}

function updateTotal() {
  const quantity = getSelectedQuantity();
  const total = quantity * pricePerTicket;
  const formatted = `$${total.toLocaleString('es-ES')}`;

  if (totalPrice) {
    totalPrice.textContent = formatted;
  }

  if (transferAmount) {
    transferAmount.textContent = formatted;
  }

  if (mpAmount) {
    mpAmount.textContent = formatted;
  }
}

const PRIZE_MEDALS = [
  { medal: '🥇', className: 'prize-card-gold' },
  { medal: '🥈', className: 'prize-card-silver' },
  { medal: '🥉', className: 'prize-card-bronze' }
];

function prizeRank(position) {
  if (position === 1) return '1er premio';
  if (position === 2) return '2do premio';
  if (position === 3) return '3er premio';
  return `${position}° premio`;
}

// Premios con orden: tarjetas de 1er, 2do y 3er premio con medalla.
function renderPrizeCards(grid, prizes) {
  grid.innerHTML = '';
  prizes.forEach((prize, index) => {
    const style = PRIZE_MEDALS[index] || { medal: '🎁', className: '' };
    const card = document.createElement('div');
    card.className = `prize-card ${style.className}`.trim();

    const medal = document.createElement('span');
    medal.className = 'prize-medal';
    medal.textContent = style.medal;

    const rank = document.createElement('span');
    rank.className = 'prize-rank';
    rank.textContent = prizeRank(index + 1);

    const name = document.createElement('p');
    name.className = 'prize-name';
    name.textContent = prize.name;

    card.append(medal, rank, name);
    grid.append(card);
  });
}

// Premios sin orden: lista con un ícono por premio.
function renderPrizeList(list, prizes) {
  list.innerHTML = '';
  prizes.forEach((prize) => {
    const item = document.createElement('li');
    item.className = 'prize-item';

    const icon = document.createElement('span');
    icon.className = 'prize-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = prize.icon || '🎁';

    const name = document.createElement('span');
    name.className = 'prize-item-name';
    name.textContent = prize.name;

    item.append(icon, name);

    // qty: el mismo premio se entrega varias veces (ej. 4 ganadores de una entrada doble).
    if (prize.qty > 1) {
      const qty = document.createElement('span');
      qty.className = 'prize-qty';
      qty.textContent = `${prize.qty}×`;
      qty.title = `${prize.qty} premios`;
      item.append(qty);
    }
    list.append(item);
  });
}

// Cada premio puede venir como texto o como { name, icon, qty }.
function renderPrizes(rawPrizes, ranked) {
  const grid = document.getElementById('prizeGrid');
  const list = document.getElementById('prizeList');
  const count = document.getElementById('prizeCount');
  const prizes = rawPrizes.map((prize) => (typeof prize === 'string' ? { name: prize } : prize));

  if (grid) {
    grid.hidden = !ranked || prizes.length === 0;
    if (ranked) renderPrizeCards(grid, prizes);
  }

  if (list) {
    list.hidden = ranked || prizes.length === 0;
    if (!ranked) renderPrizeList(list, prizes);
  }

  if (count) {
    count.hidden = ranked || prizes.length === 0;
    // Cuenta cada premio repetido tantas veces como se entrega (qty).
    const total = prizes.reduce((sum, prize) => sum + (prize.qty > 1 ? prize.qty : 1), 0);
    count.textContent = `${total} ${total === 1 ? 'premio' : 'premios'}`;
  }
}

// Numera las opciones de pago visibles ("Opción 1 · ...") solo si hay más de una.
function labelPaymentOptions() {
  const options = Array.from(document.querySelectorAll('#pago .payment-option')).filter((option) => !option.hidden);
  const numbered = options.length > 1;

  options.forEach((option, index) => {
    const label = option.querySelector('.option-label');
    if (!label) return;
    const base = label.dataset.base || label.textContent;
    label.dataset.base = base;
    label.textContent = numbered ? `Opción ${index + 1} · ${base}` : base;
  });

  document.querySelectorAll('.payment-choice').forEach((el) => {
    el.textContent = numbered ? ` (opción 1 o ${options.length})` : '';
  });

  const pending = document.getElementById('paymentPending');
  if (pending) pending.hidden = options.length > 0;
}

function applyRaffle(raffle) {
  pricePerTicket = raffle.price;
  renderPrizes(raffle.prizes || [], raffle.prizesRanked !== false);
  labelPaymentOptions();

  // Historia de la rifa (opcional): un párrafo por elemento.
  const storyText = document.getElementById('storyText');
  if (storyText && raffle.story?.paragraphs) {
    storyText.replaceChildren(
      ...raffle.story.paragraphs.map((text) => {
        const p = document.createElement('p');
        p.textContent = text;
        return p;
      })
    );
  }

  const commonFundLink = document.getElementById('commonFundLink');
  if (commonFundLink && raffle.commonFundWhatsapp) {
    commonFundLink.href = `https://wa.me/${raffle.commonFundWhatsapp}?text=${encodeURIComponent('Hola, mi nombre es: ')}`;
  }

  // proofWhatsapp: todos los comprobantes van a un mismo WhatsApp (en vez de al vendedor).
  const proofWhatsapp = raffle.proofWhatsapp ? String(raffle.proofWhatsapp).replace(/\D/g, '') : '';
  const proofPath = document.getElementById('proofPath');
  if (proofPath) proofPath.hidden = !proofWhatsapp || Boolean(raffle.commonFundWhatsapp);
  document.querySelectorAll('.seller-proof').forEach((el) => { el.hidden = Boolean(proofWhatsapp); });
  if (proofWhatsapp) {
    // 56940986256 → +56 9 4098 6256
    const pretty = proofWhatsapp.length === 11
      ? `+${proofWhatsapp.slice(0, 2)} ${proofWhatsapp[2]} ${proofWhatsapp.slice(3, 7)} ${proofWhatsapp.slice(7)}`
      : `+${proofWhatsapp}`;
    document.querySelectorAll('.proof-phone').forEach((el) => { el.textContent = pretty; });
    const proofLink = document.getElementById('proofWhatsappLink');
    if (proofLink) {
      const text = `Hola, te envío el comprobante de mi compra de la ${raffle.title}. Mi nombre es: `;
      proofLink.href = `https://wa.me/${proofWhatsapp}?text=${encodeURIComponent(text)}`;
    }
  }

  const singlePath = document.getElementById('singlePath');
  if (singlePath) singlePath.hidden = Boolean(raffle.commonFundWhatsapp) || Boolean(proofWhatsapp);

  const contactLink = document.getElementById('contactLink');
  if (contactLink && raffle.contactEmail) {
    contactLink.href = `mailto:${raffle.contactEmail}`;
  }

  updateTotal();
}

ticketInputs.forEach((input) => {
  input.addEventListener('change', () => {
    if (customQty) customQty.value = '';
    updateTotal();
  });
});

if (customQty) {
  customQty.addEventListener('input', () => {
    ticketInputs.forEach((input) => { input.checked = false; });
    updateTotal();
  });
}

if (copyTransferBtn) {
  copyTransferBtn.addEventListener('click', async () => {
    const fields = document.querySelectorAll('#transferencia [data-copy-field]');
    const lines = Array.from(fields).map((field) => field.textContent.trim());
    const text = lines.join('\n');

    try {
      await navigator.clipboard.writeText(text);
      copyFeedback.textContent = '¡Datos copiados!';
    } catch (error) {
      copyFeedback.textContent = 'No se pudo copiar. Copia los datos manualmente.';
    }

    setTimeout(() => {
      copyFeedback.textContent = '';
    }, 3000);
  });
}

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.card').forEach((card) => {
    card.classList.add('reveal');
    revealObserver.observe(card);
  });
}

window.raffleReady.then(applyRaffle);
