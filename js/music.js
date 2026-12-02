import {CONFIG} from './config.js';

let backgroundAudio=null;

function updateBackgroundButton(button,isPlaying){
 button.setAttribute('aria-pressed',String(isPlaying));
 button.setAttribute('aria-label',isPlaying?'Pausar Duele de Jay Wheeler':'Reproducir Duele de Jay Wheeler');
 button.firstChild.textContent=isPlaying?'Ⅱ ':'♫ ';
}

export function bindBackgroundMusic(button){
 backgroundAudio=new Audio(CONFIG.backgroundTrack.audio);
 backgroundAudio.preload='none';
 backgroundAudio.addEventListener('play',()=>updateBackgroundButton(button,true));
 backgroundAudio.addEventListener('pause',()=>updateBackgroundButton(button,false));
 backgroundAudio.addEventListener('ended',()=>updateBackgroundButton(button,false));
 button.setAttribute('aria-pressed','false');
 button.addEventListener('click',()=>{
  if(!backgroundAudio.paused){
   backgroundAudio.pause();
   return;
  }
  button.removeAttribute('title');
  backgroundAudio.play().catch(error=>{
   button.setAttribute('aria-pressed','false');
   button.setAttribute('aria-label','No se pudo reproducir Duele. Pulsa para reintentar.');
   button.title='No se pudo reproducir la canción. Pulsa para reintentar.';
   console.error('No se pudo iniciar la reproducción de Duele.',error);
  });
 });
}

export function pauseBackgroundMusic(){
 backgroundAudio?.pause();
}

export function getTrack(index){
 return CONFIG.playlist[index]||CONFIG.playlist[0];
}
