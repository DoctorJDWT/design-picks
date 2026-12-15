const sum=values=>values.reduce((total,value)=>total+value,0);
const percent=(value,total)=>total?`${Number((100*value/total).toFixed(1))}%`:'—';
const colors=['#087660','#5e54b6','#a4abb3'];
function bar(values){
  return `<div class=bar aria-hidden=true>${values.map((value,index)=>`<i style='background:${colors[index]};flex:${value}'></i>`).join('')}</div>`;
}
function row(name,values,detail){
  return `<div class=line><div>${name}<small>${detail}</small></div>${bar(values)}${values.map((value,index)=>`<div class=num><b>${value}</b><small>${percent(value,sum(values))}</small></div>`).join('')}</div>`;
}
function section(title,content){
  return `<section><h2>${title}</h2><div class='line head'><span>Breakdown</span><span></span><span>Skill</span><span>Default</span><span>Ties</span></div>${content}</section>`;
}
export function render({version,total,groups,items,days,questions},period,now){
  const labels=[version==='mixed-v1'?'Skill + repo':'Skill v2','Default Astra','Tie'];
  const count=sum(total),decided=total[0]+total[1];
  const headline=!count?'No submissions yet':!decided?'Every vote was a tie':total[0]===total[1]?'Even split on decisive votes':`${labels[Number(total[1]>total[0])]} leads by ${Math.abs(total[0]-total[1])} votes`;
  const categories=['Components','Full screens'];
  return `<!doctype html><html lang=en><meta charset=utf-8><meta name=viewport content='width=device-width, initial-scale=1'><title>Design Picks · Private analytics</title>
  <style>
  *{box-sizing:border-box}body{margin:0;background:#f5f5f0;color:#172d2a;font:15px/1.45 system-ui,sans-serif;font-variant-numeric:tabular-nums}main{max-width:960px;margin:auto;padding:24px clamp(14px,4vw,36px)}header,nav,.legend,footer{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}header{border-bottom:1px solid #cbd4cd;padding-bottom:16px}header b{font-size:19px;letter-spacing:-.6px}a{color:#075d4e;text-underline-offset:4px;padding:10px 4px}nav{justify-content:start;margin:18px 0}nav a{padding:10px 13px;border-radius:8px;text-decoration:none;font-weight:600}nav a:hover{background:#e3e9e3}nav a[aria-current]{background:#183832;color:white}nav a:last-child{margin-left:auto}section,article{background:white;border:1px solid #dce1da;border-radius:16px;padding:clamp(14px,3vw,28px);margin-bottom:16px}h1,h2,p{margin:0}h1{font-size:clamp(23px,4vw,36px);line-height:1.16;letter-spacing:-.04em;margin:8px 0}h2{font-size:20px;letter-spacing:-.03em;margin-bottom:12px}p,small,footer,.head{color:#53645f;font-size:13px}small{display:block}.bar{display:flex;background:#ebeeeb;height:12px;border-radius:5px;overflow:hidden}.bar i+ i{border-left:1px solid white}.legend{display:grid;grid-template-columns:repeat(3,1fr)}.legend strong{display:block;font-size:clamp(21px,4vw,32px);letter-spacing:-.04em}.legend i{display:inline-block;height:9px;width:9px;border-radius:50%;margin-right:5px}article>.bar{height:24px;margin:24px 0 14px}.line{display:grid;align-items:center;grid-template-columns:1.4fr 2fr repeat(3,.55fr);gap:10px;border-top:1px solid #e5e9e5;padding:11px 0}.head,.num{text-align:right}.head span:first-child{text-align:left}.head{border:0;font-weight:600}.history{max-height:420px;overflow:auto}.history .head{position:sticky;top:0;background:white}footer{padding:8px 0 24px}a:focus-visible{outline:3px solid #5e54b6}
  @media(max-width:620px){.line{grid-template-columns:minmax(0,1fr) repeat(3,51px);gap:5px;font-size:13px}.line .bar{grid-row:2;grid-column:1/-1;height:7px}.head span:nth-child(2){display:none}nav{gap:2px}nav a{padding:10px 7px;font-size:13px}.legend{font-size:12px}small,.head{font-size:12px}.legend i{display:none}}
  </style><main><header><b>Design Picks / Analytics</b><small>Private · ${version}</small></header>
  <nav aria-label='Round'>${[['duo-v2-01','Skill v2'],['mixed-v1','Original round']].map(([key,label])=>`<a href='?round=${key}&amp;days=${period}' ${key===version?'aria-current=page':''}>${label}</a>`).join('')}</nav>
  <nav aria-label='Date range'>${['7','30','90','all'].map(key=>`<a href='?round=${version}&amp;days=${key}' ${key===period?'aria-current=page':''}>${key==='all'?'All time':key+'d'}</a>`).join('')}<a href='/admin.csv?round=${version}&amp;days=${period}'>Export CSV ↓</a></nav>
  <article><p>${count/10} submitted ballots · ${count} votes</p><h1>${headline}</h1>
  <p>${count?`Skill share excluding ties: ${percent(total[0],decided)}. All bars and percentages below include ties.`:'Only submitted ballots count. Try a wider date range or refresh after someone submits.'}</p>
  ${bar(total)}<div class=legend>${labels.map((name,index)=>`<div><i style='background:${colors[index]}'></i>${name}<strong>${percent(total[index],count)}</strong><small>${total[index]} votes</small></div>`).join('')}</div></article>
  ${count?section('By design type',groups.map((values,index)=>row(categories[index],values,'5 questions')).join(''))+
  `<div class=historywrapper>`+section('Daily results · UTC',`<div class=history>${days.map(([date,values])=>row(date,values,`${sum(values)/10} ballots`)).join('')}</div>`)+`</div>`+
  section('By question',items.map((values,index)=>row(`${index+1}. ${questions[index]}`,values,index%2?'Full screen':'Component')).join('')):''}
  <footer><span>Ballots, not unique people. Only days with submissions are shown.</span><a href='?round=${version}&amp;days=${period}'>Refresh · ${now.toISOString().slice(0,16).replace('T',' ')} UTC</a></footer></main></html>`;
}
