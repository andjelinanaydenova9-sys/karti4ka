// --- ВЪВЕДИ ТУК YouTube ID ---
const YT_VIDEO_ID = "https://youtu.be/j2IVk3SG7l8?si=epPZ19XYcYsaFWnS"; // смени с ID на твоята песен
// -------------------------------
const card=document.getElementById('card');
const hearts=document.getElementById('hearts');
let player;

card.addEventListener('click',()=>{
  if(!card.classList.contains('open')){
    card.classList.add('open');
    burstHearts(30);
    startPlayer();
  }
});

function startPlayer(){
  if(typeof YT==='undefined'){
    const tag=document.createElement('script');
    tag.src="https://youtu.be/yz9Ye5WOjcI?si=OVlV4geDv5XTnSB-";
    document.head.appendChild(tag);
    window.onYouTubeIframeAPIReady=()=>playVideo();
  }else{playVideo();}
}
function playVideo(){
  if(!YT_VIDEO_ID||YT_VIDEO_ID==="PASTE_YOUTUBE_ID_HERE")return;
  player=new YT.Player('yt-holder',{
    videoId:YT_VIDEO_ID,
    playerVars:{autoplay:1,controls:0,modestbranding:1,rel:0,playsinline:1}
  });
}

function makeHeart(){
  const h=document.createElement('div');
  h.className='heart';
  h.style.left=Math.random()*100+'vw';
  h.style.animationDuration=4000+Math.random()*3000+'ms';
  hearts.appendChild(h);
  setTimeout(()=>h.remove(),7000);
}
function burstHearts(n){for(let i=0;i<n;i++)setTimeout(makeHeart,i*80);}
setInterval(makeHeart,900);
