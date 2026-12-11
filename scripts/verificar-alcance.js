// Uso: node scripts/verificar-alcance.js <commit base>
// Falla si la rama modifica archivos fuera del alcance de docs/criterios.md.
const { execFileSync } = require('node:child_process');

const PERMITIDOS = new Set([
  'prestamo.js',
  'prestamo.test.js',
  'docs/criterios.md',
  'scripts/verificar-alcance.js',
  '.github/copilot-instructions.md',
  '.github/agents/planificador.agent.md',
  '.github/agents/implementador.agent.md',
  '.github/agents/revisor.agent.md',
  '.github/workflows/pruebas.yml',
]);

const base = process.argv[2];
if (!base) {
  console.error('Falta el commit base');
  process.exit(2);
}

const archivos = execFileSync(
  'git',
  ['diff', '--name-only', '--no-renames', '-z', `${base}...HEAD`],
  { encoding: 'utf8' },
).split('\0').filter(Boolean);

const ajenos = archivos.filter((archivo) => !PERMITIDOS.has(archivo));
if (ajenos.length > 0) {
  console.error(`ALCANCE BLOQUEADO: ${ajenos.join(', ')}`);
  process.exit(1);
}
console.log(`ALCANCE CORRECTO: ${archivos.length} archivos revisados`);
