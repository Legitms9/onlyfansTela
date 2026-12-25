// patch-fixes2.cjs — 2ª rodada: mídia travada cinza lisa (como na referência)
// uso: node patch-fixes2.cjs         → aplica
//      node patch-fixes2.cjs revert  → desfaz (teste)
const fs = require('fs');
const MODE = process.argv[2] === 'revert' ? 'revert' : 'apply';
const L = (a) => a.join('\n');

const pairs = [
['src/components/FeedList.jsx',
L([
"                style={{ backgroundImage: `url(${post.image})`, backgroundPosition: post.imgPos || 'center' }}",
]),
L([
"                style={",
"                  locked",
"                    ? undefined // como na referência: caixa cinza lisa, sem vazar a foto",
"                    : { backgroundImage: `url(${post.image})`, backgroundPosition: post.imgPos || 'center' }",
"                }",
])],

['src/components/FeedList.jsx',
L([
"                  <>",
"                    <span className=\"media-blur\" />",
"                    <IconLock size={44} className=\"media-lock\" />",
"                  </>",
]),
L([
"                  <IconLock size={44} className=\"media-lock\" />",
])],

['src/index.css',
L([
".media-blur {",
"  position: absolute; inset: 0;",
"  backdrop-filter: blur(34px); -webkit-backdrop-filter: blur(34px);",
"  background: rgba(238, 240, 243, 0.6);",
"}",
".media-lock { position: relative; color: #5c6672; }",
]),
L([
".post-media.is-locked {",
"  background-color: #e9edf2;",
"  border: 1px solid var(--border);",
"}",
".media-lock { color: #5c6672; }",
])],

['src/index.css',
L([
".lock {",
"  position: absolute; inset: 0;",
"  display: flex; align-items: center; justify-content: center;",
"  font-size: 34px; color: #5c6672; background: rgba(238, 240, 243, 0.55);",
"  backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);",
"}",
]),
L([
".lock {",
"  position: absolute; inset: 0;",
"  display: flex; align-items: center; justify-content: center;",
"  font-size: 34px; color: #5c6672; background: #e9edf2;",
"}",
])],
];

let ok = 0, fail = 0;
for (const [file, old, neu] of pairs) {
  let src = fs.readFileSync(file, 'utf8');
  const find = MODE === 'apply' ? old : neu;
  const repl = MODE === 'apply' ? neu : old;
  if (src.includes(find)) { fs.writeFileSync(file, src.split(find).join(repl)); ok++; }
  else { console.log('NAO ENCONTRADO em ' + file + ': ' + find.split('\n')[0].trim().slice(0, 60)); fail++; }
}
console.log((MODE === 'apply' ? 'CORRIGIDO: ' : 'REVERTIDO: ') + ok + ' OK, ' + fail + ' falhas');
process.exit(fail ? 1 : 0);
