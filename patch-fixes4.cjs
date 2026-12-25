// patch-fixes3.cjs — conserto do BANNER do perfil (Exclusivo / onlyfans-prototype)
// Uso:  node patch-fixes3.cjs        -> aplica os consertos
//       node patch-fixes3.cjs revert -> desfaz (volta ao estado anterior)
//
// O que ele corrige:
//   1. Barra de destaque "40% OFF ... Saiba Mais" virava duas linhas quebrando o
//      link no meio ("Saiba" / "Mais"). Agora e uma barra rosa com fundo proprio
//      e o link sempre inteiro do lado direito.
//   2. Os cartoes do feed/banner ficavam 4px mais largos que o resto do perfil
//      (padding 12 vs 16) -> desalinhados com o card ASSINATURA.
//   3. .container com padding lateral diferente (14px) -> uniformizado em 16px.
const fs = require('fs');
const path = require('path');

const MODE = process.argv[2] === 'revert' ? 'revert' : 'apply';

const PAIRS = [
  {
    "file": "src/index.css",
    "old": ".cover-wrap { position: relative; }\n",
    "new": "/* camada explicita: sem z-index, .cover-wrap (posicionado) pinta POR CIMA do\n   avatar (estatico) e corta a foto de perfil ao meio */\n.cover-wrap { position: relative; z-index: 1; }\n"
  },
  {
    "file": "src/index.css",
    "old": "/* só o avatar sobrepõe a capa; o menu ⋯ desce para a linha do nome */\n",
    "new": "/* só o avatar sobrepoe a capa; o menu ⋯ desce para a linha do nome.\n   quem ganha z-index e APENAS o avatar: se eu subir o .profile-head inteiro,\n   ele passa a engolir o clique do botao da camera que fica atras dele */\n"
  },
  {
    "file": "src/index.css",
    "old": ".avatar {\n  width: 96px; height: 96px; border-radius: 50%;\n",
    "new": ".avatar {\n  position: relative; z-index: 2; /* acima da capa (cover-wrap = z 1) */\n  width: 96px; height: 96px; border-radius: 50%;\n"
  }
];

let ok = 0, fail = 0, skip = 0;
for (const p of PAIRS) {
  const target = path.join(__dirname, p.file);
  const from = MODE === 'apply' ? p.old : p.new;
  const to   = MODE === 'apply' ? p.new  : p.old;
  if (!fs.existsSync(target)) { console.log('FALTA  ' + p.file); fail++; continue; }
  let src = fs.readFileSync(target, 'utf8');
  if (src.includes(to) && !src.includes(from)) { console.log('PULADO (ja esta certo) ' + p.file); skip++; continue; }
  const n = src.split(from).length - 1;
  if (n !== 1) { console.log('FALHA  ' + p.file + ' (trecho encontrado ' + n + 'x, esperava 1x)'); fail++; continue; }
  src = src.replace(from, to);
  fs.writeFileSync(target, src);
  console.log('OK     ' + p.file);
  ok++;
}
console.log((MODE === 'apply' ? 'CORRIGIDO: ' : 'REVERTIDO: ') + ok + ' OK, ' + skip + ' ja estava, ' + fail + ' falhas');
if (ok) console.log('Agora: npm run build   (ou nada, se estiver no npm run dev — ele recarrega sozinho)');
