// Datos de la rifa Cruzada por Tito (proyecto de Vercel con RAFFLE=cruzadatito).
// Los campos en null o listas vacías se ocultan en la página. Ver rifas/jmj/config.js
// para la explicación de cada campo.
//
// PENDIENTE: precio, premios, fecha del sorteo, datos de transferencia y Mercado Pago.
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
      'Para esto organizamos esta rifa, con 10 premios reunidos gracias a la generosidad de quienes se han sumado.',
      'Cada número cuenta y cada aporte significa y ayuda muchísimo.'
    ],
    closing: '¡Gracias por ser parte de esta CRUZADA! 💙'
  },
  logo: null,
  // PENDIENTE: confirmar precio.
  price: 2000,
  firstNumber: 1,
  draw: {
    title: 'Fecha del sorteo por definir',
    note: null,
    when: null
  },
  // PENDIENTE: los 10 premios. Pueden ser texto o { icon, name }.
  prizes: [],
  prizesRanked: false,
  prizeNote: '🎁 10 premios reunidos gracias a la generosidad de quienes se han sumado. ¡Muy pronto los publicamos!',
  // PENDIENTE: datos de transferencia ({ name, rut, accountType, account, bank, email }).
  bank: null,
  mercadoPagoUrl: null,
  sellerNoun: null,
  commonFundWhatsapp: null,
  contactEmail: null,
  sellerSignup: true
};
