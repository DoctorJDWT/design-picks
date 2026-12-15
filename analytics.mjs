import { render } from './report.mjs';

export const rounds = {
  'mixed-v1':['Notification switch','Floating post','Revenue card','Pit wall','Upload recovery','Rhythm game','Delete confirmation','Architecture','Equipment tooltip','Greenhouse'],
  'duo-v2-01':['Pickup code','Night sky','Audio trim','Museum map','Access expiry','Ramen counter','Offline edits','Desert rally','Class waitlist','Music sampler']
};
export const current = 'duo-v2-01';
const privacy = {
  'Cache-Control':'private, no-store', 'Referrer-Policy':'no-referrer',
  'X-Content-Type-Options':'nosniff', 'X-Robots-Tag':'noindex, nofollow',
  'Content-Security-Policy':`default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'`
};
const codes = ['S','D','T'];
const fields = rounds[current].flatMap((title,index)=>codes.map(code=>
  `sum(substr(votes,${index+1},1)='${code}') AS ${code}${index}`));
export const query = `SELECT date(received_utc) AS day, ${fields.join(',')}
  FROM ballots WHERE version=? AND received_utc >= ? GROUP BY day ORDER BY day DESC`;

const counts = () => [0,0,0];
function add(target,values){
  values.forEach((value,index)=>target[index]+=value);
}

export function summarize(rows,version=current){
  const questions=rounds[version];
  const total=counts(), groups=[counts(),counts()], items=questions.map(counts);
  const csv=['date_utc,question,category,skill,default,tie'];
  const days=rows.map(row=>{
    const daily=counts();
    questions.forEach((title,index)=>{
      const values=codes.map(code=>row[code+index]);
      add(items[index],values);
      add(groups[index%2],values);
      add(daily,values);
      csv.push([row.day,title,index%2?'Full screen':'Component',...values].join(','));
    });
    add(total,daily);
    return [row.day,daily];
  });
  return {version,total,groups,items,days,questions,csv:csv.join('\r\n')};
}

export async function analytics(request,env){
  const reply=(body,status,extra={})=>new Response(body,{status,headers:{...privacy,...extra}});
  if(request.method!=='GET') return reply(null,405);
  const auth=request.headers.get('Authorization');
  if(!env.ADMIN_KEY || !auth || auth.length>200 || !crypto.subtle.timingSafeEqual(
    ...[auth,'Basic '+btoa('admin:'+env.ADMIN_KEY)].map(text=>new TextEncoder().encode(text.padEnd(201,'\0')))
  )) return reply('Private dashboard',401,{'WWW-Authenticate':'Basic realm=DesignPicks'});
  const url=new URL(request.url);
  const version=url.searchParams.get('round') || current;
  if(!Object.hasOwn(rounds,version)) return reply('Unknown round',400);
  const period=url.searchParams.get('days') || 'all';
  if(!['7','30','90','all'].includes(period)) return reply('Unknown period',400);
  const now=new Date();
  const since=period==='all'?'':new Date(now.getTime()-(Number(period)-1)*86400000).toISOString().slice(0,10);
  const {results}=await env.DB.prepare(query).bind(version,since).all();
  const report=summarize(results,version);
  if(url.pathname==='/admin.csv') return reply(report.csv,200,{
    'Content-Type':'text/csv; charset=utf-8','Content-Disposition':`attachment; filename=design-picks-${version}-${period}.csv`
  });
  return reply(render(report,period,now),200,{'Content-Type':'text/html; charset=utf-8'});
}
