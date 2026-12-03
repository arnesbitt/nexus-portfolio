import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../docs');
const prefix='/nexus-portfolio/';
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405,{Allow:'GET, HEAD'});return res.end();}
  let pathname;try{pathname=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);}catch{res.writeHead(400);return res.end('Bad request');}
  if(pathname==='/'||pathname==='/nexus-portfolio'){res.writeHead(302,{Location:prefix});return res.end();}
  if(!pathname.startsWith(prefix)){res.writeHead(404);return res.end('Not found');}
  const relative=pathname.slice(prefix.length)||'index.html';
  const target=path.resolve(root,relative);
  const safe=target.startsWith(root+path.sep)&&!relative.split(/[\\/]/).some(s=>s.startsWith('.'))&&Object.hasOwn(mime,path.extname(target));
  const found=safe&&fs.existsSync(target)&&fs.statSync(target).isFile();
  const file=found?target:path.join(root,'404.html');
  res.writeHead(found?200:404,{'Content-Type':mime[path.extname(file)],'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
  if(req.method==='HEAD')return res.end();
  fs.createReadStream(file).pipe(res);
});
server.listen(4173,'127.0.0.1',()=>console.log('NEXUS local preview: http://127.0.0.1:4173/nexus-portfolio/ (Ctrl+C to stop)'));
server.on('error',error=>{console.error(error.message);process.exitCode=1;});
