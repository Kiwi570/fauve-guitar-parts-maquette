/* Image Grok si elle est arrivée (assets/images/grok/<nom>-*.webp), sinon la photo du client donnée en repli. */
import { existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dossier = join(dirname(fileURLToPath(import.meta.url)), '../../assets/images/grok');
export function grok(nom, repli) {
  const ok = existsSync(dossier) && readdirSync(dossier).some((f) => f.startsWith(nom + '-') && f.endsWith('.webp'));
  return ok ? `grok/${nom}` : repli;
}
