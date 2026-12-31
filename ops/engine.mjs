// Inputs in euros; calculations use cents to avoid binary rounding at each accounting line.
export const cents=x=>Math.round(Number(x)*100);
const num=(x,min=0,max=1e6)=>x!==''&&x!==null&&x!==undefined&&Number.isFinite(Number(x))&&Number(x)>=min&&Number(x)<=max;
export function calculate({retail,unitCost,shipping,handling=0,vat=21,feePercent=1.5,feeFixed=.25,reservePercent=5,regime='ordinary',surcharge=5.2,pack=1}){
 if(![retail,unitCost,shipping,handling,vat,feePercent,feeFixed,reservePercent,surcharge,pack].every(x=>num(x))||!Number.isInteger(Number(pack))||Number(pack)!==1||!['ordinary','equivalence'].includes(regime)||[vat,feePercent,reservePercent,surcharge].some(x=>Number(x)>100))return null;
 const gross=cents(retail), net=Math.round(gross/(1+Number(vat)/100));
 const procurement=cents(unitCost)+cents(shipping)+cents(handling);
 // Ordinary VAT: net sales and deductible net procurement. Equivalence: gross revenue and nonrecoverable input VAT/recargo.
 // Assumes same input VAT for shipping/handling, surcharge only on merchandise; confirm with tax advisor.
 const costs=regime==='ordinary'?procurement:Math.round(procurement*(1+Number(vat)/100)+cents(unitCost)*Number(surcharge)/100);
 const revenue=regime==='ordinary'?net:gross, fees=Math.round(gross*Number(feePercent)/100)+cents(feeFixed), reserve=Math.round(revenue*Number(reservePercent)/100);
 const margin=revenue-costs-fees-reserve;
 return {revenue:revenue/100,costs:costs/100,fees:fees/100,reserve:reserve/100,margin:margin/100,marginPercent:revenue?100*margin/revenue:0};
}
export function parseCSV(raw){
 if(raw.length>2e6)throw Error('Archivo demasiado grande (2 MB).');
 raw=raw.replace(/^\uFEFF/,'');const first=raw.split(/\r?\n/)[0],sep=first.includes(';')?';':',';
 let rows=[],row=[],field='',q=false;
 for(let i=0;i<raw.length;i++){let c=raw[i];if(c==='"'){if(q&&raw[i+1]==='"'){field+='"';i++}else q=!q}
 else if(c===sep&&!q){row.push(field);field=''}
 else if((c==='\n'||c==='\r')&&!q){if(c==='\r'&&raw[i+1]==='\n')i++;row.push(field);if(row.some(v=>v.trim()))rows.push(row);row=[];field=''}
 else field+=c}
 if(q)throw Error('Comillas CSV sin cerrar.');row.push(field);if(row.some(v=>v.trim()))rows.push(row);
 const header=rows.shift()?.map(v=>v.trim().toLowerCase());if(!header||new Set(header).size!==header.length)throw Error('Cabecera inválida o duplicada.');
 const required=['supplier','sku','name','retail','unit_cost','shipping','handling','stock','pack','verified_at','evidence','compliance','returns','destination'];
 if(required.some(c=>!header.includes(c)))throw Error('Faltan columnas: '+required.filter(c=>!header.includes(c)).join(', '));
 if(rows.length>10000)throw Error('Límite de 10.000 filas.');
 return rows.map((r,i)=>{if(r.length!==header.length)throw Error('Columnas incorrectas en fila '+(i+2));return Object.fromEntries(header.map((h,j)=>[h,r[j].trim()]))});
}
const yes=x=>String(x).toLowerCase()==='yes';
export function evaluate(row,{now=Date.now(),regime='ordinary',vat=21,feePercent=1.5,feeFixed=.25,reservePercent=5,minMargin=7,minPercent=25}={}){
 const reasons=[];let date=Date.parse(row.verified_at);
 if(!num(minMargin)||!num(minPercent,0,100))reasons.push('Umbrales de margen inválidos');
 if(!row.supplier||!row.sku||!row.name)reasons.push('Identidad incompleta');
 if(!num(row.stock,1,1e9)||!Number.isInteger(Number(row.stock)))reasons.push('Stock sin confirmar');
 if(!num(row.pack,1,1)||Number(row.pack)!==1)reasons.push('No es venta unitaria');
 if(!Number.isFinite(date)||date>now||now-date>86400000)reasons.push('Cotización ausente/caducada (>24 h)');
 if(!row.evidence)reasons.push('Falta referencia de evidencia');
 if(!yes(row.compliance))reasons.push('Conformidad sin confirmar');
 if(!yes(row.returns))reasons.push('Devoluciones sin validar');
 if(!['ES-PEN','ES-IB'].includes(row.destination))reasons.push('Destino sin validar');
 if(!num(row.retail,.01)||!num(row.unit_cost,.01)||!num(row.shipping)||!num(row.handling))reasons.push('Costes incompletos');
 const result=calculate({retail:row.retail,unitCost:row.unit_cost,shipping:row.shipping,handling:row.handling,pack:row.pack,vat,regime,feePercent,feeFixed,reservePercent});
 if(!result||result.margin<minMargin||result.marginPercent<minPercent)reasons.push('Margen insuficiente o indeterminado');
 return {row,result,reasons,reviewable:reasons.length===0,sellable:false};
}
export function validateCatalog(rows,opts){const seen=new Set();return rows.map(row=>{let r=evaluate(row,opts),key=[row.supplier,row.sku,row.destination].join('|').toLowerCase();if(seen.has(key)){r.reasons.push('SKU/destino duplicado');r.reviewable=false}seen.add(key);return r})}
