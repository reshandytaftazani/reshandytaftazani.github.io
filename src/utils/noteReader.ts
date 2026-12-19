import { ANNOTATIONS } from './annotations';
import { playClick } from './audio';

const get = (id:string) => document.getElementById(id)!;
const article = document.querySelector<HTMLElement>('.prose-editorial')!;
const drawer = get('annotation-drawer') as HTMLDialogElement;
const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.toc-link'));
const targets = links.map(link=>get(link.dataset.tocLink!));

function progress() {
  const height = document.documentElement.scrollHeight - innerHeight;
  get('reading-progress-bar').style.width = Math.max(0,Math.min(100,100*scrollY/Math.max(height,1)))+'%';
  let active = -1;
  targets.forEach((h,i)=>{if(h.getBoundingClientRect().top<=125) active=i});
  links.forEach((link,i)=>{
    if (i===active) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',progress,{passive:true});
new ResizeObserver(progress).observe(article);
window.addEventListener('keydown',e=>{
  if(e.key==='Escape' && !drawer.open && !e.defaultPrevented && !(window as any).isAnyOverlayOpen?.()) get('back-notes-link').click();
});
get('share-note-btn').onclick = async ()=>{
  const label = get('share-btn-text');
  try {
    await navigator.clipboard.writeText(location.href);
    label.textContent='Copied';
  } catch {
    label.textContent='Copy failed';
    window.prompt('Copy this link',location.href);
  }
  setTimeout(()=>label.textContent='Share ↗',2400);
};

function trigger(id:string,label:string,css:string) {
  const info = ANNOTATIONS[id];
  const button = document.createElement('button');
  button.className=css;
  button.dataset.annId=id;
  button.textContent=label;
  button.title=info.title;
  button.setAttribute('aria-haspopup','dialog');
  button.setAttribute('aria-label',label+' — '+info.title);
  button.onclick=()=>{
    playClick(1400,.015,.035);
    get('ann-category').textContent=info.category;
    get('ann-title').textContent=info.title;
    get('ann-formula-box').textContent=info.codeOrFormula;
    get('ann-desc').textContent=info.desc;
    get('ann-invariant').textContent=info.invariant;
    drawer.showModal();
  };
  return button;
}
drawer.onclick=e=>{
  if (e.target!==drawer) return;
  const bounds=drawer.getBoundingClientRect();
  if(e.clientX<bounds.left || e.clientX>bounds.right || e.clientY<bounds.top || e.clientY>bounds.bottom) drawer.close();
};;

// Keep the original source available without the inline annotation buttons.
article.querySelectorAll<HTMLElement>('pre[data-language="python"]').forEach((block, index) => {
  const source = block.textContent;
  const controls = document.createElement('div');
  controls.className = 'code-tools';
  const language = document.createElement('span');
  language.textContent = 'Python';
  const wrap = document.createElement('button');
  wrap.type = 'button';
  wrap.textContent = 'Wrap lines';
  wrap.setAttribute('aria-pressed', 'true');
  block.id = 'python-' + (index + 1);
  wrap.setAttribute('aria-controls', block.id);
  wrap.onclick = () => {
    const unwrapped = block.classList.toggle('original-lines');
    wrap.setAttribute('aria-pressed', String(!unwrapped));
  };
  const copy = document.createElement('button');
  copy.type = 'button';
  copy.textContent = 'Copy code';
  copy.setAttribute('aria-live', 'polite');
  let timer: number;
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(source ?? '');
      copy.textContent = 'Copied';
    } catch {
      copy.textContent = 'Copy failed';
    }
    clearTimeout(timer);
    timer = window.setTimeout(() => copy.textContent = 'Copy code', 2000);
  };
  controls.append(language, wrap, copy);
  block.before(controls);
});

// Shiki separates identifiers and punctuation into different spans.
const reasons: [RegExp,string][] = [
  [/^assert len\(np\.intersect1d/,'assert-intersect'],
  [/^t_purge_cutoff =/,'purge-cutoff'],
  [/^t_embargo_cutoff =/,'embargo-cutoff'],
  [/^(loop\.add_signal_handler|signal\.signal\(signal\.SIGTERM)/,'signal-handler'],
  [/^torch\.cuda\.synchronize\(\)/,'cuda-sync'],
  [/^sys\.exit\(0\)/,'sys-exit'],
  [/^class IFeatureStorageAdapter\(Protocol\)/,'protocol'],
  [/^@dataclass\(frozen=True\)/,'frozen-dataclass']
];
article.querySelectorAll<HTMLElement>('pre[data-language="python"] code .line').forEach(line=>{
  const reason = reasons.find(([pattern])=>pattern.test(line.textContent.trim()));
  if (!reason) return;
  line.classList.add('code-annotation-line');
  line.prepend(trigger('code-'+reason[1],'WHY?','ann-badge'));
});

// Use the source for display equations because Markdown consumes paired underscores.
const equations:string[] = JSON.parse(article.dataset.equations!);
const symbols:Record<string,string> = {
  'τ':'tau','h':'h','t_{i,0}':'t0','t_{i,1}':'t1','y_i':'yi','T_{drain}':'tdrain',
  'ε':'epsilon','Δ t_{ingress_sync}':'ingress-sync'
};
function math(source:string) {
  const plain = source.replace(/\\(left|right)/g,'').replace(/\\text\{([^}]+)\}/g,'$1')
    .replaceAll('\\_','_').replaceAll('\\,',' ').replaceAll('\\%','%')
    .replaceAll('\\mathcal{T}','T').replaceAll('\\mathcal{B}','B')
    .replace(/\\frac\{(.+)\}\{(P_.+)\}$/,'($1) / $2')
    .replace(/\\[a-zA-Z]+/g,key=>({
      '\\tau':'τ','\\epsilon':'ε','\\Delta':'Δ','\\delta':'δ','\\pm':'±','\\rho':'ρ','\\to':'→',
      '\\approx':'≈','\\times':'×','\\le':'≤','\\ge':'≥','\\land':'∧','\\in':'∈','\\max':'max'
    } as Record<string,string>)[key] ?? key);
  const fragment=document.createDocumentFragment();
  for(const part of plain.split(/(Δ t_\{ingress_sync\}|T_\{drain\}|t_\{i,[01]\}|y_i|τ|ε|\bh\b)/)){
    fragment.append(symbols[part] ? trigger('param-'+symbols[part],part,'math-annotation-btn') : part);
  }
  return fragment;
}
article.querySelectorAll('p').forEach(p=>{
  if (!p.textContent.startsWith('$$')) return;
  const source=equations.shift();
  if(source){p.className='formula'; p.replaceChildren(math(source))}
});
const walker=document.createTreeWalker(article,NodeFilter.SHOW_TEXT);
const nodes:Node[]=[];
while(walker.nextNode()){
  if(walker.currentNode.textContent?.includes('$') && !walker.currentNode.parentElement?.closest('code,pre,button')) nodes.push(walker.currentNode);
}
for(const node of nodes){
  const pieces=node.textContent!.split(/\$([^$]+)\$/);
  if(pieces.length===1) continue;
  const fragment=document.createDocumentFragment();
  pieces.forEach((piece,i)=>fragment.append(i%2 ? math(piece) : piece));
  node.parentNode!.replaceChild(fragment,node);
}
// Reuse the native column headers as labels when rows stack on small screens.
article.querySelectorAll('table').forEach(table => {
  const headers = table.tHead?.rows[0]?.cells;
  if (!headers) return;
  table.querySelectorAll('tbody td').forEach(cell => {
    if (!(cell instanceof HTMLTableCellElement)) return;
    cell.dataset.column = headers[cell.cellIndex]?.textContent ?? '';
    const value = document.createElement('span');
    value.append(...cell.childNodes);
    cell.append(value);
  });
  table.classList.add('enhanced');
});
article.querySelectorAll<HTMLElement>('table,.formula,pre').forEach(el=>el.tabIndex=0);
progress();
