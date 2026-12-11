// Genera un código de acceso para quien ha pagado.
//   Borrador suelto (79 €):     PLIEGOYA_SECRETO=... node scripts/codigo.js --ref "pedido 1043"
//   Plan Licitador (39 €/mes):  PLIEGOYA_SECRETO=... node scripts/codigo.js --memorias 2 --dias 31 --ref "suscripción 2001"
import { crearCodigo } from "../lib/pliego.js";

const arg = (nombre, defecto) => {
  const i = process.argv.indexOf(`--${nombre}`);
  return i > -1 ? process.argv[i + 1] : defecto;
};
console.log(crearCodigo({ memorias: Number(arg("memorias", 1)), dias: Number(arg("dias", 7)), ref: arg("ref", "") }));
