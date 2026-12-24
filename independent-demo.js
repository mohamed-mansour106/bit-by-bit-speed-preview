const routes={home:'independent-home.html',mine:'independent-student.html',list:'independent-courses.html'};
const dlg=document.querySelector('#demo-dialog'), title=dlg.querySelector('[data-title]'), body=dlg.querySelector('[data-body]');
const cards=[...document.querySelectorAll('#clist [data-text]')], filter={level:false,teacher:false};
function show(t,b){title.textContent=t;body.textContent=b;dlg.showModal();}
function go(name){location.assign(routes[name]);}
function filterCards(){const q=document.querySelector('#q')?.value?.trim().toLowerCase()||'';for(const card of cards)card.hidden=!card.dataset.text.includes(q);const msg=document.querySelector('[data-empty-demo]');if(msg)msg.hidden=cards.some(c=>!c.hidden);}
if(cards.length){const p=document.createElement('p');p.dataset.emptyDemo='';p.className='card mut';p.hidden=true;p.textContent='مفيش كورس بالاسم ده.';document.querySelector('#clist').after(p);}
document.addEventListener('input',e=>{if(e.target.id==='q')filterCards();});
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-close], [data-act], [data-demo-notice], [data-walkthrough]');if(!el)return;
 if(el.hasAttribute('data-close'))return dlg.close();
 const {act,v}=el.dataset;
 if(act==='nav'&&routes[v])return go(v);
 if(act==='openGrades')return go('list');
 if(act==='goback'||act==='section')return go('home');
 if(act==='lesson'||act==='course'){if(e.target.closest('[data-act=save]'))return;return show(act==='lesson'?'الدرس الجاي':'معاينة الكورس','اختيارك ظاهر هنا للتجربة. تشغيل الدرس والاشتراك بيتموا في التطبيق الأصلي، ومش متاحين في المعاينة.');}
 if(act==='fbox'){
  const text=v==='level'?'مبتدئ':'مدرس الاختبار';let p=el.parentElement.querySelector('[data-demo-filter]');if(p){p.remove();return;}p=document.createElement('div');p.dataset.demoFilter='';p.className='chips';p.textContent='الكورسات المعروضة: '+text;el.after(p);return;
 }
 e.preventDefault();show('معاينة فقط','الوظيفة دي مش مفعّلة في نسخة التجربة. جرّب التنقل بين الصفحات التلاتة من الأزرار فوق.');
});
requestAnimationFrame(()=>requestAnimationFrame(()=>performance.mark('bbb-preview-ready')));
