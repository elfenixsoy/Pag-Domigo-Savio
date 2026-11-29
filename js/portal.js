'use strict';
const porId = id => document.getElementById(id);
const iconos = {
 libro:'<path d="M12 5c-3-2-6-2-10-1v14c4-1 7-1 10 2 3-3 6-3 10-2V4c-4-1-7-1-10 1Zm0 0v15"/>',
 regla:'<path d="m3 19 15-15 4 4L7 23zM8 15l2 2m2-6 2 2m2-6 2 2"/>',
 texto:'<path d="M4 3h11l4 4v14H4zM14 3v5h5M7 11h8m-8 4h6"/>',
 hoja:'<path d="M5 19C1 10 8 4 21 3c-1 12-5 18-14 15M3 22 15 10"/>'};
function icono(clave){return '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24">'+iconos[clave]+'</svg>';}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icono(el.dataset.icon));
const modal=porId('ventana'), interior=porId('interior');
const etiquetaProgreso='domingo-savio.actividades.v1';
let terminadas=new Set();
try {
 const datos=JSON.parse(localStorage.getItem(etiquetaProgreso)||'[]');
 if(Array.isArray(datos))terminadas=new Set(datos.filter(id=>actividades.some(a=>a.id===id)));
} catch { /* El aula se puede usar sin almacenamiento local. */ }
function actualizarAvance(){
 porId('avance').textContent=terminadas.size+' de '+actividades.length+' actividades completadas';
 document.querySelectorAll('[data-actividad]').forEach(b=>b.textContent=terminadas.has(b.dataset.actividad)?'Volver a practicar':'Abrir actividad');
}
porId('actividades').innerHTML=actividades.map(a=>'<div class="col-12 col-md-4"><article class="tarjeta" style="--tono:'+a.tono+';--pastel:'+a.pastel+'"><span class="simbolo">'+icono(a.icono)+'</span><span class="tipo">'+a.area+'</span><h3>'+a.titulo+'</h3><p>'+a.resumen+'</p><button type="button" data-actividad="'+a.id+'" aria-label="Abrir actividad de '+a.area+'">Abrir actividad</button></article></div>').join('');
actualizarAvance();
function abrir(titulo,html){
 porId('tituloVentana').textContent=titulo;interior.innerHTML=html;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
}
function abrirActividad(id){
 const a=actividades.find(x=>x.id===id);
 const preguntas=a.preguntas.map((q,i)=>'<fieldset class="pregunta"><legend>'+(i+1)+'. '+q.texto+'</legend>'+q.opciones.map((v,j)=>'<label class="opcion"><input name="r'+i+'" type="radio" value="'+j+'" required> '+v+'</label>').join('')+'</fieldset>').join('');
 abrir(a.titulo,'<strong>'+a.area+'</strong><p class="lectura">'+a.lectura+'</p><form id="responder">'+preguntas+'<button class="principal" type="submit">Comprobar respuestas</button></form><div id="revision" aria-live="polite"></div>');
 porId('responder').onsubmit=e=>{
  e.preventDefault();
  const data=new FormData(e.target);
  const resultado=a.preguntas.map((q,i)=>({acierto:Number(data.get('r'+i))===q.correcta,exp:q.explicacion}));
  const n=resultado.filter(x=>x.acierto).length;
  terminadas.add(id);
  try{localStorage.setItem(etiquetaProgreso,JSON.stringify([...terminadas]));}catch{}
  actualizarAvance();
  const revision=porId('revision');revision.className='resultado';revision.tabIndex=-1;
  revision.innerHTML='<strong>Obtuviste '+n+' de '+resultado.length+' aciertos.</strong>'+resultado.map((r,i)=>'<p><b>'+(i+1)+'. '+(r.acierto?'Correcta.':'Revisa tu respuesta.')+'</b> '+r.exp+'</p>').join('')+'<button type="button" class="secundario" id="repetir">Intentar de nuevo</button>';
  e.target.querySelectorAll('input,button').forEach(el=>el.disabled=true);
  revision.focus();porId('repetir').onclick=()=>abrirActividad(id);
 };
}
porId('actividades').addEventListener('click',e=>{const b=e.target.closest('button[data-actividad]');if(b)abrirActividad(b.dataset.actividad);});
let portada=0, filtro='Todas', indiceVisor=null;
function cambiarPortada(paso){
 portada=(portada+paso+fotos.length)%fotos.length;
 const f=fotos[portada],img=porId('fotoPrincipal');img.src='assets/'+f.id+'.webp';img.alt=f.alt;
 porId('titFoto').textContent=f.titulo;
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)img.animate([{opacity:.45},{opacity:1}],{duration:340});
}
porId('anterior').onclick=()=>cambiarPortada(-1);
porId('siguiente').onclick=()=>cambiarPortada(1);
const categorias=['Todas',...new Set(fotos.map(f=>f.categoria))];
porId('filtros').innerHTML=categorias.map(c=>'<button type="button" aria-pressed="false">'+c+'</button>').join('');
function mostrarGaleria(){
 document.querySelectorAll('#filtros button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===filtro)));
 porId('fotos').innerHTML=fotos.filter(f=>filtro==='Todas'||f.categoria===filtro).map(f=>'<button class="foto animar" data-foto="'+f.id+'" aria-label="Ampliar: '+f.titulo+'"><img loading="lazy" src="assets/'+f.id+'.webp" alt="'+f.alt+'"><strong>'+f.titulo+'</strong></button>').join('');
}
porId('filtros').onclick=e=>{if(e.target.tagName==='BUTTON'){filtro=e.target.textContent;mostrarGaleria();}};
mostrarGaleria();
function ampliar(indice){
 indiceVisor=(indice+fotos.length)%fotos.length;
 const f=fotos[indiceVisor];abrir(f.titulo,'<div class="visor"><img src="assets/'+f.id+'-completa.webp" alt="'+f.alt+'"><p>'+f.pie+'</p><div class="controles"><button aria-label="Imagen anterior" id="prevFoto">‹</button><span>'+ (indiceVisor+1)+' de '+fotos.length+'</span><button aria-label="Imagen siguiente" id="nextFoto">›</button></div></div>');
 porId('prevFoto').onclick=()=>{ampliar(indiceVisor-1);porId('prevFoto').focus();};
 porId('nextFoto').onclick=()=>{ampliar(indiceVisor+1);porId('nextFoto').focus();};
}
porId('fotos').onclick=e=>{const boton=e.target.closest('[data-foto]');if(boton)ampliar(fotos.findIndex(f=>f.id===boton.dataset.foto));};
modal.addEventListener('close',()=>{indiceVisor=null;});
modal.addEventListener('keydown',e=>{if(indiceVisor!==null&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();ampliar(indiceVisor+(e.key==='ArrowRight'?1:-1));porId('cerrar').focus();}});
porId('cerrar').onclick=()=>modal.close();
porId('navegacion').onclick=e=>{if(e.target.closest('a')&&matchMedia('(max-width:760px)').matches)bootstrap.Collapse.getOrCreateInstance(porId('navegacion'),{toggle:false}).hide();};
if('IntersectionObserver' in window){
 const obs=new IntersectionObserver(entries=>entries.forEach(item=>{if(item.isIntersecting){item.target.classList.add('animar');obs.unobserve(item.target);}}),{threshold:.08});
 document.querySelectorAll('.tarjeta,.datos,.portada-texto').forEach(el=>obs.observe(el));
}
