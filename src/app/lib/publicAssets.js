import fs from 'fs';
import path from 'path';

export function publicAssetExists(urlPath) {
  if (!urlPath || !urlPath.startsWith('/')) return false;
  const file = path.join(process.cwd(), 'public', urlPath.slice(1));
  return fs.existsSync(file);
}
