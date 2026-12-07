import pkg from './package.json' with { type: 'json' };

/**
 * Vrátí pozdrav s názvem a verzí balíčku (obojí z package.json).
 * @param {string} [name='světe']
 * @returns {string}
 */
export function greet(name = 'světe') {
  return `Ahoj, ${name}! (${pkg.name} v${pkg.version})`;
}
