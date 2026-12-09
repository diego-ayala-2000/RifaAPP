// Datos de la rifa Cruzada por Tito (proyecto de Vercel con RAFFLE=cruzadatito).
// Los campos en null o listas vacías se ocultan en la página. Ver rifas/jmj/config.js
// para la explicación de cada campo.
export default {
  shortName: 'Cruzada por Tito',
  title: 'Rifa Cruzada por Tito',
  ticketName: 'Rifa Cruzada por Tito',
  organization: null,
  headline: 'Cruzada por Tito',
  description: 'Una misión familiar, todos por una buena causa.',
  // Sección "Nuestra historia" de la página principal: un texto por párrafo.
  story: {
    title: 'Nuestra historia',
    paragraphs: [
      'Hace unos meses, nuestro papá, Tito, fue operado de cáncer de próstata.',
      'En los exámenes preoperatorios le detectaron un nódulo muy grande, de 8 × 6 × 4 cm, en la tiroides, y nuevamente necesita operarse. En el sistema público, el plazo es de más de un año.',
      'Como familia, queremos acompañarlo y ayudar a reunir los fondos necesarios para que pueda hacerlo.',
      'Para esto organizamos esta rifa, con 21 premios reunidos gracias a la generosidad de quienes se han sumado.',
      'Cada número cuenta y cada aporte significa y ayuda muchísimo.'
    ],
    closing: '¡Gracias por ser parte de esta CRUZADA! 💙'
  },
  logo: null,
  price: 3000,
  firstNumber: 1,
  draw: {
    title: 'Sorteo a fines de enero de 2027',
    note: null,
    when: 'a fines de enero de 2027'
  },
  // Cada premio puede ser texto o { icon, name, qty } (qty: cuántas veces se entrega; muestra "4×").
  prizes: [
    { icon: '🗿', name: 'Escultura de Rose Marie Clarke' },
    { icon: '🖼️', name: 'Grabado de Antonia Labadía' },
    { icon: '🙏', name: 'Retablo antiguo de la Virgen' },
    { icon: '🎨', name: 'Grabado de Claudia Blanco' },
    { icon: '⛸️', name: 'Entrada doble a CeroGrado', qty: 4 },
    { icon: '🤸', name: 'Entrada doble a Trampoline Park', qty: 4 },
    { icon: '📿', name: 'Joya de Sole Tagle Collares' },
    { icon: '💎', name: 'Par de aros de Claudia Blanco' },
    { icon: '🧴', name: 'Producto Zaffco', qty: 2 },
    { icon: '🧺', name: 'Productos Granja Magdalena' },
    { icon: '🥛', name: 'Set de Vasos de Gallo', qty: 2 },
    { icon: '🍞', name: "Pan de masa madre de Tito's Panadería Móvil", qty: 2 }
  ],
  prizesRanked: false,
  prizeNote: null,
  bank: {
    name: 'Sara Hevia',
    rut: '20.430.205-7',
    accountType: 'Cuenta corriente',
    account: '19821601667',
    bank: 'Banco Falabella',
    email: 'saraheviab@gmail.com y titohr@gmail.com'
  },
  mercadoPagoUrl: 'https://link.mercadopago.cl/cruzadaportito',
  sellerNoun: null,
  commonFundWhatsapp: null,
  // WhatsApp al que los compradores envían su comprobante (en vez de al vendedor).
  proofWhatsapp: '56940986256',
  contactEmail: null,
  // Un solo vendedor: su enlace se crea en el panel admin (Dashboards → Vendedores).
  sellerSignup: false
};
