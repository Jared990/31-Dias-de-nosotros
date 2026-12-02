import {toggleCoupon,saveState} from './storage.js';
import {birthdayMarkup,bindBirthday} from './birthday.js';
import {getTrack,pauseBackgroundMusic} from './music.js';

const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));

function renderQuiz(item,state,head){
 const saved=state.quizAnswers?.[item.day];
 const answers=Array.isArray(saved)?saved:item.questions.map(()=>null);
 const questions=item.questions.map((q,i)=>`<div class="quiz-question" role="group" aria-labelledby="quiz-question-${i}"><p id="quiz-question-${i}">${i+1}. ${esc(q.question)}</p>${q.options.map((o,j)=>{const selected=answers[i]===j;const result=selected?(j===q.answer?'correct':'wrong'):'';return `<button type="button" class="quiz-option ${result}" data-question="${i}" data-option="${j}" aria-pressed="${selected}">${esc(o)}</button>`}).join('')}</div>`).join('');
 const complete=answers.every(answer=>Number.isInteger(answer));
 return head+`<div class="quiz">${questions}<button type="button" class="primary-btn" id="save-quiz" ${complete?'':'disabled'}>${Array.isArray(saved)?'Respuestas guardadas ✓':'Guardar respuestas'}</button><p class="quiz-result" aria-live="polite">${Array.isArray(saved)?'Tus respuestas quedaron guardadas. Puedes volver a verlas cuando quieras.':'Elige una respuesta por pregunta para guardarlas.'}</p></div>`;
}

export function renderSurprise(item,state){
 const head=`<div class="surprise-head"><p class="eyebrow">${esc(item.eyebrow)}</p><h2>${esc(item.title)}</h2></div>`;
 if(item.type==='birthday')return birthdayMarkup(state);
 if(item.type==='photo')return head+`<figure class="polaroid"><img src="${item.image}" alt="${esc(item.title)}" onerror="this.style.display='none'"><figcaption class="caption">${esc(item.caption)}</figcaption></figure>`;
 if(item.type==='gallery')return head+`<p class="surprise-message">${esc(item.message)}</p><div class="gallery" id="modal-gallery"></div>`;
 if(item.type==='music'){const t=getTrack(item.track);return head+`<p class="surprise-message">${esc(item.message)}</p><article class="music-card"><div class="music-card-header"><img class="music-card-cover" src="${esc(t.cover)}" alt="Portada de ${esc(t.title)}" onerror="this.style.display='none'"><div class="music-card-meta"><p class="music-card-eyebrow">Una canción para nosotros</p><h3>${esc(t.title)}</h3><p class="music-card-artist">${esc(t.artist)}</p></div></div><audio class="music-card-audio" controls preload="metadata" src="${esc(t.audio)}"></audio><div class="music-card-dedication"><span>Dedicatoria</span><p>${esc(t.dedication)}</p></div></article>`}
 if(item.type==='video')return head+`<div class="video-placeholder"><p>${esc(item.message)}</p><video controls preload="metadata" src="${item.video}"></video></div>`;
 if(item.type==='coupon')return head+`<div class="coupon"><h3>${esc(item.coupon)}</h3>${item.details?`<p>${esc(item.details)}</p>`:''}<button class="redeem" data-coupon="${item.day}">${state.redeemedCoupons.includes(item.day)?'Cupón canjeado ✓':'Marcar como canjeado'}</button></div>`;
 if(item.type==='quiz')return renderQuiz(item,state,head);
 return head+`<div class="letter"><p class="surprise-message">${esc(item.message)}</p>${item.signature?`<p class="signature">${esc(item.signature)}</p>`:''}</div>`;
}

function bindQuiz(root,item,state){
 const saved=state.quizAnswers?.[item.day];
 const answers=Array.isArray(saved)?[...saved]:item.questions.map(()=>null);
 const saveButton=root.querySelector('#save-quiz');
 const result=root.querySelector('.quiz-result');
 root.querySelectorAll('.quiz-option').forEach(button=>button.addEventListener('click',()=>{
  const question=Number(button.dataset.question);
  const option=Number(button.dataset.option);
  answers[question]=option;
  root.querySelectorAll(`.quiz-option[data-question="${question}"]`).forEach(choice=>{
   const selected=Number(choice.dataset.option)===option;
   choice.classList.remove('correct','wrong');
   choice.setAttribute('aria-pressed',String(selected));
   if(selected)choice.classList.add(option===item.questions[question].answer?'correct':'wrong');
  });
  saveButton.disabled=!answers.every(answer=>Number.isInteger(answer));
  saveButton.textContent='Guardar respuestas';
  result.textContent=`Pregunta ${question+1}: ${option===item.questions[question].answer?'¡Respuesta correcta!':'Respuesta incorrecta.'} Guarda para conservar tus respuestas.`;
 }));
 saveButton.addEventListener('click',()=>{
  if(!answers.every(answer=>Number.isInteger(answer))){
   result.textContent='Responde las tres preguntas antes de guardar.';
   return;
  }
  state.quizAnswers={...state.quizAnswers,[item.day]:[...answers]};
  saveState(state);
  saveButton.textContent='Respuestas guardadas ✓';
  result.textContent='Tus respuestas quedaron guardadas. Puedes volver a verlas cuando quieras.';
 });
}

export function bindSurprise(root,item,state){
 if(item.type==='birthday')bindBirthday(root,state);
 if(item.type==='music')root.querySelector('.music-card-audio')?.addEventListener('play',pauseBackgroundMusic);
 root.querySelector('[data-coupon]')?.addEventListener('click',e=>{toggleCoupon(state,item.day);e.currentTarget.textContent='Cupón canjeado ✓'});
 if(item.type==='quiz')bindQuiz(root,item,state);
}
