import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

export function packagePages(directory, archive) {
  directory = fs.realpathSync(directory); archive = path.resolve(archive);
  if (fs.existsSync(archive) || archive.startsWith(directory+path.sep)) throw Error('Use a fresh archive outside staged assets');
  const metadataPath = path.join(directory,'.well-known/hb-product.json');
  const metadata = JSON.parse(fs.readFileSync(metadataPath,'utf8'));
  const fields = new Set(['version','name','description','division','status','url']);
  if (metadata.version !== 1 || metadata.status !== 'published' || metadata.url !== 'https://adiguniot.hephzibahbehulah.com/' ||
      !metadata.name || !metadata.description || Object.keys(metadata).some(key=>!fields.has(key))) throw Error('Invalid public IoT metadata');
  if (!fs.statSync(path.join(directory,'index.html')).isFile()) throw Error('Missing public entry');
  function inspect(dir) {
    for (const entry of fs.readdirSync(dir,{withFileTypes:true})) {
      const file = path.join(dir,entry.name), relative = path.relative(directory,file).split(path.sep).join('/');
      if (entry.isSymbolicLink()) throw Error('Symlinks cannot enter the public archive');
      if (entry.name.startsWith('.') && !['.well-known','.well-known/hb-product.json','.nojekyll'].includes(relative)) throw Error('Unexpected hidden public asset');
      if (relative.startsWith('.well-known/') && relative !== '.well-known/hb-product.json') throw Error('Unexpected well-known document');
      if (entry.isDirectory()) inspect(file);
    }
  }
  inspect(directory);
  execFileSync('tar',['-C',directory,'-cf',archive,'.']);
  const restored = execFileSync('tar',['-xOf',archive,'./.well-known/hb-product.json']);
  if (!restored.equals(fs.readFileSync(metadataPath))) throw Error('Public metadata did not survive the real Pages TAR');
  return archive;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (!process.argv[2] || !process.argv[3]) throw Error('Provide the staged site and a fresh output TAR');
  packagePages(process.argv[2],process.argv[3]);
  console.log('Verified public site TAR including exact well-known metadata.');
}
