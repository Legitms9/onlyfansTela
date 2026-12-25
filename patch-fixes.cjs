const fs = require('fs');
const MODE = process.argv[2] === 'revert' ? 'revert' : 'apply';
const pairs = [
['src/components/FeedList.jsx',
`          <div key={post.id}>`,
`          <div key={post.id} className="feed-item">`],
['src/pages/Profile.jsx',
`        <div className="head-row">
          <img className="avatar" src={profile.avatar} alt={profile.displayName} />
          <button className="icon-btn ghost-circle" aria-label="Mais opções">
            <IconDots size={18} />
          </button>
        </div>

        <h1 className="display-name">
          {profile.displayName}
          {profile.verified && <IconBadge size={17} />}
          <IconLock size={16} className="mini-lock" />
        </h1>`,
`        <div className="head-row">
          <img className="avatar" src={profile.avatar} alt={profile.displayName} />
        </div>

        <div className="name-row">
          <h1 className="display-name">
            {profile.displayName}
            {profile.verified && <IconBadge size={17} />}
            <IconLock size={16} className="mini-lock" />
          </h1>
          <button className="icon-btn ghost-circle" aria-label="Mais opções">
            <IconDots size={18} />
          </button>
        </div>`],
['src/index.css',
`  position: absolute; right: 12px; bottom: -16px;
  width: 34px; height: 34px; border-radius: 50%;
  background: var(--primary); color: #fff;
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18);`,
`  position: absolute; right: 10px; bottom: 10px; z-index: 2;
  width: 34px; height: 34px; border-radius: 50%;
  background: var(--primary); color: #fff;
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);`],
['src/index.css',
`.head-row { display: flex; align-items: flex-end; justify-content: space-between; margin-top: -44px; }`,
`.head-row { display: flex; align-items: flex-start; margin-top: -48px; }`],
['src/index.css',
`.display-name {
  display: flex; align-items: center; gap: 5px;
  margin: 8px 0 0; font-size: 20px; font-weight: 700;
}`,
`.name-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 10px; }
.name-row .icon-btn { flex: 0 0 auto; }
.display-name {
  display: flex; align-items: center; gap: 5px;
  margin: 0; font-size: 20px; font-weight: 700; min-width: 0;
}
.display-name > svg, .verified-name > svg { flex: 0 0 auto; vertical-align: middle; }`],
['src/index.css',
`.feed-list { display: flex; flex-direction: column; gap: 10px; }`,
`.feed-list { display: flex; flex-direction: column; gap: 10px; }
/* post + banner do mesmo bloco: espaçamento consistente, sem colisão */
.feed-item { display: flex; flex-direction: column; gap: 10px; min-width: 0; }`],
['src/index.css',
`.promo-banner {
  background: var(--surface); border: 1px solid var(--border); border-radius: 12px;
  padding: 10px; margin: 10px 0;
}
.promo-info { display: flex; align-items: center; gap: 9px; }
.promo-avatar { width: 42px; height: 42px; border-radius: 50%; object-fit: cover; }
.promo-user { display: block; font-size: 12.5px; color: var(--muted); }
.promo-thumbs { display: flex; gap: 8px; margin-top: 10px; }
.promo-thumbs img { flex: 1; height: 110px; object-fit: cover; border-radius: 8px; background: var(--surface2); }`,
`.promo-banner {
  background: var(--surface); border: 1px solid var(--border); border-radius: 12px;
  padding: 10px; margin: 0; overflow: hidden;
}
.promo-info { display: flex; align-items: center; gap: 9px; min-width: 0; }
.promo-avatar { width: 42px; height: 42px; border-radius: 50%; object-fit: cover; flex: 0 0 auto; }
.promo-user { display: block; font-size: 12.5px; color: var(--muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
/* grid 1:1 garante thumbnails iguais, contidas no cartão (antes vazavam e
   encostavam no avatar do próximo post) */
.promo-thumbs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin-top: 10px; }
.promo-thumbs img { width: 100%; height: 112px; object-fit: cover; border-radius: 8px; background: var(--surface2); min-width: 0; }`],
['src/index.css',
`.dot-badge {
  position: absolute; top: 2px; right: 2px;
  min-width: 16px; height: 16px; padding: 0 4px;
  border-radius: 999px; background: var(--pink); color: #fff;
  font-size: 10px; font-weight: 700;
  display: flex; align-items: center; justify-content: center;
}`,
`.dot-badge {
  position: absolute; top: 0; right: 0;
  min-width: 15px; height: 15px; padding: 0 4px;
  border-radius: 999px; background: var(--pink); color: #fff;
  font-size: 10px; font-weight: 700; line-height: 1;
  display: flex; align-items: center; justify-content: center;
  border: 2px solid var(--surface);
}`],
['src/index.css',
`.tabbar a, .tabbar .tabbar-item {
  position: relative;
  display: flex; flex-direction: column; align-items: center; gap: 2px;
  color: var(--muted); padding: 4px 14px; border-radius: 12px;
}`,
`.tabbar a, .tabbar .tabbar-item {
  position: relative;
  display: flex; flex-direction: column; align-items: center; gap: 2px;
  color: var(--muted); padding: 4px 14px; border-radius: 12px;
}
/* badge da mensagem: grudadinho no ícone, não no canto do link */
.tabbar .dot-badge { top: -3px; right: 7px; }`],
['src/index.css',
`.post-when { display: flex; align-items: center; gap: 2px; color: var(--muted); font-size: 12.5px; }`,
`.post-when { display: flex; align-items: center; gap: 4px; color: var(--muted); font-size: 12.5px; flex: 0 0 auto; }
.post-when > span { line-height: 1; }`],
];
let ok = 0, fail = 0;
for (const [file, old, neu] of pairs) {
  let src = fs.readFileSync(file, 'utf8');
  const find = MODE === 'apply' ? old : neu;
  const repl = MODE === 'apply' ? neu : old;
  if (src.includes(find)) { fs.writeFileSync(file, src.split(find).join(repl)); ok++; }
  else { console.log('⚠ NÃO ENCONTRADO em ' + file + ': ' + find.split('\n')[0].trim().slice(0, 55)); fail++; }
}
console.log(`${MODE === 'apply' ? 'CORRIGIDO' : 'REVERTIDO'}: ${ok} OK, ${fail} falhas`);
process.exit(fail ? 1 : 0);
