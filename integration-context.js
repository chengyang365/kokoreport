/* Local data-contract adapter for LG e-Koku. No network, no persistent storage. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.LGEKokuContext=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
 const keys=['format','activity_id','year','unit_id','unit_name','category','date','title','counts','total','context_digest'];
 const cats={'Badan Beruniform':'Pasukan Badan Beruniform','Kelab dan Persatuan':'Kelab dan Persatuan','Sukan dan Permainan':'Sukan dan Permainan'};
 const states=['BELUM','HADIR','TIDAK_HADIR','BERSEBAB'];
 function exact(o,k){return !!o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===k.length&&k.every(x=>Object.prototype.hasOwnProperty.call(o,x));}
 function text(v,max){return typeof v==='string'&&!!v.trim()&&v.length<=max&&!/[\u0000-\u001f\ufffd]/.test(v);}
 function parse(raw){
  if(typeof raw!=='string'||raw.length>16384)throw Error('Fail JSON tidak sah / JSON 无效');
  let d;try{d=JSON.parse(raw);}catch(e){throw Error('JSON tidak sah / JSON 无效');}
  if(!exact(d,keys)||d.format!=='lg-ekoku-kokoreport/v1'||typeof d.activity_id!=='string'||!/^M-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(d.activity_id)||typeof d.year!=='string'||!/^20\d{2}$/.test(d.year)||!text(d.unit_id,60)||!text(d.unit_name,120)||!text(d.title,180)||!Object.prototype.hasOwnProperty.call(cats,d.category)||typeof d.date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(d.date)||d.date.slice(0,4)!==d.year||!Number.isInteger(d.total)||d.total<1||d.total>2000||typeof d.context_digest!=='string'||!/^[0-9a-f]{64}$/.test(d.context_digest)||!exact(d.counts,states)||states.some(k=>!Number.isInteger(d.counts[k])||d.counts[k]<0)||d.counts.BELUM!==0||states.reduce((a,k)=>a+d.counts[k],0)!==d.total)throw Error('Snapshot LG e-Koku tidak sah / 活动快照无效');
  const date=new Date(d.date+'T00:00:00Z');if(!Number.isFinite(date.getTime())||date.toISOString().slice(0,10)!==d.date)throw Error('Tarikh tidak sah / 日期无效');
  return d;
 }
 function fields(d){return {groupType:cats[d.category],groupName:d.unit_name,date:d.date,attendance:String(d.counts.HADIR),totalStudents:String(d.total),activityTitle:d.title};}
 return {parse,fields};
});
