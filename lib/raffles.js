// Todas las rifas usan el mismo código. Cada una tiene su carpeta en rifas/<id>/ con sus
// datos (config.js), su logo y sus documentos, y se despliega como un proyecto de Vercel
// propio (con su base de datos). La variable de entorno RAFFLE elige cuál de estas
// configuraciones se usa; sin RAFFLE se usa la rifa JMJ.
//
// Para agregar una rifa: crea rifas/<id>/config.js (copiando otra) e impórtala aquí.
import jmj from '../rifas/jmj/config.js';
import postconfirmacion from '../rifas/postconfirmacion/config.js';
import cruzadatito from '../rifas/cruzadatito/config.js';

const RAFFLES = {
  jmj,
  postconfirmacion,
  cruzadatito
};

const DEFAULT_RAFFLE = 'jmj';

function getRaffle() {
  const id = (process.env.RAFFLE || DEFAULT_RAFFLE).trim().toLowerCase();
  const raffle = RAFFLES[id];

  if (!raffle) {
    throw new Error(`La rifa "${id}" no existe. Revisa la variable de entorno RAFFLE.`);
  }

  return { id, ...raffle };
}

export { RAFFLES, getRaffle };
