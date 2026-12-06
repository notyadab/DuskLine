(function(){
var views=['home','about','socials','shop'],rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function route(){
 var h=(location.hash||'#home').slice(1);if(views.indexOf(h)<0)h='home';
 views.forEach(function(v){var e=document.getElementById(v);e.classList.toggle('on',v===h)});
 document.body.className='p-'+h;
 document.querySelectorAll('.nav a.l').forEach(function(a){a.getAttribute('href')==='#'+h?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 document.title=(h==='home'?'':h.charAt(0).toUpperCase()+h.slice(1)+' · ')+'DuskLine';
 window.scrollTo(0,0);
 if(h==='home'&&seen)document.getElementById('stage').classList.add('skip');
}
var seen=false;
window.addEventListener('hashchange',function(){seen=true;route()});
if(rm)document.getElementById('stage').classList.add('skip');
route();
/* theme */
var root=document.documentElement,tb=document.getElementById('theme');
try{var t=localStorage.getItem('dl-theme');if(t)root.dataset.theme=t}catch(e){}
function sync(){tb.textContent=root.dataset.theme==='dark'?'Light':'Dark'}sync();
tb.onclick=function(){root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('dl-theme',root.dataset.theme)}catch(e){}sync()};
/* gallery */
var g=document.getElementById('gal'),cols=['#f0a35e','#8f7bd6','#d9826a','#6fa8a0','#c4a0e8','#e0c07a'],dlg=document.getElementById('dlg');
function show(t,p,src,alt){document.getElementById('dt').textContent=t;document.getElementById('dp').textContent=p||'';var im=document.getElementById('di');im.hidden=!src;if(src){im.src=src;im.alt=alt||''}dlg.showModal()}
var works=[
 {src:'image/washida-toji.png',title:'Custom Discord Banner',text:'Toji Fushiguro from Anime: Jujutsu Kaisen',alt:'Custom Toji Washida Discord Banner'},
 {src:'image/yadab-kurumi.png',title:'Custom Discord Banner',text:'Kurumi Tokisaki from Anime: Date A Live',alt:'Custom Personal Kurumi Discord Banner'},
 {src:'image/slazox-envy-subaru.png',title:'Custom Discord Banner',text:'Envy Route Subaru Natsuki from Anime: Re:Zero',alt:'Custom Subaru(Envy) Discord Banner'},
 {src:'image/yadab-toji.png',title:'Custom Discord Banner',text:'Toji Fushiguro from Anime: Jujutsu Kaisen',alt:'Custom Personal Toji Discord Banner'},
 {src:'image/ash-umi.png',title:'Custom Discord Banner',text:'Umi Asanagi from Anime: I Made Friends with the Second Prettiest Girl in My Class',alt:'Custom Ash Discord Banner'},
 {src:'image/godifire-sae.png',title:'Custom Discord Banner',text:'Sae Itoshi from Anime: Blue Lock',alt:'Custom Sae GodIFire Discord Banner'}
];
works.forEach(function(w){var b=document.createElement('button');b.style.background='url("'+w.src+'") center/cover';b.setAttribute('aria-label','Open '+w.title);b.onclick=function(){show(w.title,w.text,w.src,w.alt)};g.appendChild(b)});/* placeholder links */
document.querySelectorAll('[data-ph]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();show('Link coming soon','')})});
/* music: soft generated pad, no audio files needed */
var songs=[
 {src:'Music/bensound-hearty.mp3',title:'Bensound Hearty'},
 {src:'Music/Echo Sax End Original by Caleb Arredondo.mp3',title:'Echo Sax End'},
 {src:'Music/Feel-Good(chosic.com).mp3',title:'Feel Good'}
];
var audio=new Audio(),cur=-1,on=false,pb=document.getElementById('pb'),pl=document.getElementById('player'),nm=document.getElementById('song');
audio.volume=.5;
function pick(){var n;do{n=Math.floor(Math.random()*songs.length)}while(n===cur&&songs.length>1);cur=n;audio.src=songs[n].src;nm.textContent=songs[n].title}
function playNext(){pick();audio.play().catch(function(){})}
audio.addEventListener('ended',playNext);
pb.onclick = function () {
  on = !on;                       // flip between playing and paused

  if (on) {
    if (cur < 0) pick();          // first press ever: choose a random song
    audio.play().catch(function () {});
  } else {
    audio.pause();
  }

  // update the button and the player's look
  pb.textContent = on ? '❚❚' : '▶';
  pb.setAttribute('aria-pressed', on);
  pb.setAttribute('aria-label', on ? 'Pause music' : 'Play music');
  pl.classList.toggle('playing', on && !rm);
};document.getElementById('nx').onclick=function(){if(!on)pb.onclick();else playNext()};
})();
