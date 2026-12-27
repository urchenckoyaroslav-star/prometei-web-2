const walletBox=el('wallets'), walletTabs=el('coin-picker'), walletZoom=el('coin-dialog');
let walletIndex=0;
const walletTitle=()=>walletCards[walletIndex].asset+' · '+walletCards[walletIndex].network;
function drawWallet(){
 const w=walletCards[walletIndex];
 walletBox.style.setProperty('--coin',w.color);
 walletBox.setAttribute('aria-label',localText('Donation wallets','Кошельки для донатов','Carteras de donaciones'));
 el('coin-position').textContent='0'+(walletIndex+1)+' / 0'+walletCards.length;
 el('coin-prev').ariaLabel=localText('Previous wallet','Предыдущий кошелёк','Cartera anterior');
 el('coin-next').ariaLabel=localText('Next wallet','Следующий кошелёк','Cartera siguiente');
 el('coin-mark').textContent=w.symbol;
 el('coin-name').textContent=w.asset;
 el('coin-network').textContent=w.network;
 el('donation-address').textContent=w.address;
 el('coin-copy-label').textContent=localText('Copy address','Скопировать адрес','Copiar dirección');
 el('donation-copy').ariaLabel=el('coin-copy-label').textContent+' · '+walletTitle();
 el('coin-zoom').ariaLabel=localText('Enlarge QR','Увеличить QR','Ampliar QR')+' · '+walletTitle();
 el('coin-close').ariaLabel=tr('Close');
 const qr=el('coin-qr');
 qr.alt='QR · '+walletTitle();
 qr.src='data:image/png;base64,'+w.qr;
 [...walletTabs.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===walletIndex)));
}
function selectWallet(i){
 if(walletZoom.open)return;
 walletIndex=(i+walletCards.length)%walletCards.length;
 activeSupportCopy=null;
 el('donation-feedback').textContent='';
 drawWallet();
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
  walletBox.querySelector('.coin-info').animate([{transform:'translateY(4px)'},{transform:'translateY(0)'}],{duration:180});
}
walletCards.forEach((w,i)=>{
 const tab=add(walletTabs,'button',i===0?'TRC20':i===1?'BEP20':w.asset);
 tab.type='button';tab.style.setProperty('--chip',w.color);
 tab.ariaLabel=tab.title=w.asset+' · '+w.network;
 tab.onclick=()=>selectWallet(i);
});
el('coin-prev').onclick=()=>selectWallet(walletIndex-1);
el('coin-next').onclick=()=>selectWallet(walletIndex+1);
walletBox.onkeydown=e=>{
 if(walletZoom.open||!['ArrowLeft','ArrowRight'].includes(e.key))return;
 e.preventDefault();
 selectWallet(walletIndex+(e.key==='ArrowLeft'?-1:1));
 if(walletTabs.contains(e.target))walletTabs.children[walletIndex].focus();
};
let swipeStart;
walletBox.addEventListener('touchstart',e=>{
 swipeStart=e.touches.length===1&&e.target.closest('.coin-view,.coin-info,.coin-top')?e.touches[0]:null;
},{passive:true});
walletBox.addEventListener('touchend',e=>{
 if(!swipeStart)return;
 const dx=e.changedTouches[0].clientX-swipeStart.clientX,dy=e.changedTouches[0].clientY-swipeStart.clientY;
 swipeStart=null;
 if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.6)selectWallet(walletIndex+(dx<0?1:-1));
},{passive:true});
el('coin-zoom').onclick=()=>{
 walletZoom.querySelector('h3').textContent=walletTitle();
 walletZoom.querySelector('img').src=el('coin-qr').src;
 walletZoom.querySelector('code').textContent=walletCards[walletIndex].address;
 walletZoom.showModal();
};
el('coin-close').onclick=()=>walletZoom.close();
