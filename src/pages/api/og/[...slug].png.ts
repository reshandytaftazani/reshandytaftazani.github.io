import type { APIRoute } from 'astro';
import { Resvg } from '@resvg/resvg-js';
import { countLabel, getProjects, projectCounts } from '../../../utils/projects';
import { getNotes, readingTime } from '../../../utils/notes';

function preview(slug:string, title:string, subtitle:string, section:string, label:string) {
  return {params:{slug},props:{title,subtitle,section,label}};
}

export async function getStaticPaths() {
  const projects = await getProjects();
  const {systems,concepts} = projectCounts(projects);
  const notes = await getNotes();
  return [
    preview('default','Reshandy Taftazani','Computer Science undergraduate at Universitas Indonesia','Machine learning & systems',countLabel(systems,'SELECTED PROJECT')),
    preview('resume','Résumé','Reshandy Taftazani Aulya · Computer Science undergraduate','Universitas Indonesia','Depok, Indonesia'),
    preview('projects','Project archive','Machine learning, desktop tools and web applications','Engineering',countLabel(systems,'PROJECT')+' / '+countLabel(concepts,'CONCEPT')),
    preview('notes','Technical notes','Model evaluation, Python workers and feature stores','Field notes',countLabel(notes.length,'ARTICLE')),
    ...projects.map(({id,data:p})=>preview('projects/'+id,p.title,p.subtitle,p.type==='concept'?'Research concept':'Project · '+p.category,p.status)),
    ...notes.map(n=>preview('notes/'+n.id,n.data.title,n.data.subtitle,n.data.category,n.data.publishedAt+' / '+readingTime(n))),
  ];
}

function escapeXml(s:string) {
  return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
}

function lines(text:string,limit:number) {
  const result:string[]=[];
  for (const word of text.split(/\s+/)) {
    const last = result.length-1;
    if(last<0 || result[last].length+word.length+1>limit) result.push(word);
    else result[last]+=' '+word;
  }
  return result;
}

export const GET: APIRoute = ({props})=>{
  const {title,subtitle,section,label} = props as ReturnType<typeof preview>['props'];
  const headings = lines(title,28);
  const size = headings.length===1 ? 92 : 68;
  const top = headings.length===1 ? 295 : 225;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" font-family="Arial, Liberation Sans, DejaVu Sans" fill="#191915">
    <rect width="1200" height="630" fill="#f8f7f2"/>
    <path d="M72 124H1128M72 504H1128" stroke="#191915" stroke-width="2"/>
    <rect x="72" y="71" width="18" height="18" fill="#ff521b"/>
    <g font-size="22" letter-spacing="1">
      <text x="108" y="88">${escapeXml(section.toUpperCase())}</text>
      <text x="1128" y="88" text-anchor="end">${escapeXml(label.toUpperCase())}</text>
    </g>
    ${headings.map((line,i)=>`<text x="68" y="${top+i*74}" font-size="${size}" letter-spacing="-3">${escapeXml(line)}${i===headings.length-1?'<tspan fill="#ff521b">.</tspan>':''}</text>`).join('')}
    ${lines(subtitle,64).map((line,i)=>`<text x="72" y="${top+headings.length*74+i*37}" font-size="29" fill="#575650">${escapeXml(line)}</text>`).join('')}
    <text x="72" y="565" font-size="27">Reshandy Taftazani Aulya</text>
    <text x="1128" y="565" text-anchor="end" font-size="24">reshandytaftazani.github.io</text>
  </svg>`;
  return new Response(new Resvg(svg).render().asPng(),{headers:{'Content-Type':'image/png'}});
};
