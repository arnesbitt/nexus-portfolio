import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const isPublic=fs.existsSync(path.join(root,'docs/index.html'));
let checks=0;
function check(condition,message){if(!condition)throw new Error(message);checks++;}
function git(args,input){const r=spawnSync('git',args,{cwd:root,encoding:'utf8',input,windowsHide:true});if(r.error)throw r.error;return r;}
const required=['README.md','AGENTS.md','.gitignore','.gitattributes','agents/ATLAS.md',isPublic?'DEPLOYMENT.md':'governance/security-and-data.md',isPublic?'VALIDATION.md':'governance/scope-and-cost.md'];
for(const name of required)check(fs.existsSync(path.join(root,name)),'Missing required file: '+name);
const ignored=['.env','.env.local','.env.production','packages/demo/.env.test','config/runtime.env','keys/client.pem','keys/client.key','cert/client.pfx','cert/client.p12','id_rsa','id_ed25519','credentials','credentials.json','config/app.credentials.json','config/demo-service-account.json','secrets/value.txt','.secrets/token.txt','.aws/credentials','.azure/token.json','.gcloud/config.json','.ssh/id_rsa','.npmrc','.pypirc','.netrc','infrastructure/demo.tfstate','infrastructure/demo.tfstate.backup','infrastructure/demo.tfvars','infrastructure/.terraform/state','datasets/generated.csv','generated/sample.json','data/input.json','nested/results.parquet','sample.jsonl','sample.ndjson','sample.avro','local.sqlite','local.sqlite-wal','local.db','private/note.md','private-artifacts/result.json','artifacts/private.txt','node_modules/demo/index.js','.venv/state','build/app.js','dist/index.html','.codex/state.json','.agents/memory.md','work/intermediate.txt','outputs/report.txt','logs/run.log','backup.zip'];
const ignoredResult=git(['check-ignore','--no-index','--stdin'],ignored.join('\n')+'\n');
check(ignoredResult.status===0,'git check-ignore failed');
const matches=new Set(ignoredResult.stdout.trim().split(/\r?\n/));
for(const name of ignored)check(matches.has(name),'Unsafe path is not ignored: '+name);
for(const name of ['README.md','AGENTS.md','.gitignore','scripts/validate.mjs',isPublic?'docs/assets/mark.svg':'source_systems/README.md'])check(git(['check-ignore','--no-index',name]).status===1,'Normal source is unexpectedly ignored: '+name);
const filesResult=git(['ls-files','--cached','--others','--exclude-standard','-z']);
check(filesResult.status===0,'Cannot inspect repository file inventory');
const files=[...new Set(filesResult.stdout.split('\0').filter(Boolean))];
const trackedIgnored=git(['check-ignore','--no-index','--stdin'],files.join('\n')+'\n');
check(trackedIgnored.status===1,'Ignored paths have been tracked or exposed; inspect filenames before publication');
const secretPatterns=[/gh[pousr]_[A-Za-z0-9]{30,}/,/github_pat_[A-Za-z0-9_]{40,}/,/AKIA[A-Z0-9]{16}/,/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/];
let links=0;
function resolveLink(from,link,html=false){
  if(!link||/^(?:https?:|mailto:|tel:)/i.test(link))return;
  check(!/^(?:javascript:|data:|\/\/)/i.test(link),'Unsafe URL in '+from);
  const [location,fragment]=link.split('#');
  let target;
  if(location.startsWith('/nexus-portfolio/'))target=path.join(root,'docs',decodeURIComponent(location.slice('/nexus-portfolio/'.length).split('?')[0]));
  else {check(!location.startsWith('/'),'Unexpected absolute local link: '+link);target=location?path.resolve(path.dirname(path.join(root,from)),decodeURIComponent(location.split('?')[0])):path.join(root,from);}
  if(target.endsWith(path.sep))target=path.join(target,'index.html');
  check(target===root||target.startsWith(root+path.sep),'Link escapes repository: '+link);
  check(fs.existsSync(target)&&fs.statSync(target).isFile(),'Broken relative link in '+from+': '+link);
  if(fragment&&html){const dest=fs.readFileSync(target,'utf8');check([...dest.matchAll(/\bid=["']([^"']+)["']/g)].some(m=>m[1]===decodeURIComponent(fragment)),'Missing anchor in '+from+': '+link);}
  links++;
}
const voidTags=new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']);
for(const file of files){
  check(!/(^|\/)(?:\.env(?:\.|$)|\.aws|\.ssh|private|datasets|generated|node_modules|work|outputs)(?:\/|$)|\.(?:pem|key|p12|pfx|csv|tsv|parquet|avro|jsonl|ndjson|sqlite3?|db|zip|bundle)$/i.test(file),'Risky tracked/unignored filename: '+file);
  const text=fs.readFileSync(path.join(root,file),'utf8');
  for(const pattern of secretPatterns)check(!pattern.test(text),'Potential credential found in '+file+'; inspect privately before publication');
  if(file.endsWith('.md'))for(const m of text.matchAll(/\[[^\]]*\]\(([^)\s]+)\)/g))resolveLink(file,m[1]);
  if(file.endsWith('.html')){
    check(/<html lang="en"/.test(text),'Missing document language: '+file);
    check(/name="viewport"/.test(text),'Missing responsive viewport: '+file);
    check((text.match(/<h1\b/g)||[]).length===1,'Expected one primary heading: '+file);
    check(/<main id="main"/.test(text)&&/class="skip-link"/.test(text),'Missing main/skip navigation: '+file);
    check(/<nav aria-label="Main navigation"/.test(text),'Missing labeled main navigation: '+file);
    check(!/<script\b|<iframe\b|<form\b/i.test(text),'Unexpected executable/embed/form content: '+file);
    const ids=[...text.matchAll(/\bid=["']([^"']+)["']/g)].map(m=>m[1]);check(new Set(ids).size===ids.length,'Duplicate HTML IDs: '+file);
    for(const m of text.matchAll(/\b(?:href|src)=["']([^"']+)["']/g)){check(!/^https?:|^\/\//i.test(m[1]),'External site request: '+file);resolveLink(file,m[1],true);}
    for(const m of text.matchAll(/<img\b[^>]*>/g))check(/\balt=/.test(m[0]),'Image without alt text: '+file);
    const stack=[];
    for(const m of text.matchAll(/<(\/?)([a-z][a-z0-9-]*)\b[^>]*>/gi)){const tag=m[2].toLowerCase();if(voidTags.has(tag)||/\/\s*>$/.test(m[0]))continue;if(m[1])check(stack.pop()===tag,'Unbalanced HTML around '+tag+' in '+file);else stack.push(tag);}
    check(stack.length===0,'Unclosed HTML tags: '+file);
  }
  if(file.endsWith('.css')){check(!/@import\b|url\(\s*["']?https?:/i.test(text),'Remote CSS dependency found');for(const m of text.matchAll(/url\(\s*["']?([^"')\s]+)["']?\s*\)/g))resolveLink(file,m[1]);}
}
if(isPublic){
  check(fs.existsSync(path.join(root,'docs/.nojekyll')),'Missing buildless Pages marker');
  check(!files.some(f=>/\.github\/workflows\/.*\.ya?ml$/.test(f)),'Unexpected enabled workflow');
  const css=fs.readFileSync(path.join(root,'docs/assets/site.css'),'utf8');
  check(/max-width:460px/.test(css)&&/max-width:800px/.test(css),'Missing narrow layout rules');
  check(/focus-visible/.test(css)&&/prefers-reduced-motion/.test(css),'Missing focus or motion handling');
}
console.log(JSON.stringify({repository:path.basename(root),result:'PASS',checks,sourceFiles:files.length,relativeLinks:links,ignoreCases:ignored.length,limits:'Static structural checks; manual secret review and browser visual/keyboard acceptance remain required.'},null,2));
