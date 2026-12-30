import {PRODUCTS} from '../public/catalog.mjs';
const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}});
export default {async fetch(request,env){
 const u=new URL(request.url);
 // No Stripe secret, supplier token, order creation or commercial switch is implemented in this branch.
 if(u.pathname==='/api/status' && request.method==='GET') return json({mode:'simulation',livePayments:false,supplierOrders:false,commercialEnabled:false});
 if(u.pathname==='/api/simulate' && request.method==='POST'){
  if(request.headers.get('content-type')?.split(';')[0]!=='application/json')return json({error:'invalid_content_type'},415);
  if(Number(request.headers.get('content-length')||0)>4096)return json({error:'too_large'},413);
  let body;try{const raw=await request.text();if(raw.length>4096)return json({error:'too_large'},413);body=JSON.parse(raw)}catch{return json({error:'invalid_json'},400)}
  const ids=body?.ids;if(!Array.isArray(ids)||ids.length===0||ids.length>15||Object.keys(body).some(k=>k!=='ids')||new Set(ids).size!==ids.length||ids.some(id=>!PRODUCTS.some(p=>p.id===id)))return json({error:'invalid_selection'},400);
  return json({mode:'simulation',payment:false,order:false,supplier:false,items:ids.length});
 }
 if(u.pathname.startsWith('/api/'))return json({error:'commercial_checkout_disabled'},403);
 if(!['GET','HEAD'].includes(request.method))return json({error:'method_not_allowed'},405);
 return env.ASSETS.fetch(request);
}};
