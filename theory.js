(function(root,factory){const t=factory();if(typeof module==='object'&&module.exports)module.exports=t;else root.Theory=t})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const names=['Unisson','Seconde','Tierce','Quarte','Quinte','Sixte','Septième','Octave'];
const notes=['Do','Ré','Mi','Fa','Sol','La','Si'],natural=[0,2,4,5,7,9,11],major=[0,2,4,5,7,9,11,12];
const colors=['#101010','#e693b9','#76a2e3','#e6ce61','#d65e58','#75b57f','#f4f0e2','#926341'];
const ink=['#ffffff','#271321','#152535','#302407','#301411','#14321b','#25251f','#ffffff'];
const shadows=['#353535','#93506e','#3e639b','#8c762d','#873834','#416e4b','#9e9989','#563824'];
const qualities=['diminué','mineur','juste','majeur','augmenté'];
function perfect(d){return [1,4,5,8].includes(d)}
function semitones(d,q){if(!Number.isInteger(d)||d<1||d>8)return null;const offsets=perfect(d)?{'diminué':-1,'juste':0,'augmenté':1}:{'diminué':-2,'mineur':-1,'majeur':0,'augmenté':1};let x=offsets[q];return x===undefined?null:major[d-1]+x}
function quality(d,n){return qualities.find(q=>semitones(d,q)===n)||null}
function label(d,q){if(d===1||q==='juste')return q.charAt(0).toUpperCase()+q.slice(1);return q.charAt(0).toUpperCase()+q.slice(1)+'e'}
function fmt(n){return String(n/2).replace('.',',')}
function spell(i,a){return notes[i%7]+(a<0?'♭':a>0?'♯':'')}
function buildPool(){let p=[];for(let i=0;i<7;i++)for(let a=-1;a<=1;a++)for(let d=1;d<=8;d++)for(let b=-1;b<=1;b++){const j=i+d-1, n=natural[j%7]+12*Math.floor(j/7)+b-natural[i]-a,q=quality(d,n);if(!q||n<0||n>12)continue;if((d===1||d===8)&&q!=='juste')continue;if(d!==1&&n===0)continue;p.push(Object.freeze({id:[i,a,d,b].join(':'),from:spell(i,a),to:spell(j,b),d,q,n,fromOctave:4,toOctave:4+Math.floor(j/7)}))}return Object.freeze(p)}
function shuffle(a,rng=Math.random){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function degreeOptions(d,rng=Math.random){return shuffle([d,...shuffle([1,2,3,4,5,6,7,8].filter(x=>x!==d),rng).slice(0,3)],rng)}
function qualityOptions(q,rng=Math.random){return shuffle([q,...shuffle(qualities.filter(x=>x!==q),rng).slice(0,3)],rng)}
function createDeck(rng=Math.random){const pool=buildPool();let bag=[],last=null;return {next(){if(!bag.length){bag=shuffle(pool,rng);if(last&&bag[bag.length-1].id===last&&bag.length>1){[bag[0],bag[bag.length-1]]=[bag[bag.length-1],bag[0]]}}const x=bag.pop();last=x.id;return x},size:pool.length}}
return {names,notes,natural,colors,ink,shadows,qualities,perfect,semitones,quality,label,fmt,buildPool,shuffle,degreeOptions,qualityOptions,createDeck}
});
