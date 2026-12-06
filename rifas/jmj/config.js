// Datos de la rifa JMJ Corea 2027 (proyecto de Vercel "rifa-app", sin variable RAFFLE).
// Los campos en null o listas vacías se ocultan en la página.
export default {
  // Nombre corto: etiqueta superior y título de la pestaña del navegador.
  shortName: 'JMJ Corea 2027',
  title: 'Rifa JMJ Corea 2027',
  // Nombre completo que aparece en el ticket PDF y en el mensaje de WhatsApp.
  ticketName: 'Rifa JMJ Corea 2027 · Camino Neocatecumenal Parroquia San Pedro de las Condes',
  organization: 'Parroquia San Pedro de Las Condes',
  headline: 'Rifa para la Jornada Mundial de la Juventud',
  description: 'Campaña de recaudación de fondos para la peregrinación de Corea',
  // Imagen guardada en esta misma carpeta.
  logo: { src: 'rifas/jmj/logo.jpeg', alt: 'Logo JMJ Seúl 2027' },
  price: 2000,
  // Primer número de rifa que se entrega.
  firstNumber: 1,
  draw: {
    title: 'Sorteo a fines de noviembre 2026',
    note: '📍 Presencial en la Parroquia San Pedro de Las Condes, un sábado después de la Eucaristía.',
    // Se usa en frases como "El sorteo será en noviembre de 2026." (incluye la preposición)
    when: 'en noviembre de 2026'
  },
  prizes: ['iPad 11 Wi‑Fi 128GB', 'Apple AirPods 4', 'Okwu Fundamental Brushes Collection'],
  // true: se muestran como 1er, 2do, 3er premio. false: lista de premios sin orden.
  prizesRanked: true,
  prizeNote: '🎉 ¡Y muchos premios más que se repartirán el día del sorteo!',
  bank: {
    name: 'Jorge Ayala Marfil',
    rut: '5.868.327-2',
    accountType: 'Cuenta corriente',
    account: '15782935',
    bank: 'BICE',
    email: 'jubileoroma@gmail.com'
  },
  mercadoPagoUrl: 'https://link.mercadopago.cl/jmjkoreasanpedro',
  // Quien vende la rifa, en la explicación del paso 2 ("Aporte a un peregrino").
  sellerNoun: 'peregrino',
  // WhatsApp para aportes al fondo común (sin vendedor). null oculta esa opción.
  commonFundWhatsapp: '56962466138',
  contactEmail: 'jubileoroma@gmail.com',
  // true: los vendedores se inscriben solos y recuperan su enlace en inscripcion.html.
  sellerSignup: false
};
