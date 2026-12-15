const check=(ok,message)=>{if(!ok)throw Error(message)};
check(pairs.filter(pair=>pair[2]===0).length===5,'balanced sides');
check(pairs.every((pair,index)=>pair[4]===(index%2?'Full screen':'Component')),'alternating groups');
window.matchMedia=()=>({matches:true});
deck.setPointerCapture=()=>{};
function swipe(dx,dy=0,type='pointerup'){
 const start={pointerId:7,isPrimary:true,button:0,clientX:160,clientY:80};
 for(const event of ['pointerdown','pointermove',type])deck.dispatchEvent(new PointerEvent(event,event==='pointerdown'?start:{...start,clientX:160+dx,clientY:80+dy}));
}
deck.querySelector('button').click();check(zoom===0,'zoom');get('other').click();check(zoom===1,'switch zoom');get('back').click();
swipe(9);swipe(30,150);swipe(130,0,'pointercancel');check(!answers.length,'accidental vote');
swipe(-120);swipe(120);check(answers.join()==='0,1','swipe mapping');
get('undo').click();get('undo').click();check(!answers.length,'undo');
for(let index=0;index<10;index++){
 check(get('brief').textContent===pairs[index][1]&&get('brief').getBoundingClientRect().top>=deck.getBoundingClientRect().bottom,'shared prompt below pair');
 check(!get('results').textContent&&!document.body.innerText.includes('Default Astra'),'early reveal');
 const side=index<4?1-pairs[index][2]:pairs[index][2];swipe(side?120:-120);
}
const percents=()=>Array.from(document.querySelectorAll('.legend strong'),node=>node.textContent).join();
check(percents()==='40%,60%,0%'&&document.querySelectorAll('details').length===10,'result');
check(get('groups').children.length===2&&[...get('groups').children].every(row=>row.textContent.includes('2 default · 3 skill · 0 tied')),'group totals');
document.querySelectorAll('details').forEach((detail,index)=>check(detail.querySelector('.pair + .prompt span').textContent===pairs[index][1],'results prompt'));
get('restart').click();for(let index=0;index<10;index++)get('tie').click();check(percents()==='0%,0%,100%'&&!get('results').innerText.includes('NaN'),'ties');
get('restart').click();for(let index=0;index<10;index++)pick(index<4?2:pairs[index][2]);
check(percents()==='0%,60%,40%'&&get('results').innerText.includes('100% skill'),'mixed');
get('restart').click();pairs.forEach(pair=>pick(pair[4]==='Full screen'?pair[2]:1-pair[2]));
check(get('groups').children[0].textContent.includes('5 default')&&get('groups').children[1].textContent.includes('5 skill'),'group separation');
check(document.documentElement.scrollWidth<=innerWidth,'overflow');console.log('PASS: zoom, both directions, cancelled/vertical/short drags, undo, blind reveal, 40/60, 10 answers, reset, ties and mixed split');
