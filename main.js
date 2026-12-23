const intro=document.querySelector('#intro'),stages=[...document.querySelectorAll('.intro-stage')],dots=[...document.querySelectorAll('.intro-dots span')],light=document.querySelector('#light'),year=document.querySelector('#year');let timers=[],animationId=0,playing=false,toastTimer;
function later(fn,ms){timers.push(setTimeout(fn,ms))}
function clearTimers(){timers.forEach(clearTimeout);timers=[];cancelAnimationFrame(animationId)}
function stage(n){stages.forEach((el,i)=>el.classList.toggle('active',i===n));dots.forEach((el,i)=>el.classList.toggle('on',i===n));stages.forEach((el,i)=>el.inert=i!==n)}
function closeIntro(toTown=false){clearTimers();playing=false;intro.classList.add('closed');intro.inert=true;document.body.style.overflow='';try{sessionStorage.setItem('shaneIntroViewed','1')}catch(e){}if(toTown)document.querySelector('#town').scrollIntoView({behavior:'smooth'});document.querySelector('#replay').focus({preventScroll:true})}
function openIntro(){clearTimers();playing=false;intro.classList.remove('closed');intro.inert=false;document.body.style.overflow='hidden';stages[0].classList.remove('lit');year.textContent='1977';light.disabled=false;stage(0);light.focus({preventScroll:true})}
function startStory(){if(playing)return;playing=true;light.disabled=true;stages[0].classList.add('lit');later(()=>{stage(1);const start=performance.now();function tick(n){const t=Math.min(1,(n-start)/1900);year.textContent=String(1977+Math.floor(50*t));if(t<1)animationId=requestAnimationFrame(tick)}animationId=requestAnimationFrame(tick)},1300);later(()=>stage(2),4500);later(()=>closeIntro(true),8500)}
light.onclick=startStory;document.querySelector('#skip').onclick=()=>closeIntro();document.querySelector('#enter').onclick=()=>closeIntro(true);document.querySelector('#replay').onclick=openIntro;document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!intro.classList.contains('closed'))closeIntro()});
try{if(sessionStorage.getItem('shaneIntroViewed')||location.hash){closeIntro()}else{openIntro()}}catch(e){openIntro()}
document.querySelectorAll('.placeholder').forEach(button=>button.onclick=()=>{const toast=document.querySelector('#toast');toast.textContent=button.dataset.name+'｜正式連結將於內容確認後更新。';toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),3600)});
const imageDialog=document.querySelector('#image-dialog');
document.querySelectorAll('[data-image]').forEach(button=>button.addEventListener('click',()=>{
  imageDialog.querySelector('img').src=button.dataset.image;
  imageDialog.querySelector('img').alt=button.dataset.alt;
  imageDialog.querySelector('p').textContent=button.dataset.alt;
  imageDialog.showModal();
}));
imageDialog.querySelector('.dialog-close').addEventListener('click',()=>imageDialog.close());
imageDialog.addEventListener('click',e=>{if(e.target===imageDialog)imageDialog.close()});
