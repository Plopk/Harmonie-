const assert=require('node:assert/strict'),T=require('./theory.js'),pool=T.buildPool();
assert(pool.length>100);assert.equal(new Set(pool.map(p=>p.id)).size,pool.length);
for(const q of pool){assert.equal(T.semitones(q.d,q.q),q.n);assert.equal(T.quality(q.d,q.n),q.q);assert(q.n>=0&&q.n<=12);for(let i=0;i<5;i++){let d=T.degreeOptions(q.d),k=T.qualityOptions(q.q);assert.equal(d.length,4);assert.equal(new Set(d).size,4);assert(d.includes(q.d));assert.equal(k.length,4);assert.equal(new Set(k).size,4);assert(k.includes(q.q));}}
for(const [a,b,d,q,n] of [['Fa♭','La♭',3,'majeur',4],['Mi','La♭',4,'diminué',4],['Do','Si',7,'majeur',11],['Sol','Do♯',4,'augmenté',6],['La','Mi♭',5,'diminué',6]])assert(pool.some(p=>p.from===a&&p.to===b&&p.d===d&&p.q===q&&p.n===n),a+' '+b);
const deck=T.createDeck();let ids=[];for(let i=0;i<deck.size*3;i++)ids.push(deck.next().id);for(let i=0;i<3;i++)assert.equal(new Set(ids.slice(i*deck.size,(i+1)*deck.size)).size,deck.size);for(let i=1;i<ids.length;i++)assert.notEqual(ids[i],ids[i-1]);
console.log('OK: '+pool.length+' questions, 4 choix uniques, cas musicaux, 3 cycles complets sans doublon consécutif.');
