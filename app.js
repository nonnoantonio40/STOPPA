'use strict';
const cards=[['A','Asso',16],['2','Due',12],['3','Tre',13],['4','Quattro',14],['5','Cinque',15],['6','Sei',18],['7','Sette',21],['F','Fante',10,'♟'],['C','Cavallo',10,'♞'],['R','Re',10,'♚']];
let hand=[];
const $=id=>document.getElementById(id);
function toggle(i){if(hand.includes(i))hand=hand.filter(x=>x!==i);else if(hand.length<3)hand.push(i);render();}
function content(card){const [rank,,points,figure]=card;return (figure?'<span class="figure" aria-hidden="true">'+figure+'</span>':'')+'<span class="rank">'+rank+'</span><span class="points">'+points+' pt</span>';}
const buttons=cards.map((card,i)=>{const b=document.createElement('button');b.type='button';b.className='card';b.innerHTML=content(card);b.setAttribute('aria-label',card[1]+', '+card[2]+' punti');b.addEventListener('click',()=>toggle(i));$('deck').append(b);return b;});
function render(){
const total=hand.reduce((s,i)=>s+cards[i][2],0);
$('score').textContent=total;
$('status').textContent=total===55?'Punteggio massimo!':hand.length+' di 3 carte';
$('sum').textContent=hand.length?hand.map(i=>cards[i][2]).join(' + ')+' = '+total:'';
$('hand').replaceChildren();
for(let j=0;j<3;j++){const i=hand[j];const slot=document.createElement(i===undefined?'div':'button');slot.className='slot'+(i===undefined?'':' filled');if(i===undefined){slot.innerHTML='<span class="plus" aria-hidden="true">+</span><span>Carta '+(j+1)+'</span>';}else{slot.type='button';slot.innerHTML=content(cards[i]);slot.setAttribute('aria-label','Rimuovi '+cards[i][1]);slot.addEventListener('click',()=>{toggle(i);buttons[i].focus();});}$('hand').append(slot);}
buttons.forEach((b,i)=>{b.setAttribute('aria-pressed',String(hand.includes(i)));b.disabled=hand.length===3&&!hand.includes(i);});
}
$('reset').addEventListener('click',()=>{hand=[];render();});render();
if('serviceWorker' in navigator){navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{$('offline').textContent='Disponibile anche offline';}).catch(()=>{$('offline').textContent='Modalità offline non disponibile';});}
