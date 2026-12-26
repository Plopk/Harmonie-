'use strict';
const T=Theory,$=id=>document.getElementById(id);
const deck=T.createDeck();let question=null,phase='degree',options=[],timer=null,screen='home',wrong=new Set();
function setScreen(id){clearTimeout(timer);timer=null;if(phase==='done')nextQuestion();screen=id;for(const x of ['home','harmony','table','pending'])$(x).hidden=x!==id;if(id==='harmony'){if(!question)nextQuestion();else render()}if(id==='table')buildTable();window.scrollTo(0,0)}
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>{let x=b.dataset.open;if(x==='metro'){$('pending-title').textContent='Métronome';setScreen('pending')}else setScreen(x)}));
$('open-table').addEventListener('click',()=>setScreen('table'));
function nextQuestion(){question=deck.next();phase='degree';wrong=new Set();options=T.degreeOptions(question.d);if(screen==='harmony'){render();replay($('notes'))}}
function replay(el){el.classList.toggle('enter',false);void el.offsetWidth;el.classList.toggle('enter',true)}
function noteHTML(text,octave,show){return '<span>'+text+(show?'<sup>'+octave+'</sup>':'')+'</span>'}
function render(){const q=question;const octaves=q.from===q.to;$('notes').innerHTML=noteHTML(q.from,q.fromOctave,octaves)+'<span class="dash">–</span>'+noteHTML(q.to,q.toOctave,octaves);$('phase').textContent=phase==='degree'?'Quel intervalle ?':phase==='quality'?T.names[q.d-1]+' : quelle qualité ?':T.names[q.d-1]+' '+T.label(q.d,q.q).toLowerCase();$('status').textContent=phase==='done'?'✓ '+T.fmt(q.n)+' ton'+(q.n>2?'s':''):wrong.size?'Réessaie.':'';$('status').classList.toggle('correct',phase==='done');replay($('phase'));
const holder=$('answers');holder.replaceChildren();let degreePhase=phase==='degree';for(let value of options){let b=document.createElement('button');b.type='button';b.className='answer';b.dataset.value=value;let d=degreePhase?value:q.d;b.dataset.degree=d;b.style.setProperty('--color',T.colors[d-1]);b.style.setProperty('--ink',T.ink[d-1]);b.style.setProperty('--shadow',T.shadows[d-1]);b.textContent=degreePhase?T.names[value-1]:T.label(q.d,value);if(wrong.has(value)){b.classList.add('wrong');b.disabled=true}if(phase==='done'){b.disabled=true;if(value===q.q)b.classList.add('right')}b.addEventListener('click',()=>choose(value,b));holder.append(b)}}
function choose(v,b){if(phase==='done'||wrong.has(v))return;
if(phase==='degree'&&v===question.d){phase='quality';wrong=new Set();options=T.qualityOptions(question.q);render();return}
if(phase==='quality'&&v===question.q){phase='done';render();timer=setTimeout(()=>{timer=null;if(screen==='harmony')nextQuestion()},650);return}
wrong.add(v);b.classList.add('wrong');b.disabled=true;$('status').textContent='Réessaie.'}
function buildTable(){let html='<table><thead><tr><th>Intervalle</th><th>dim.</th><th>min.</th><th>juste</th><th>maj.</th><th>aug.</th></tr></thead><tbody>';T.names.forEach((v,i)=>{let d=i+1;html+='<tr><td><span class="degree-chip" style="--color:'+T.colors[i]+';--ink:'+T.ink[i]+'">'+d+'</span>'+v+'</td>';T.qualities.forEach(q=>{let n=T.semitones(d,q);html+='<td>'+(n===null||n<0?'–':T.fmt(n))+'</td>'});html+='</tr>'});$('interval-table').innerHTML=html+'</tbody></table>'}
if('serviceWorker' in navigator&&location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
