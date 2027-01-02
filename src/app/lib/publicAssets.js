import fs from 'fs';
import path from 'path';

export function hasPublicAsset(urlPath) {
  if (!urlPath) return false;
  const relative = urlPath.replace(/^\//, '');
  return fs.existsSync(path.join(process.cwd(), 'public', relative));
}
