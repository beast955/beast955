import { writeFile } from 'node:fs/promises';

function renderSnake(cells) {
  const ds=Object.keys(cells).sort();
  if(ds.length<300||ds.length>371||ds.some(d=>!/^\d{4}-\d{2}-\d{2}$/.test(d)||cells[d]<0||cells[d]>4))throw Error('Unexpected GitHub contributions calendar');
  const first=new Date(ds[0]+'T00:00:00Z');first.setUTCDate(first.getUTCDate()-first.getUTCDay());
  const offset=d=>Math.round((new Date(d+'T00:00:00Z')-first)/86400000);
  const cols=Math.floor(offset(ds.at(-1))/7)+1;
  if(cols<43||cols>54)throw Error('Unexpected grid width');
  const x=c=>30+c*17, y=r=>56+r*17, total=cols*7;
  const path=[];
  for(let r=0;r<7;r++)for(let i=0;i<cols;i++){const c=r%2?cols-1-i:i;path.push([x(c),y(r)]);}
  const p=i=>(2+96*i/(total-1)).toFixed(3);
  const animation=`@keyframes crawl{0%,${p(0)}%{transform:translate(${path[0][0]}px,${path[0][1]}px)}${path.slice(1).map(([xx,yy],j)=>`${p(j+1)}%{transform:translate(${xx}px,${yy}px)}`).join('')}100%{transform:translate(${path.at(-1)[0]}px,${path.at(-1)[1]}px)}}`;
  const colors=['#293349','#234a5e','#277773','#67c5a2','#c2f287'];
  const dark='#293349';
  const live=[];
  const rects=ds.map((d,i)=>{const n=offset(d),c=Math.floor(n/7),r=n%7,l=cells[d],step=r*cols+(r%2?cols-1-c:c);
    if(l)live.push(`@keyframes crumb${i}{0%{opacity:1}${p(step)}%,100%{opacity:0}}`);
    return `<g><title>${d} · contribution level ${l} of 4</title><rect x="${x(c)}" y="${y(r)}" width="13" height="13" rx="3" fill="${dark}"/>${l?`<rect class="food" x="${x(c)}" y="${y(r)}" width="13" height="13" rx="3" fill="${colors[l]}" style="animation-name:crumb${i}"/>`:''}</g>`;
  }).join('\n');
  const body=[5,4,3,2,1,0].map((i)=>`<g class="snake" style="animation-delay:${(i*.082).toFixed(3)}s"><rect x="${i===0?0:1}" y="${i===0?0:1}" width="${i===0?14:12}" height="${i===0?14:12}" rx="4" fill="${i===0?'#ffc56e':i===1?'#ecaa8d':'#a592e8'}"/>${i===0?'<circle cx="9" cy="4.5" r="1.12" fill="#1d2338"/><circle cx="9" cy="9.5" r="1.12" fill="#1d2338"/>':''}</g>`).join('\n');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="205" viewBox="0 0 960 205" role="img" aria-labelledby="st sd">
<title id="st">Contribution Snake · beast955</title>
<desc id="sd">A gold-headed snake eats colored squares from the public GitHub contribution calendar for beast955.</desc>
<style>.snake{transform:translate(${path[0][0]}px,${path[0][1]}px);animation:crawl 28s linear infinite}.food{animation-duration:28s;animation-timing-function:step-end;animation-iteration-count:infinite}${animation}${live.join('')}@media(prefers-reduced-motion:reduce){.snake{display:none}.food{animation:none}}</style>
<rect x="1" y="1" width="958" height="203" rx="18" fill="#151c2d" stroke="#3b4560"/>
<text x="29" y="34" fill="#f6ead5" font-family="monospace" font-size="17" font-weight="700" letter-spacing="1">CONTRIBUTION SNAKE</text>
<text x="929" y="33" text-anchor="end" fill="#acbad6" font-family="monospace" font-size="12">PUBLIC ACTIVITY / @BEAST955</text>
${rects}
${body}
<text x="29" y="190" fill="#acbad6" font-family="monospace" font-size="11">THE LAST YEAR, ONE BITE AT A TIME</text>
</svg>\n`;
}

const response = await fetch('https://github.com/users/beast955/contributions', { signal: AbortSignal.timeout(15000), headers: { 'User-Agent': 'beast955-profile-readme' } });
if (!response.ok) throw Error('GitHub calendar HTTP ' + response.status);
const html = await response.text();
const cells = Object.create(null);
for (const [tag] of html.matchAll(/<td\b[^>]*>/gi)) {
  const d = tag.match(/\bdata-date="(\d{4}-\d{2}-\d{2})"/);
  const l = tag.match(/\bdata-level="([0-4])"/);
  if (d && l) cells[d[1]] = Number(l[1]);
}
await writeFile('assets/contribution-snake.svg', renderSnake(cells), 'utf8');
