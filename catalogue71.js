// Open Food Facts UK. Search away from the UI thread, only while logging.
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f'’]/g,"").replace(/[^a-z0-9%]+/g," ").trim().replace(/\byoghurt/g,"yogurt").replace(/\birn bru\b/g,"irnbru").replace(/\bmarks (and )?spencer\b/g,"m s").replace(/\bsemi skimmed/g,"semiskimmed");
async function file(path,packed){
 const r=await fetch(path);
 if(!r.ok)throw Error(path);
 return packed?new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).json():Object.entries(await r.json())
}
const ready=Promise.allSettled([file("uk-foods.json",false),...[0,1,2,3].map(i=>file("catalogue71-"+i+".bin",true))]).then(parts=>{
 const rows=parts.flatMap(p=>p.value||[]);
 for(const x of rows){
  const [name,brand]=x[1];
  x.push(norm(name+' '+brand),x[1][9]?(/\b(beer|lager|ipa|cider|stout|pilsner|shandy|guinness|pale ale)\b/i.test(name)&&!/ginger beer|root beer/i.test(name)?"beer":"drink"):"food")
 }
 return rows
});
self.onmessage=async({data:{id,q,kind,limit,code}})=>{
 try{
  const rows=await ready;
  if(code){postMessage({id,row:rows.find(r=>r[0]===code)?.[1]});return}
  const key=norm(q),words=key.split(' '),hits=[],seen=new Set();
  if(key.length>=2)for(const [k,v,t,g] of rows){
   if(kind!=="all"&&kind!==g)continue;
   if(!t.includes(words[0])||!words.every(w=>t.includes(w)))continue;
   const label=t+"|"+v[2];if(seen.has(label))continue;seen.add(label);
   const rank=t===key?0:t.startsWith(key+" ")?1:t.includes(key)?2:words.every(w=>t.startsWith(w)||t.includes(" "+w))?3:4;
   hits.push([rank,t.length,k,v])
  }
  hits.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
  postMessage({id,count:rows.length,total:hits.length,hits:hits.slice(0,limit).map(x=>x.slice(2))})
 }catch{postMessage({id})}
};
