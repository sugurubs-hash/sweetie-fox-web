
// Inyección del widget (el repo real no lo trae inline en cada página)
if(!document.getElementById('fox-chibi')){
 var w=document.createElement('div'); w.innerHTML=
  '<div id="fox-chibi"><button type="button" id="fox-chibi-btn" aria-label="Hablar con el zorrito chibi"><span class="fox-chibi-ear l"></span><span class="fox-chibi-ear r"></span><span class="fox-chibi-face">🦊</span><span class="fox-chibi-tail"></span></button>'+
  '<section id="fox-chat-panel" aria-label="Chat con el zorrito Fox"><div class="fox-chat-head"><div>Foxito 🦊<small>Te ayudo con esta web</small></div><button id="fox-chat-close" type="button" aria-label="Cerrar chat">×</button></div>'+
  '<div id="fox-chat-log" aria-live="polite"><div class="fox-msg bot">¡Hola! Soy Foxito. Tocá una pregunta o escribime: “¿qué es Capacidades?”, “¿cómo me vinculo?” o “¿qué comandos hay?”.</div></div>'+
  '<div class="fox-tips"><button type="button" data-q="¿Qué es Sweetie Fox?">¿Qué es Sweetie Fox?</button><button type="button" data-q="¿Cómo me vinculo?">¿Cómo me vinculo?</button><button type="button" data-q="¿Qué comandos hay?">¿Qué comandos hay?</button><button type="button" data-q="¿Qué es el ranking?">Ranking</button><button type="button" data-q="¿Qué hay en Cartas?">Cartas</button><button type="button" data-q="¿Qué es Actividad?">Actividad</button></div>'+
  '<form id="fox-chat-form"><label class="sr-only" for="fox-chat-input">Escribe tu pregunta</label><input id="fox-chat-input" autocomplete="off" maxlength="180" placeholder="Preguntame lo que sea…"><button type="submit">Enviar</button></form>'+
  '<div class="fox-chat-note">Foxito usa IA cuando GEMINI_API_KEY está configurada en el servidor. No compartas contraseñas, claves ni códigos. No realiza acciones en el bot.</div>'+
  '</section></div>';
 document.body.appendChild(w.firstElementChild);
}


(function(){
 var btn=document.getElementById('fox-chibi-btn'),panel=document.getElementById('fox-chat-panel'),log=document.getElementById('fox-chat-log'),form=document.getElementById('fox-chat-form'),input=document.getElementById('fox-chat-input'),close=document.getElementById('fox-chat-close');
 function toggle(open){panel.classList.toggle('open',open);btn.setAttribute('aria-expanded',open?'true':'false');if(open)setTimeout(function(){input.focus({preventScroll:true})},30)}
 btn.addEventListener('click',function(){toggle(!panel.classList.contains('open'))});
 close.addEventListener('click',function(){toggle(false);btn.focus()});
 function add(text,who){var d=document.createElement('div');d.className='fox-msg '+who;d.textContent=text;log.appendChild(d);log.scrollTop=log.scrollHeight}
 var busy=false;
 async function ask(text){
  text=text.trim(); if(!text || busy)return; add(text,'user'); busy=true;
  try {
   var r=await fetch('/api/foxito/preguntar',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({pregunta:text})});
   var data=await r.json();
   if(!r.ok || typeof data.respuesta!=='string') throw new Error('unavailable');
   add(data.respuesta,'bot');
  } catch (_) { add('No puedo conectarme ahora. Probá de nuevo más tarde.', 'bot'); }
  finally {busy=false;}
 }
 form.addEventListener('submit',function(e){e.preventDefault();ask(input.value);input.value=''});
 document.querySelectorAll('[data-q]').forEach(function(b){b.addEventListener('click',function(){ask(b.getAttribute('data-q'))})});
})();
