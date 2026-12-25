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
    "old": "  --pink: #ff3d81;          /* linha de destaque */\n  --ok: #22c55e;\n",
    "new": "  --pink: #ff3d81;          /* linha de destaque */\n  --pink-soft: #fff1f6;     /* fundo da barra de destaque */\n  --ok: #22c55e;\n"
  },
  {
    "file": "src/index.css",
    "old": ".container { max-width: 960px; margin: 0 auto; padding: 16px 14px; }\n",
    "new": ".container { max-width: 960px; margin: 0 auto; padding: 16px; }\n"
  },
  {
    "file": "src/index.css",
    "old": ".promo-line { margin: 0 0 10px; font-size: 14px; font-weight: 600; color: var(--pink); }\n.promo-line a { color: var(--pink); text-decoration: underline; }\n",
    "new": "/* barra de destaque: texto + link lado a lado, \"Saiba Mais\" nunca quebra no meio */\n.promo-line {\n  display: flex; align-items: baseline; gap: 10px;\n  margin: 0 0 10px; padding: 9px 12px;\n  background: var(--pink-soft); border: 1px solid #ffd9e7; border-radius: 10px;\n  font-size: 13.5px; font-weight: 600; line-height: 1.35; color: var(--pink);\n}\n.promo-text { flex: 1 1 auto; min-width: 0; }\n.promo-line a { flex: 0 0 auto; white-space: nowrap; color: var(--pink); font-weight: 700; text-decoration: underline; }\n"
  },
  {
    "file": "src/index.css",
    "old": ".feed { padding: 0 12px 90px; }\n",
    "new": ".feed { padding: 0 16px 90px; }\n"
  },
  {
    "file": "src/pages/Profile.jsx",
    "old": "          {profile.promo.text}{' '}\n",
    "new": "          <span className=\"promo-text\">{profile.promo.text}</span>\n"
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
