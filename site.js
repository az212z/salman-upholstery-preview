const $=s=>document.querySelector(s), form=$('form'), modal=$('dialog'), send=$('#send'), base=send.href;
const groups=[...form.querySelectorAll('fieldset')];
function progress(){
 const n=groups.filter(g=>g.querySelector(':checked')).length;
 $('.meter i').style.width=n/groups.length*100+'%';
 $('#progress').textContent=n===groups.length?'اكتملت الاختيارات. تقدر تراجع الملخص الآن.':'الاختيارات المكتملة '+n+' من '+groups.length;
}
if(form.elements.when) form.elements.when.min=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Riyadh'}).format(new Date());
form.onchange=progress;form.onreset=()=>requestAnimationFrame(progress);window.addEventListener('pageshow',progress);progress();
document.querySelectorAll('[data-service]').forEach(a=>a.onclick=()=>{
 groups[0].querySelectorAll('input')[Number(a.dataset.service)].checked=true;progress();
});
form.onsubmit=e=>{
 e.preventDefault();
 const lines=['السلام عليكم، أرغب بالاستفسار من '+$('.identity bdi').textContent+' عن الآتي'];
 groups.forEach(g=>lines.push(g.querySelector('legend').textContent+' — '+g.querySelector(':checked').value));
 if(form.elements.when?.value)lines.push('التاريخ المفضّل — '+form.elements.when.value);
 if(form.elements.more.value.trim())lines.push('تفاصيل إضافية — '+form.elements.more.value.trim());
 lines.push('هل يمكن توضيح التكلفة والتوفر؟');
 const msg=lines.join('\n');$('pre').textContent=msg;$('#status').textContent='';
 if(base.startsWith('https://wa.me/'))send.href=base+'?text='+encodeURIComponent(msg);
 modal.showModal();
};
$('#close').onclick=$('#edit').onclick=()=>modal.close();
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('pre').textContent);$('#status').textContent='نُسخ الملخص'}catch{const r=document.createRange();r.selectNodeContents($('pre'));const s=getSelection();s.removeAllRanges();s.addRange(r);$('#status').textContent='حدّدنا النص لك. اختر نسخ من جهازك.'}};
