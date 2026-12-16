const W=640,H=400,X=64,Y=37,R=606,B=343, inks=['#226cdb','#c24469','#147d54','#7b50b7','#606a7c'];
const safe=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const clip=(n,a,b)=>Math.round(Math.min(b,Math.max(a,n)));
const ns='http://www.w3.org/2000/svg';
const MAX_STROKES=64,MAX_POINTS=160;
function style(){
 if(document.getElementById('te-draw-mode-style'))return;
 const el=document.createElement('style');el.id='te-draw-mode-style';
 el.textContent='.te-draw-tabs,.te-draw-toolbar{display:flex;gap:.5rem;align-items:center;flex-wrap:wrap;margin:.75rem 0}.te-draw-tabs button[aria-pressed=true]{outline:2px solid var(--accent);outline-offset:1px}.te-draw-board{display:block;width:100%;height:auto;touch-action:none;user-select:none;cursor:crosshair;border:1px solid var(--line);border-radius:.6rem}.te-draw-panel[hidden],.te-structured-panel[hidden],.te-draw-toolbar[hidden]{display:none!important}.te-draw-toolbar label{display:flex;align-items:center;gap:.4rem;margin:0}.te-draw-toolbar select{width:auto}';
 document.head.append(el);
}
function board(cfg){
 const parts=[];for(let i=0;i<=5;i++){
 const x=X+(R-X)*i/5,y=B-(B-Y)*i/5;
 parts.push(`<path d="M${x} ${Y}V${B} M${X} ${y}H${R}" stroke="var(--line)" fill="none"/>`);
 if(cfg.numeric!==false)parts.push(`<text x="${x}" y="${B+19}" text-anchor="middle">${safe(+(Number(cfg.xMax??100)*i/5).toPrecision(5))}</text>${i?`<text x="${X-8}" y="${y+4}" text-anchor="end">${safe(+(Number(cfg.yMax??100)*i/5).toPrecision(5))}</text>`:''}`);
 }
 return `<svg class="te-draw-board" viewBox="0 0 ${W} ${H}" role="img" aria-label="Freehand economic graph canvas"><g font-size="13" fill="var(--text)">${parts.join('')}<path d="M${X} ${Y-8}V${B}H${R+7}" stroke="var(--text)" stroke-width="2" fill="none"/><text x="${X}" y="20">${safe(cfg.yLabel??'Price / cost')}</text><text x="${R}" y="${B+43}" text-anchor="end">${safe(cfg.xLabel??'Quantity')}</text></g><g data-draw-ink></g></svg>`;
}
function clean(old){
 const rows=Array.isArray(old?.strokes)?old.strokes:[];
 return rows.slice(0,MAX_STROKES).flatMap(s=>{
 const pts=(Array.isArray(s?.pts)?s.pts:[]).slice(0,MAX_POINTS).filter(p=>Array.isArray(p)&&Number.isFinite(p[0])&&Number.isFinite(p[1])).map(([x,y])=>[clip(x,X,R),clip(y,Y,B)]);
 return pts.length?[{ink:inks.includes(s.ink)?s.ink:inks[0],pts}]:[];
 });
}
export function wireGraphDraw(host,{initial,save=()=>{},scale=()=>({}),autoGrade=false,readOnly=false,resetOnMount=false}={}){
 if(!host||host.previousElementSibling?.classList.contains('te-draw-tabs'))return;
 style();
 host.classList.add('te-structured-panel');
 const tabs=document.createElement('div'),panel=document.createElement('section');
 tabs.className='te-draw-tabs';tabs.setAttribute('role','group');tabs.setAttribute('aria-label','Graph input mode');
 tabs.innerHTML='<button type="button" class="secondary" data-draw-mode="graph">Graph</button><button type="button" class="secondary" data-draw-mode="draw">Draw</button>';
 panel.className='te-draw-panel';
 panel.innerHTML=`<p class="small">${readOnly?'Your saved freehand drawing.':autoGrade?'Draw with a finger, mouse or pen. Use Graph mode for automatic checks; freehand drawings are for your own work.':'Draw with a finger, mouse or pen. Your drawing and structured graph are saved separately.'}</p><div class="te-draw-toolbar"${readOnly?' hidden':''}><label>Pen colour <select aria-label="Pen colour">${['Blue','Pink','Green','Purple','Grey'].map((s,i)=>`<option value="${i}">${s}</option>`).join('')}</select></label><button class="secondary" type="button" data-draw-undo>Undo stroke</button><button class="text-button" type="button" data-draw-clear>Clear drawing</button></div><div data-draw-board></div><p role="status" class="small" data-draw-status></p>`;
 host.before(tabs);host.after(panel);
 let mode=initial?.mode==='draw'?'draw':'graph',strokes=clean(initial),active=null,svg,layer,ghost;
 const undo=panel.querySelector('[data-draw-undo]'),clear=panel.querySelector('[data-draw-clear]'),status=panel.querySelector('[data-draw-status]'),select=panel.querySelector('select');
 const persist=()=>save({mode,strokes});
 const controls=()=>{undo.disabled=clear.disabled=!strokes.length};
 function path(stroke){
 const p=document.createElementNS(ns,'path');p.setAttribute('stroke',stroke.ink);p.setAttribute('stroke-width','3');p.setAttribute('stroke-linecap','round');p.setAttribute('stroke-linejoin','round');p.setAttribute('fill','none');updatePath(p,stroke.pts);return p;
 }
 function updatePath(p,pts){const [x,y]=pts[0];p.setAttribute('d','M'+pts.map(a=>a.join(' ')).join('L')+(pts.length===1?`L${x+0.25} ${y}`:''));}
 function mount(){
 panel.querySelector('[data-draw-board]').innerHTML=board(scale());
 svg=panel.querySelector('svg');layer=svg.querySelector('[data-draw-ink]');layer.append(...strokes.map(path));controls();
 if(readOnly)return;
 function pos(e){const t=svg.getScreenCTM();if(!t)return null;const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(t.inverse());return [clip(p.x,X,R),clip(p.y,Y,B)];}
 svg.addEventListener('pointerdown',e=>{
 if(active||e.button!==0)return;
 if(strokes.length>=MAX_STROKES){status.textContent='Drawing limit reached. Undo or clear strokes to keep drawing.';return;}
 const pt=pos(e);if(!pt)return;
 status.textContent='';active={id:e.pointerId,ink:inks[select.value]||inks[0],pts:[pt]};ghost=path(active);layer.append(ghost);svg.setPointerCapture?.(e.pointerId);
 });
 svg.addEventListener('pointermove',e=>{
 if(active?.id!==e.pointerId)return;
 const pt=pos(e),p=active.pts,last=p.at(-1);
 if(pt&&Math.hypot(pt[0]-last[0],pt[1]-last[1])>=3){if(p.length>=MAX_POINTS)active.pts=p.filter((_,i)=>i%2===0||i===p.length-1);active.pts.push(pt);updatePath(ghost,active.pts);}
 });
 for(const event of ['pointerup','pointercancel','lostpointercapture'])svg.addEventListener(event,e=>{if(active?.id===e.pointerId)finish();});
 }
 function finish(){
 if(!active)return;
 const {ink,pts}=active;active=null;strokes.push({ink,pts});persist();controls();
 }
 function show(next,write){
 finish();mode=next;host.hidden=mode!=='graph';panel.hidden=mode!=='draw';
 tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.drawMode===mode)));
 if(mode==='draw'&&(!svg||resetOnMount))mount();
 if(write&&!readOnly)persist();
 }
 tabs.querySelectorAll('button').forEach(b=>b.onclick=()=>show(b.dataset.drawMode,true));
 undo.onclick=()=>{finish();if(strokes.length){strokes.pop();layer.lastElementChild?.remove();controls();persist();status.textContent='Last stroke undone.'}};
 clear.onclick=()=>{finish();if(strokes.length&&!confirm('Clear your freehand drawing? Your structured graph will stay saved.'))return;strokes=[];layer.replaceChildren();controls();persist();status.textContent='Drawing cleared.'};
 show(mode,false);
}
