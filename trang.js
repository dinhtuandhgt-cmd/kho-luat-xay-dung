function boDau(s){return (s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase()}
function esc(s){return (s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
var LOP={'Còn hiệu lực':'con','Hết hiệu lực một phần':'motphan','Hết hiệu lực toàn bộ':'het','Chưa có hiệu lực':'chua','Chưa kiểm chứng':'kiemchung'};
function the(tt){return '<span class="tt tt-'+(LOP[tt]||'khac')+'">'+esc(tt||'Chưa rõ')+'</span>'}
function locToc(v){v=boDau(v);document.querySelectorAll('.trai li').forEach(li=>{if(li.querySelector('ul')&&!li.closest('.toc'))return;li.style.display=!v||boDau(li.textContent).includes(v)?'':'none'});
 document.querySelectorAll('.ds-nhom details').forEach(d=>{if(v)d.open=[...d.querySelectorAll('li')].some(l=>l.style.display!=='none')})}
// đánh dấu mục đang đọc trong mục lục
(function(){var hs=document.querySelectorAll('.van-ban h2,.van-ban h3');if(!hs.length||!('IntersectionObserver' in window))return;
 var io=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting){document.querySelectorAll('.toc a.dang').forEach(a=>a.classList.remove('dang'));
 var a=document.querySelector('.toc a[href="#'+en.target.id+'"]');if(a){a.classList.add('dang');var t=document.querySelector('.trai');var r=a.getBoundingClientRect(),q=t.getBoundingClientRect();if(r.top<q.top||r.bottom>q.bottom)a.scrollIntoView({block:'center'})}}})},{rootMargin:'-60px 0px -70% 0px'});
 hs.forEach(h=>io.observe(h))})();
function danhMuc(){fetch('chi_muc.json').then(r=>r.json()).then(ds=>{
 var q=document.getElementById('q'),L=document.getElementById('loai'),N=document.getElementById('nhom'),T=document.getElementById('tt');
 function opt(sel,vals){[...new Set(vals)].filter(Boolean).sort().forEach(v=>{var o=document.createElement('option');o.value=o.textContent=v;sel.appendChild(o)})}
 opt(L,ds.map(d=>d.l));opt(N,ds.map(d=>d.n));opt(T,ds.map(d=>d.tt));
 var p=new URLSearchParams(location.search);if(p.get('q'))q.value=p.get('q');
 function ve(){var v=boDau(q.value).trim().split(/\s+/).filter(Boolean);var kq=ds.filter(d=>(!L.value||d.l==L.value)&&(!N.value||d.n==N.value)&&(!T.value||d.tt==T.value)&&v.every(w=>boDau(d.s+' '+d.t+' '+d.m).includes(w)));
  document.getElementById('dem').textContent=kq.length+' văn bản';
  document.getElementById('ds').innerHTML=kq.map(d=>'<tr><td><a href="vb/'+d.m+'.html">'+esc(d.s)+'</a></td><td><a href="vb/'+d.m+'.html">'+esc(d.t)+'</a>'+(d.c?'':' <span class="nho">(chưa có nguyên văn)</span>')+'</td><td>'+esc(d.l)+'</td><td>'+esc(d.bh)+'</td><td>'+esc(d.hl)+'</td><td>'+the(d.tt)+'</td></tr>').join('')}
 [q,L,N,T].forEach(x=>x.addEventListener('input',ve));ve()})}
function timKiem(){var q=document.getElementById('q2'),nd=document.getElementById('nd'),ds=null,ND=null,dangTai=false;
 var p=new URLSearchParams(location.search);if(p.get('q'))q.value=p.get('q');
 fetch('chi_muc.json').then(r=>r.json()).then(x=>{ds=x;chay()});
 function taiND(){if(ND||dangTai)return;dangTai=true;document.getElementById('dem2').textContent='Đang tải nội dung để tìm...';fetch('noi_dung.json').then(r=>r.json()).then(x=>{ND={};for(var m in x)ND[m]=x[m].map(a=>[a[0],a[1],boDau(a[1])]);chay()})}
 function hl(s,ws){var t=esc(s);ws.forEach(w=>{if(w.length<2)return;var re=new RegExp('('+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','gi');t=t.replace(re,'<mark>$1</mark>')});return t}
 function doan(txt,b,w){var i=b.indexOf(w);if(i<0)return '';var a=Math.max(0,i-90);return (a?'…':'')+txt.substr(a,240)+'…'}
 function chay(){if(!ds)return;var raw=q.value.trim();var ws=boDau(raw).split(/\s+/).filter(Boolean);if(raw.length<2){document.getElementById('kq').innerHTML='';return}
  if(nd.checked&&!ND){taiND()}
  var out=[],tong=0,cum=boDau(raw);
  ds.forEach(d=>{var head=boDau(d.s+' '+d.t+' '+d.m),khopVB=ws.every(w=>head.includes(w));var dieu=[];
   d.d.forEach(a=>{var bt=boDau(a[1]);if(ws.every(w=>bt.includes(w)||head.includes(w))&&ws.some(w=>bt.includes(w)))dieu.push([a[0],a[1],'' ])});
   if(nd.checked&&ND&&ND[d.m]){ND[d.m].forEach(a=>{if(dieu.some(x=>x[0]==a[0]))return;var ok=ws.every(w=>a[2].includes(w));if(ok){var t=(d.d.find(x=>x[0]==a[0])||[0,''])[1];dieu.push([a[0],t,doan(a[1],a[2],a[2].includes(cum)?cum:ws[0])])}})}
   if(khopVB||dieu.length){tong+=dieu.length;dieu.sort((x,y)=>(y[1]&&boDau(y[1]).includes(cum)?1:0)-(x[1]&&boDau(x[1]).includes(cum)?1:0));
    out.push({d:d,dieu:dieu,diem:(khopVB?1000:0)+Math.min(dieu.length,60)+({"Còn hiệu lực":200,"Chưa có hiệu lực":120,"Hết hiệu lực một phần":100,"Chưa kiểm chứng":20}[d.tt]||0)})}});
  out.sort((a,b)=>b.diem-a.diem);
  document.getElementById('dem2').textContent=out.length+' văn bản, '+tong+' điều khớp'+(nd.checked&&!ND?' (đang tải nội dung...)':'');
  document.getElementById('kq').innerHTML=out.slice(0,80).map(o=>'<div class="kq"><h3><a href="vb/'+o.d.m+'.html">'+esc(o.d.s)+'</a> '+hl(o.d.t,ws)+' '+the(o.d.tt)+'</h3><ul>'+o.dieu.slice(0,15).map(a=>'<li><a href="vb/'+o.d.m+'.html#'+a[0]+'">'+hl(a[1]||a[0],ws)+'</a>'+(a[2]?'<div class="doan">'+hl(a[2],ws)+'</div>':'')+'</li>').join('')+(o.dieu.length>15?'<li class="nho">… và '+(o.dieu.length-15)+' điều khác</li>':'')+'</ul></div>').join('')}
 var t;q.addEventListener('input',()=>{clearTimeout(t);t=setTimeout(chay,250)});nd.addEventListener('change',chay)}
