async function toDataURL(src){
  try{ if(src.startsWith('data:'))return src; const b=await (await fetch(src)).blob();
    return await new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)}); }catch(e){return ''}
}
function buildCV(c,photo){
  const p=c.profile||{},H=t=>'<div class="h">'+t+'</div>';
  const row=(l,v)=>v?'<tr><td class="l">'+l+'</td><td>'+esc(v)+'</td></tr>':'';
  const edu=(c.education||[]).map(e=>'<div class="it"><div class="r"><b>'+esc(e.degree)+'</b><b>'+esc(e.period)+'</b></div><div>'+esc(e.institution)+'</div><div>Obtained '+esc(e.result)+'</div></div>').join('');
  const sk=lines(c.skills).map(s=>'<li>'+esc(s)+'</li>').join('');
  const wk=(c.work||[]).map(w=>'<div class="it"><div class="r"><b>'+esc(w.title)+'</b><b>'+esc(w.period)+'</b></div><i>'+esc(w.org)+'</i><ul>'+lines(w.points).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>').join('');
  const ce=(c.certs||[]).map(x=>'<div class="it"><b>'+esc(x.field)+'</b><div>'+esc(x.provider)+'</div><div>'+esc(x.title)+'</div>'+(x.instructor?'<div>Instructor : '+esc(x.instructor)+'</div>':'')+'<div>'+esc(x.institution)+'</div></div>').join('');
  const ac=lines(c.activities).map(x=>'<li>'+esc(x)+'</li>').join('');
  const rf=(c.references||[]).map(r=>'<div class="it"><b>'+esc(r.name)+'</b><div>'+esc(r.role)+'</div><div>'+esc(r.org)+'</div>'+(r.email?'<div>Email: '+esc(r.email)+'</div>':'')+(r.phone?'<div>Contact: '+esc(r.phone)+'</div>':'')+'</div>').join('');
  return '<style>.cv{width:794px;padding:44px 52px;font:13.5px/1.5 Helvetica,Arial,sans-serif;color:#222;background:#fff}.cv .top{display:flex;gap:30px;align-items:flex-start}.cv img{width:132px;height:142px;object-fit:cover;object-position:top}.cv h1{margin:6px 0 8px;font-size:30px;color:#0b3a6e}.cv td{padding:1px 0;vertical-align:top}.cv td.l{font-weight:700;width:90px}.cv .h{margin:20px 0 8px;padding-bottom:4px;border-bottom:1px solid #0b3a6e;color:#0b3a6e;font-weight:700;font-size:15px;text-transform:uppercase}.cv .it{margin-bottom:12px;page-break-inside:avoid}.cv .r{display:flex;justify-content:space-between}.cv ul{margin:2px 0;padding-left:20px}.cv p{margin:0;text-align:justify}</style><div class="cv"><div class="top">'+(photo?'<img src="'+photo+'">':'')+'<div><h1>'+esc(p.name).toUpperCase()+'</h1><table>'+row('Address:',p.address)+row('Phone:',p.phone)+row('Email:',p.email)+row('Website:',p.website)+'</table></div></div>'
  +(p.aspiration?H('Career Aspiration')+'<p>'+esc(p.aspiration)+'</p>':'')+(edu?H('Education')+edu:'')+(sk?H('Skillset')+'<ul>'+sk+'</ul>':'')+(wk?H('Work Experience')+wk:'')+(ce?H('Certification')+ce:'')+(ac?H('Extracurricular Activities')+'<ul>'+ac+'</ul>':'')+(rf?H('Reference')+rf:'')+'</div>';
}
async function downloadCV(c){
  const photo=await toDataURL((c.profile||{}).photo||'/setu.jpg');
  const box=document.createElement('div');box.style.cssText='position:fixed;left:-10000px;top:0';box.innerHTML=buildCV(c,photo);document.body.appendChild(box);
  await new Promise(r=>setTimeout(r,200));
  try{await html2pdf().set({margin:[8,0,8,0],filename:((c.profile||{}).name||'Resume').replace(/\s+/g,'_')+'_CV.pdf',image:{type:'jpeg',quality:.96},html2canvas:{scale:2,useCORS:true},jsPDF:{unit:'mm',format:'a4'},pagebreak:{mode:['css','legacy'],avoid:'.it'}}).from(box.firstElementChild.nextElementSibling).save()}
  finally{box.remove()}
}
