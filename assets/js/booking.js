(() => {
  const page = document.body.dataset.page;
  const $ = (s,scope=document)=>scope.querySelector(s);
  const $$ = (s,scope=document)=>[...scope.querySelectorAll(s)];
  const U = () => window.MISE_UTILS;
  const D = window.MISE_DATA;
  if(page==='booking'){
    const form=$('#booking-form');
    const cls=$('#booking-class'), date=$('#booking-date'), guests=$('#booking-guests'), session=$('#booking-session');
    if(cls){
      const getClass=()=>D.classes.find(c=>c.id===Number(cls.value))||D.classes[0];
      const money=n=>'₹'+Number(n).toLocaleString('en-IN');
      const refresh=()=>{const c=getClass();if(date && ![...date.options].some(o=>o.value===date.value)){date.value=c.date;}[...guests.options].forEach(o=>{const unavailable=Number(o.value)>c.seats;o.disabled=unavailable;o.hidden=unavailable;});if(Number(guests.value)>c.seats)guests.value=String(Math.max(1,c.seats));const g=Number(guests.value||1);$('#summary-class').textContent=c.title;$('#summary-date').textContent=new Date(date.value+'T12:00:00').toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'});$('#summary-guests').textContent=g;$('#summary-price').textContent=money(c.price);$('#summary-total').textContent=money(c.price*g);$('#booking-seats').textContent=`${Math.max(0,c.seats)} seats available`;};
      cls.addEventListener('change',()=>{date.value=getClass().date;refresh();});[date,guests,session].forEach(el=>el.addEventListener('change',refresh));
      const queryClass=new URLSearchParams(window.location.search).get('class');const chosen=queryClass||localStorage.getItem('mise-selected-class');if(chosen&&[...cls.options].some(o=>o.value===chosen)){cls.value=chosen;date.value=getClass().date;}refresh();
      function showStep(step){$$('[data-booking-step]').forEach(s=>s.classList.toggle('hidden',Number(s.dataset.bookingStep)!==step));$$('[data-step-label]').forEach(s=>s.classList.toggle('active',Number(s.dataset.stepLabel)<=step));}
      function validateStep(step){const panel=$(`[data-booking-step="${step}"]`);const fields=$$('input[required],select[required],textarea[required]',panel);for(const f of fields){if(!f.reportValidity())return false;}return true;}
      $$('[data-next-step]').forEach(b=>b.addEventListener('click',()=>{const current=Number(b.closest('[data-booking-step]').dataset.bookingStep);if(!validateStep(current))return;const next=Number(b.dataset.nextStep);if(next===3){const c=getClass();const total=c.price*Number(guests.value);$('#booking-review').innerHTML=`<div class="summary-line"><span>Class</span><strong>${c.title}</strong></div><div class="summary-line"><span>Date & session</span><strong>${new Date(date.value+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})} · ${session.value}</strong></div><div class="summary-line"><span>Participants</span><strong>${guests.value}</strong></div><div class="summary-line"><span>Lead guest</span><strong>${$('#guest-name').value}</strong></div><div class="summary-line"><span>Dietary note</span><strong>${$('#guest-diet').value}</strong></div><div class="summary-line total"><span>Estimated total</span><strong>${money(total)}</strong></div>`;}
        if(next===4){const c=getClass();const reference='MS-'+Math.floor(1000+Math.random()*8999);$('#booking-confirm-details').innerHTML=`<div class="summary-line"><span>Reference</span><strong>${reference}</strong></div><div class="summary-line"><span>Class</span><strong>${c.title}</strong></div><div class="summary-line"><span>Guest</span><strong>${$('#guest-name').value}</strong></div><div class="summary-line"><span>Participants</span><strong>${guests.value}</strong></div><div class="summary-line"><span>Payment</span><strong>Not processed</strong></div>`;localStorage.setItem('mise-last-booking',JSON.stringify({reference,className:c.title,date:date.value,guests:guests.value,name:$('#guest-name').value,total:c.price*Number(guests.value)}));}
        showStep(next);
      }));
      $$('[data-prev-step]').forEach(b=>b.addEventListener('click',()=>showStep(Number(b.dataset.prevStep))));
      form.addEventListener('submit',e=>e.preventDefault());
    }
  }
  if(page==='availability'){
    const grid=$('#calendar-grid'),title=$('#calendar-month'),selectedLabel=$('#selected-date-label'),sessions=$('#calendar-sessions');
    let month=new Date(2026,11,1),selected=null;
    const days=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    function draw(){const year=month.getFullYear(),m=month.getMonth();title.textContent=month.toLocaleDateString('en-GB',{month:'long',year:'numeric'});grid.innerHTML=days.map(d=>`<div class="calendar-day-name">${d}</div>`).join('');const first=new Date(year,m,1).getDay(),count=new Date(year,m+1,0).getDate();for(let i=0;i<first;i++)grid.insertAdjacentHTML('beforeend','<div></div>');for(let d=1;d<=count;d++){const key=`${year}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;const list=D.classes.filter(c=>c.date===key);const b=document.createElement('button');b.type='button';b.className='calendar-day'+(list.length?' available':' disabled')+(selected===key?' selected':'');b.textContent=d;b.disabled=!list.length;b.setAttribute('aria-label',`${d} ${month.toLocaleDateString('en-GB',{month:'long'})}${list.length?' available':' unavailable'}`);b.addEventListener('click',()=>{selected=key;draw();showSessions(key);});grid.appendChild(b);}}
    function showSessions(key){const list=D.classes.filter(c=>c.date===key);selectedLabel.textContent=new Date(key+'T12:00:00').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});sessions.innerHTML=list.length?list.map(c=>`<a class="session-option" href="${(document.body.dataset.root||'')}pages/booking.html?class=${c.id}"><span><strong>${c.title}</strong><small>${c.time} · ${c.duration} minutes · ${c.chef}</small></span><strong>₹${c.price.toLocaleString('en-IN')}</strong></a>`).join(''):'<p>No sessions on this date.</p>';}
    $('#calendar-prev').addEventListener('click',()=>{month=new Date(month.getFullYear(),month.getMonth()-1,1);draw();});$('#calendar-next').addEventListener('click',()=>{month=new Date(month.getFullYear(),month.getMonth()+1,1);draw();});draw();
  }
})();
