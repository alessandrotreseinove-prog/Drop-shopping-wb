import {calculate,parseCSV,validateCatalog} from './engine.mjs';
import {PRODUCTS} from '../public/catalog.mjs';
const $=s=>document.querySelector(s), val=id=>$('#'+id).value, eur=x=>new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR'}).format(x);
let rows=null,results=[];
const inputs=()=>Object.fromEntries(['retail','unitCost','shipping','handling','vat','feePercent','feeFixed','reservePercent','regime','minMargin','minPercent'].map(id=>[id,val(id)]));
const td=(v,cls)=>{let x=document.createElement('td');x.textContent=v;if(cls)x.className=cls;return x};
function render(){const values=inputs();const r=calculate(values);$('#calc').textContent=r?eur(r.margin)+' · '+r.marginPercent.toFixed(1)+'% de contribución':'Introduce valores válidos';$('#breakdown').textContent=r?'Ingreso '+eur(r.revenue)+' · costes '+eur(r.costs)+' · comisión '+eur(r.fees)+' · reserva '+eur(r.reserve):'';
results=rows?validateCatalog(rows,{...values,minMargin:Number(values.minMargin),minPercent:Number(values.minPercent)}):[];$('#total').textContent=rows?rows.length:PRODUCTS.length;$('#review').textContent=results.filter(x=>x.reviewable).length;$('#export').disabled=!rows;
const list=rows?results:PRODUCTS.map(p=>({row:{supplier:p.supplier,sku:p.sku,name:p.name,destination:'—'},result:null,reasons:['Sin cotización profesional y stock validado'],reviewable:false}));
$('#results').replaceChildren(...list.slice(0,300).map(x=>{let tr=document.createElement('tr');tr.append(td(x.row.supplier+' / '+(x.row.sku||'Pendiente')),td(x.row.name+' / '+x.row.destination),td(x.result?eur(x.result.margin):'—'),td(x.reviewable?'Candidato revisable; venta bloqueada':x.reasons.join(' · '),x.reviewable?'good':'bad'));return tr}));if(rows)$('#import-status').textContent=rows.length+' filas · '+results.filter(x=>x.reviewable).length+' candidatas a revisión · 0 vendibles. Mostrando primeras 300 filas. Evidencias autodeclaradas, no verificadas automáticamente.';}
$('#inputs').addEventListener('input',render);
$('#file').onchange=async e=>{try{let f=e.target.files[0];if(!f)return;if(f.size>2e6)throw Error('Máximo 2 MB');rows=parseCSV(await f.text());render()}catch(error){rows=null;render();$('#import-status').textContent=error.message;}};
$('#export').onclick=()=>{let a=document.createElement('a'),u=URL.createObjectURL(new Blob([JSON.stringify({commercialEnabled:false,generated_at:new Date().toISOString(),results},null,2)],{type:'application/json'}));a.href=u;a.download='drop-shopping-validation.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};render();
