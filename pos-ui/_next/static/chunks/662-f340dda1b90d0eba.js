"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[662],{2206:(e,t,a)=>{a.d(t,{L:()=>s,x:()=>i});let i=/^9\d{15}$/;function s(e){let t=String(e??"").replace(/^OFF-/i,"").replace(/-/g,"").slice(0,12);return/^[0-9a-f]{12}$/i.test(t)?`9${parseInt(t,16).toString().padStart(15,"0")}`:null}},5042:(e,t,a)=>{a.d(t,{Sn:()=>s,v4:()=>n});var i=a(9472);let s=[{id:-1,name:"Efectivo",slug:"cash",is_active:!0,allow_change:!0,order_index:1},{id:-2,name:"Bancolombia QR / Transferencia",slug:"qr",is_active:!0,allow_change:!1,order_index:2},{id:-3,name:"Tarjeta Dat\xe1fono",slug:"card",is_active:!0,allow_change:!1,order_index:3},{id:-4,name:"Nequi",slug:"nequi",is_active:!0,allow_change:!1,order_index:4},{id:-5,name:"Daviplata",slug:"daviplata",is_active:!0,allow_change:!1,order_index:5},{id:-6,name:"Cr\xe9dito",slug:"credito",is_active:!0,allow_change:!1,order_index:6},{id:-7,name:"Separado",slug:"separado",is_active:!0,allow_change:!1,order_index:7}];async function n(e){let t=(0,i.G)(),a=o(e),s=await fetch(`${t}/pos/payment-methods`,{headers:a,credentials:"include"});if(!s.ok)throw Error(`Error ${s.status}`);return await s.json()}let o=e=>{let t={"Content-Type":"application/json"};return e&&(t.Authorization=`Bearer ${e}`),t}},7094:(e,t,a)=>{a.d(t,{GW:()=>n,Om:()=>r,Wq:()=>o,d:()=>l,r9:()=>d});var i=a(9651);let s=(e,t)=>{if(null==e)return t;let a=e.trim().toLowerCase();return!["0","false","no","off"].includes(a)&&(!!["1","true","yes","on"].includes(a)||t)},n=s(i.env.NEXT_PUBLIC_REQUIRE_FREE_SALE_REASON,!0),o=s(i.env.NEXT_PUBLIC_SHOW_FREE_SALE_TRACEABILITY_REPORT,n),d=s(i.env.NEXT_PUBLIC_ENABLE_POS_CASH_EXPENSES,!0),r=s(i.env.NEXT_PUBLIC_ENABLE_POS_MOVEMENT_CLOSURE_TICKET,!0),l=s(i.env.NEXT_PUBLIC_ENABLE_LOYALTY_QR_TICKETS,!1)},8394:(e,t,a)=>{a.d(t,{Wg:()=>v,_A:()=>c,JL:()=>j,hS:()=>C,Zj:()=>k,g_:()=>I,bw:()=>A,LB:()=>M,E8:()=>P});let i=["212222","222122","222221","121223","121322","131222","122213","122312","132212","221213","221312","231212","112232","122132","122231","113222","123122","123221","223211","221132","221231","213212","223112","312131","311222","321122","321221","312212","322112","322211","212123","212321","232121","111323","131123","131321","112313","132113","132311","211313","231113","231311","112133","112331","132131","113123","113321","133121","313121","211331","231131","213113","213311","213131","311123","311321","331121","312113","312311","332111","314111","221411","431111","111224","111422","121124","121421","141122","141221","112214","112412","122114","122411","142112","142211","241211","221114","413111","241112","134111","111242","121142","121241","114212","124112","124211","411212","421112","421211","212141","214121","412121","111143","111341","131141","114113","114311","411113","411311","113141","114131","311141","411131","211412","211214","211232","2331112"],s={height:52,moduleWidth:2,includeText:!0,includeTextFontSize:10,quietZoneModules:10};function n(e,t){let a,n={...s,...t??{}},o=(e??"").toUpperCase().trim(),d=/^\d+$/.test(o),r=d?(a=(o??"").replace(/\D/g,""))||"0":o.replace(/[^\x20-\x7E]/g,"")||"0",l=[];if(d){r.length%2==1&&(r=`0${r}`),l.push(105);for(let e=0;e<r.length;e+=2)l.push(Number.parseInt(r.slice(e,e+2),10))}else for(let e of(l.push(104),r))l.push(e.charCodeAt(0)-32);let p=l[0];for(let e=1;e<l.length;e+=1)p+=l[e]*e;l.push(p%103),l.push(106);let c=n.moduleWidth*n.quietZoneModules,m=c,v=[];l.forEach(e=>{let t=i[e];if(t)for(let e=0;e<t.length;e+=1){let a=e%2==0,i=Number.parseInt(t[e],10)*n.moduleWidth;a&&v.push(`<rect x="${m.toFixed(2)}" y="0" width="${i.toFixed(2)}" height="${n.height}" fill="#000" />`),m+=i}}),m+=c;let u=n.includeText?`<text x="50%" y="${(n.height+n.includeTextFontSize).toFixed(2)}" font-family="monospace" font-size="${n.includeTextFontSize}" font-weight="700" text-anchor="middle" fill="#0f172a">${r}</text>`:"",g=n.height+16*!!n.includeText;return`<svg xmlns="http://www.w3.org/2000/svg" width="${m.toFixed(2)}" height="${g.toFixed(2)}" viewBox="0 0 ${m.toFixed(2)} ${g.toFixed(2)}">${v.join("")}${u}</svg>`}var o=a(2206),d=a(5940),r=a(7094),l=a(5482),p=a(1844);function c(e){let t=Math.max(0,Number(e?.reconciled_amount||0));if(t<=0)return[];let a=e?.reconciliation_events??[],i=new Map,s=new Map;a.filter(e=>"reversal"===e.event_type).forEach(e=>{e.reverses_event_id&&i.set(e.reverses_event_id,(i.get(e.reverses_event_id)??0)+Math.max(0,Number(e.amount||0))),"number"==typeof e.legacy_history_index&&s.set(e.legacy_history_index,(s.get(e.legacy_history_index)??0)+Math.max(0,Number(e.amount||0)))});let n=a.filter(e=>"reconcile"===e.event_type).map(e=>({amount:Math.max(0,Number(e.amount||0)-(i.get(e.id)??0)),reference:e.reference?.trim()||void 0,reconciledAt:e.created_at||void 0})).filter(e=>e.amount>.01),o=(e?.resolution_history??[]).map((e,t)=>({event:e,index:t})).filter(({event:e})=>"reconcile"===e.action&&!e.document_number).map(({event:e,index:t})=>({amount:Math.max(0,Number(e.amount||0)-(s.get(t)??0)),reference:"string"==typeof e.reference&&e.reference.trim()?e.reference.trim():void 0,reconciledAt:"string"==typeof e.created_at?e.created_at:void 0})).filter(e=>Number.isFinite(e.amount)&&e.amount>.01);o.push(...n);let d=o.reduce((e,t)=>e+t.amount,0);return d<t-.01&&o.push({amount:t-d,reference:e?.resolution_reference?.trim()||void 0,reconciledAt:e?.resolved_at??e?.updated_at??void 0}),o.sort((e,t)=>String(e.reconciledAt||"").localeCompare(String(t.reconciledAt||"")))}var m=a(9651);function v(e){if(!e?.name)return;let t={name:e.name};return e.phone&&(t.phone=e.phone),e.email&&(t.email=e.email),e.taxId&&(t.taxId=e.taxId),e.address&&(t.address=e.address),t}let u="Kensar Electronic",g="Cra. 15 #123 - Bogot\xe1",h="+57 300 000 0000",x="NIT 900000000-0",f="contacto@kensar.com",$="Gracias por tu compra.",b=/^\s*\[\[align=(left|center|right)\]\]\s*\n?/i;function y(e){let t=(e??"").replace(/\r\n/g,"\n"),a=t.match(b),i=a?.[1]??"center";return{text:t.replace(b,""),align:i}}let w=e=>{let t=e?.trim();if(!t)return"";if(/^data:/i.test(t))return t;let a=(()=>{if(window.location?.origin)return window.location.origin;let e="undefined"!=typeof globalThis?globalThis.location:void 0;return e?.origin?e.origin:m.env.NEXT_PUBLIC_APP_URL??""})(),i=(()=>{let e=m.env.NEXT_PUBLIC_API_BASE_URL?.trim();if(e)return e.replace(/\/$/,"");if(window.location){let{protocol:e,hostname:t,port:a}=window.location;return`${e}//${t}:${a&&"3000"!==a?a:"8000"}`}let t="undefined"!=typeof globalThis?globalThis.location:void 0;return t?.origin?t.origin.replace(/\/$/,""):""})();if(/^https?:\/\//i.test(t))try{return new URL(t).toString()}catch{return t}if(t.startsWith("//")){let e=a?new URL(a).protocol:i?new URL(i).protocol:"https:";return`${e}${t}`}let s=t.startsWith("/")?t:`/${t}`,n=/^\/?uploads\//i.test(s)?i||a:a||i;if(!n)return t;let o=n.replace(/\/$/,"");return`${o}${s}`},N=e=>{let t=e?.logoUrl??e?.logo_url??e?.ticket_logo_url??"";return t?.trim()||void 0};function _(e){return e?e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"):""}function S(e){return e.replace(/\r\n/g,"\n").split("\n").map(e=>{let t,a,i=e.length>0?1===(a=(t=_(e)).split("**")).length?t:a.map((e,t)=>t%2==0?e:`<strong>${e}</strong>`).join(""):"&nbsp;";return`<div>${i}</div>`}).join("")}function E(e){return"COP"!==(0,p.RC)().currency?(0,p.up)(e):`$ ${e.toLocaleString("es-CO",{minimumFractionDigits:0,maximumFractionDigits:0})}`}function T(e){let t=E(Math.abs(e));return e<0?`-${t}`:t}function z(e){return e?(0,d.ms)(e,{dateStyle:"short",timeStyle:"short"})||e:""}function D(e,t){if(!e?.length)return"";let a=0,i=0,s=e.map(e=>{let s="sale"===e.document_type?"Venta original":"change"===e.document_type?`Cambio ${++a}`:`Devoluci\xf3n ${++i}`,n=["voided","anulado","cancelled","canceled"].includes((e.status||"").toLowerCase())?" \xb7 ANULADO":"",o=e.document_number===t,d=(e.items??[]).map(e=>{let t="purchased"===e.action?"Compr\xf3":"received"===e.action?"Cliente recibi\xf3":"Cliente devolvi\xf3",a=Number.isInteger(e.quantity)?e.quantity.toString():e.quantity.toLocaleString("es-CO",{maximumFractionDigits:3});return`<div class="history-product"><strong>${_(t)}:</strong> ${_(a)} \xd7 ${_(e.product_name)}</div>`}).join("");return`<div class="history-row${o?" history-current":""}">
      <div><strong>${_(s)}</strong>${n}${o?" \xb7 ESTE DOCUMENTO":""}</div>
      <div>${_(e.document_number)} \xb7 ${_(z(e.created_at))}</div>
      ${d}
    </div>`}).join(""),n=e.filter(e=>"change"===e.document_type).length,o=e.filter(e=>"return"===e.document_type).length;return`<div class="history">
    <div class="history-title">HISTORIAL DEL PROCESO</div>
    <div class="history-summary">Esta venta registra ${n} ${1===n?"cambio":"cambios"} y ${o} ${1===o?"devoluci\xf3n":"devoluciones"}.</div>
    ${s}
  </div>`}function A(e){let t=e.settings,a=t?.company_name?.trim()||u,i=t?.tax_id?.trim()||x,s=t?.address?.trim()||g,o=t?.contact_phone?.trim()||h,d=t?.contact_email?.trim()||f,r=y(t?.ticket_footer),l=r.text.trim()||$,p=r.align,c=w(N(t)),m=n(e.documentNumber,{height:30,moduleWidth:1.5,includeText:!0,includeTextFontSize:11,quietZoneModules:10}),v=e.items.length?e.items.map(e=>`
          <div class="item-row">
            <div class="item-name">${_(e.name)}</div>
            <div class="item-meta">${e.quantity} \xd7 ${E(e.unitPrice)}</div>
            <div class="item-total">${T(-Math.abs(e.total))}</div>
          </div>`).join(""):'<div class="muted">Sin productos devueltos.</div>',b=e.payments.filter(e=>Math.abs(e.amount)>0).map(e=>`
      <div class="row">
        <span>${_(e.label)}</span>
        <span>${T(-Math.abs(e.amount))}</span>
      </div>`).join(""),A=e.originalDocumentNumber?`<div>Documento origen: ${_(e.originalDocumentNumber)}</div>`:"",C=e.rootSaleDocumentNumber&&e.rootSaleDocumentNumber!==e.originalDocumentNumber?`<div>Venta ra\xedz: ${_(e.rootSaleDocumentNumber)}</div>`:"",P=e.sellerName?`<div>Vendedor: ${_(e.sellerName)}</div>`:"",j=e.posName?`<div>POS: ${_(e.posName)}</div>`:"",k=D(e.operationHistory,e.documentNumber);return`
    <html>
      <head>
        <meta charset="utf-8" />
        <title>Devoluci\xf3n ${_(e.documentNumber)}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 0; background: #fff; color: #000000; }
          .ticket { max-width: 340px; margin: 0 auto; padding: 18px; }
          .header { text-align: center; }
          .logo { max-height: 60px; margin-bottom: 8px; }
          .title { font-size: 20px; font-weight: 800; letter-spacing: 0.04em; color: #000000; }
          .badge { display: inline-block; margin-top: 6px; padding: 5px 12px; border-radius: 999px; border: 2px solid #000000; color: #000000; font-size: 13px; font-weight: 800; letter-spacing: 0.08em; }
          .meta { font-size: 14px; text-align: left; margin-top: 12px; color: #000000; }
          .meta div { margin-bottom: 4px; }
          .section { margin-top: 12px; }
          .line { border-top: 2px solid #000000; margin: 12px 0; }
          .row { display: flex; justify-content: space-between; font-size: 14px; margin: 4px 0; color: #000000; }
          .items { margin-top: 6px; }
          .item-row { border-bottom: 2px solid #000000; padding: 8px 0; }
          .item-name { font-size: 14px; font-weight: 700; color: #000000; }
          .item-meta { font-size: 13px; color: #000000; }
          .item-total { font-size: 14px; text-align: right; color: #000000; font-weight: 700; }
          .total { font-size: 16px; font-weight: 800; color: #000000; }
          .muted { font-size: 13px; color: #000000; white-space: pre-wrap; }
          .history { margin-top: 12px; border: 2px solid #000000; padding: 8px; font-size: 12px; }
          .history-title { font-size: 13px; font-weight: 900; text-align: center; }
          .history-summary { margin: 4px 0 6px; font-weight: 700; }
          .history-row { border-top: 1px solid #000000; padding: 4px 0; line-height: 1.25; }
          .history-current { font-weight: 800; background: #eeeeee; }
          .history-product { margin-top: 2px; padding-left: 6px; font-size: 11px; font-weight: 400; }
          .barcode { margin-top: 14px; text-align: center; }
          .barcode svg { width: 96%; height: auto; }
        </style>
      </head>
      <body>
        <div class="ticket">
          <div class="header">
            ${c?`<img class="logo" src="${c}" alt="${_(a)}" />`:""}
            <div class="title">${_(a)}</div>
            <div class="muted">${_(s)}</div>
            <div class="muted">${_(i)}</div>
            <div class="muted">${_(o)} \xb7 ${_(d)}</div>
            <div class="badge">DEVOLUCI\xd3N</div>
          </div>
          <div class="meta">
            <div>Documento: ${_(e.documentNumber)}</div>
            ${A}
            ${C}
            ${j}
            ${P}
            <div>Fecha: ${_(z(e.createdAt))}</div>
          </div>
          ${k}
          <div class="line"></div>
          <div class="section">
            <div class="row">
              <span>Total devoluci\xf3n</span>
              <span class="total">${T(-Math.abs(e.totalRefund))}</span>
            </div>
          </div>
          <div class="section">
            <div class="row"><span>Detalle de productos</span></div>
            <div class="items">${v}</div>
          </div>
          ${b?`<div class="section">
                <div class="row"><span>Reembolso</span></div>
                ${b}
              </div>`:""}
          ${e.notes?`<div class="section muted">Notas: ${_(e.notes)}</div>`:""}
          <div class="barcode">${m}</div>
          <div class="line"></div>
          <div class="muted" style="text-align:${p};">${S(l)}</div>
        </div>
      </body>
    </html>
  `}function C(e){let t=e.settings,a=t?.company_name?.trim()||u,i=t?.tax_id?.trim()||x,s=t?.address?.trim()||g,o=t?.contact_phone?.trim()||h,d=t?.contact_email?.trim()||f,r=y(t?.ticket_footer),l=r.text.trim()||$,p=r.align,c=w(N(t)),m=n(e.documentNumber,{height:30,moduleWidth:1.5,includeText:!0,includeTextFontSize:11,quietZoneModules:10}),v=e.itemsReturned.length?e.itemsReturned.map(e=>`
          <div class="item-row">
            <div class="item-name">${_(e.name)}</div>
            <div class="item-meta">${e.quantity} \xd7 ${E(e.unitPrice)}</div>
            <div class="item-total">${T(-Math.abs(e.total))}</div>
          </div>`).join(""):'<div class="muted">Sin productos devueltos.</div>',b=e.itemsNew.length?e.itemsNew.map(e=>`
          <div class="item-row">
            <div class="item-name">${_(e.name)}</div>
            <div class="item-meta">${e.quantity} \xd7 ${E(e.unitPrice)}</div>
            <div class="item-total">${E(e.total)}</div>
          </div>`).join(""):'<div class="muted">Sin productos nuevos.</div>',A=e.payments.filter(e=>Math.abs(e.amount)>0).map(e=>`
      <div class="row">
        <span>${_(e.label)}</span>
        <span>${E(e.amount)}</span>
      </div>`).join(""),C=e.originalDocumentNumber?`<div>Documento origen: ${_(e.originalDocumentNumber)}</div>`:"",P=e.rootSaleDocumentNumber&&e.rootSaleDocumentNumber!==e.originalDocumentNumber?`<div>Venta ra\xedz: ${_(e.rootSaleDocumentNumber)}</div>`:"",j=e.sellerName?`<div>Vendedor: ${_(e.sellerName)}</div>`:"",k=e.posName?`<div>POS: ${_(e.posName)}</div>`:"",M=D(e.operationHistory,e.documentNumber);return`
    <html>
      <head>
        <meta charset="utf-8" />
        <title>Cambio ${_(e.documentNumber)}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 0; background: #fff; color: #000000; }
          .ticket { max-width: 340px; margin: 0 auto; padding: 18px; }
          .header { text-align: center; }
          .logo { max-height: 60px; margin-bottom: 8px; }
          .title { font-size: 20px; font-weight: 800; letter-spacing: 0.04em; color: #000000; }
          .badge { display: inline-block; margin-top: 6px; padding: 5px 12px; border-radius: 999px; border: 2px solid #000000; color: #000000; font-size: 13px; font-weight: 800; letter-spacing: 0.08em; }
          .meta { font-size: 14px; text-align: left; margin-top: 12px; color: #000000; }
          .meta div { margin-bottom: 4px; }
          .section { margin-top: 12px; }
          .line { border-top: 2px solid #000000; margin: 12px 0; }
          .row { display: flex; justify-content: space-between; font-size: 14px; margin: 4px 0; color: #000000; }
          .items { margin-top: 6px; }
          .item-row { border-bottom: 2px solid #000000; padding: 8px 0; }
          .item-name { font-size: 14px; font-weight: 700; color: #000000; }
          .item-meta { font-size: 13px; color: #000000; }
          .item-total { font-size: 14px; text-align: right; color: #000000; font-weight: 700; }
          .total { font-size: 16px; font-weight: 800; color: #000000; }
          .muted { font-size: 13px; color: #000000; white-space: pre-wrap; }
          .history { margin-top: 12px; border: 2px solid #000000; padding: 8px; font-size: 12px; }
          .history-title { font-size: 13px; font-weight: 900; text-align: center; }
          .history-summary { margin: 4px 0 6px; font-weight: 700; }
          .history-row { border-top: 1px solid #000000; padding: 4px 0; line-height: 1.25; }
          .history-current { font-weight: 800; background: #eeeeee; }
          .history-product { margin-top: 2px; padding-left: 6px; font-size: 11px; font-weight: 400; }
          .barcode { margin-top: 14px; text-align: center; }
          .barcode svg { width: 96%; height: auto; }
        </style>
      </head>
      <body>
        <div class="ticket">
          <div class="header">
            ${c?`<img class="logo" src="${c}" alt="${_(a)}" />`:""}
            <div class="title">${_(a)}</div>
            <div class="muted">${_(s)}</div>
            <div class="muted">${_(i)}</div>
            <div class="muted">${_(o)} \xb7 ${_(d)}</div>
            <div class="badge">CAMBIO</div>
          </div>
          <div class="meta">
            <div>Documento: ${_(e.documentNumber)}</div>
            ${C}
            ${P}
            ${k}
            ${j}
            <div>Fecha: ${_(z(e.createdAt))}</div>
          </div>
          ${M}
          <div class="line"></div>
          <div class="section">
            <div class="row">
              <span>Total cr\xe9dito</span>
              <span>${T(-Math.abs(e.totalCredit))}</span>
            </div>
            <div class="row">
              <span>Total nuevo</span>
              <span>${E(e.totalNew)}</span>
            </div>
            <div class="row total">
              <span>Diferencia</span>
              <span>${T(e.extraPayment-e.refundDue)}</span>
            </div>
            ${e.extraPayment>0?`<div class="row"><span>Excedente cobrado</span><span>${E(e.extraPayment)}</span></div>`:""}
            ${e.refundDue>0?`<div class="row"><span>Saldo devuelto${e.refundMethod?` (${_(e.refundMethod)})`:""}</span><span>${E(e.refundDue)}</span></div>`:""}
          </div>
          <div class="section">
            <div class="row"><span>Productos devueltos</span></div>
            <div class="items">${v}</div>
          </div>
          <div class="section">
            <div class="row"><span>Productos nuevos</span></div>
            <div class="items">${b}</div>
          </div>
          ${A?`<div class="section">
                <div class="row"><span>Pagos del excedente</span></div>
                ${A}
              </div>`:""}
          ${e.notes?`<div class="section muted">Notas: ${_(e.notes)}</div>`:""}
          <div class="barcode">${m}</div>
          <div class="line"></div>
          <div class="muted" style="text-align:${p};">${S(l)}</div>
        </div>
      </body>
    </html>
  `}function P(e){var t;let a,i,s,p,c,m,v,b,T,D=e.settings,A=D?.company_name?.trim()||u,C=D?.tax_id?.trim()||x,P=D?.address?.trim()||g,j=D?.contact_phone?.trim()||h,k=D?.contact_email?.trim()||f,M=y(D?.ticket_footer),I=M.text.trim()||$,L=M.align,R=w(N(D)),O=e.payments.length?e.payments.map(e=>`
          <div class="row">
            <span>${_(e.label)}</span>
            <span>${E(e.amount)}</span>
          </div>`).join(""):'<div class="row"><span>Sin pagos registrados</span><span>0</span></div>',B=e.separatedInfo?'<div class="separated-badge">VENTA POR SEPARADO</div>':"",F="number"==typeof e.changeAmount&&0!==e.changeAmount?`<div class="row">
            <span>${e.changeAmount>0?"Cambio":"Saldo"}</span>
            <span>${E(Math.abs(e.changeAmount))}</span>
          </div>`:"",U=e.separatedInfo?(a=[...e.separatedInfo?.initialPayments??[],...e.separatedInfo?.payments??[]],i=e.separatedInfo?.reconciliations??[],s=a.length?a.map(e=>{let t=[];e.method&&t.push(e.method),e.paidAt&&t.push(z(e.paidAt));let a=t.length>0?`<div class="sep-meta">${t.map(e=>_(e)).join(" \xb7 ")}</div>`:"";return`<div class="row separated-row">
                  <div>
                    <div class="sep-label">${_(e.label)}</div>
                    ${a}
                  </div>
                  <span>${E(e.amount)}</span>
                </div>`}).join(""):'<div class="row separated-row"><div class="sep-label">Sin abonos registrados</div><span>0</span></div>',p=i.map((e,t)=>{let a=[];e.reference&&a.push(`Ref. ${e.reference}`),e.reconciledAt&&a.push(z(e.reconciledAt));let s=a.length?`<div class="sep-meta">${a.map(e=>_(e)).join(" \xb7 ")}</div>`:"",n=i.length>1?`Pago conciliado ${t+1}`:"Pago conciliado";return`<div class="row separated-row">
              <div>
                <div class="sep-label">${_(n)}</div>
                ${s}
              </div>
              <span>${E(e.amount)}</span>
            </div>`}).join(""),c=a.reduce((e,t)=>e+Number(t.amount||0),0)+i.reduce((e,t)=>e+Number(t.amount||0),0),m="number"==typeof e.separatedInfo?.appliedTotal?Math.max(e.separatedInfo.appliedTotal,0):c,v=`<div class="row separated-row balance-row">
          <div class="sep-label">Total aplicado</div>
          <span>${E(m)}</span>
        </div>`,b=e.separatedInfo?.dueDate?`<div class="line"><span>Fecha l\xedmite</span><span>${!(t=e.separatedInfo?.dueDate)?"":(0,d.ms)(t,{dateStyle:"short"})||t}</span></div>`:"",T="number"==typeof e.separatedInfo?.balance?`<div class="row separated-row balance-row">
                <div class="sep-label">Saldo pendiente</div>
                <span>${E(Math.max(e.separatedInfo.balance,0))}</span>
              </div>`:"",`<div class="separator"></div>
          <div class="section">
            <div class="line-title">Detalle de abonos</div>
            ${b}
            <div class="payments">${s}</div>
            ${p?`<div class="payments">${p}</div>`:""}
            ${v}
            ${T}
          </div>`):"",q=e.items.length?e.items.map(e=>{let t=Math.max(0,e.quantity*e.unitPrice-e.total),a=t>0?`<span class="item-discount">(Desc -${E(t)})</span>`:"";return`
        <div class="item-row">
          <div>
            <div class="item-name">${_(e.name)}</div>
            <div class="item-meta">${"meter"===e.saleUnit?`${e.quantity} m`:`${e.quantity}`} x ${E(e.unitPrice)} ${a}</div>
          </div>
          <div class="item-total">${E(e.total)}</div>
        </div>`}).join(""):'<div class="item-row"><div class="item-name">Sin art\xedculos</div></div>',V=e.customer&&e.customer.name?`<div class="line-title">Cliente</div><div class="customer-name">${_(e.customer.name)}</div>`+(e.customer.phone?`<div class="customer-detail">Tel: ${_(e.customer.phone)}</div>`:"")+(e.customer.email?`<div class="customer-detail">Email: ${_(e.customer.email)}</div>`:"")+(e.customer.taxId?`<div class="customer-detail">NIT / ID: ${_(e.customer.taxId)}</div>`:"")+(e.customer.address?`<div class="customer-detail">Direcci\xf3n: ${_(e.customer.address)}</div>`:""):"",W=e.notes&&e.notes.trim().length?`<div class="section">
          <div class="line-title">Notas</div>
          <div class="notes">${_(e.notes).split("\n").map(e=>e.trim()).filter(Boolean).map(e=>`<div>${e}</div>`).join("")}</div>
        </div>`:"",H=e.documentNumber?.trim()||`V-${String(e.saleNumber??0).padStart(6,"0")}`,Y=n(/^OFF-/i.test(H)?(0,o.L)(H)??H:H,{height:30,moduleWidth:2,includeText:!0,includeTextFontSize:12,quietZoneModules:10}),X=r.d?e.rewardPublicUrl:null,G=X?`<div class="separator"></div>
        <div class="loyalty-block">
          <div class="loyalty-title">\xa1TIENES UN BENEFICIO PARA TU PR\xd3XIMA COMPRA!</div>
          <div class="loyalty-copy">Escanea este QR para descubrirlo y activarlo.</div>
          <div class="loyalty-qr"><img src="${function(e,t=8,a=2){let i=(0,l.Ay)(0,"M");return i.addData(e),i.make(),i.createDataURL(t,a)}(X)}" alt="C\xf3digo QR del beneficio" /></div>
          <div class="loyalty-terms">\xa1No lo dejes para despu\xe9s! Escan\xe9alo ahora, activa tu beneficio y gu\xe1rdalo para tu pr\xf3xima compra.<br /><span>Sujeto a condiciones y vigencia.</span></div>
        </div>`:"",Z=X?`@page {
          size: 80mm auto;
          margin: 0;
        }
        html {
          width: 80mm;
          margin: 0;
          padding: 0;
        }`:"@page { margin: 4mm; }",Q=X?"0":"0 auto",K=X?`
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;`:"";return`<!DOCTYPE html>
  <html>
    <head>
      <meta charSet="utf-8" />
      <title>Ticket ${_(e.documentNumber)}</title>
      <style>
        ${Z}
        * { box-sizing: border-box; }
        body {
          font-family: "Inter", "Helvetica Neue", Arial, sans-serif;
          width: 80mm;
          margin: ${Q};
          font-size: 13px;
          color: #0f172a;
          background: #ffffff;${K}
        }
        .ticket {
          padding: 3mm 3mm 8mm;
        }
        .logo {
          text-align: center;
          margin-bottom: 8px;
        }
        .logo img {
          max-width: 60mm;
          max-height: 28mm;
          object-fit: contain;
        }
        h1 {
          font-size: 20px;
          text-align: center;
          margin: 0;
        }
        .company-info {
          text-align: center;
          color: #111827;
          font-size: 13px;
          line-height: 1.4;
          margin-top: 4px;
        }
        .separator {
          border-top: 1px solid #111827;
          margin: 10px 0;
        }
        .line-title {
          font-size: 12px;
          letter-spacing: 0.08em;
          color: #111827;
          text-transform: uppercase;
          font-weight: 700;
          margin-bottom: 2px;
        }
        .customer-name {
          font-weight: 600;
          font-size: 14px;
        }
        .customer-detail {
          color: #111827;
          font-size: 12px;
        }
        .line {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 30mm;
          column-gap: 2mm;
          font-size: 13px;
          margin-bottom: 2px;
          line-height: 1.4;
        }
        .line span:first-child {
          min-width: 0;
          overflow-wrap: anywhere;
        }
        .line span:last-child {
          min-width: 0;
          text-align: right;
          font-weight: 700;
          white-space: nowrap;
        }
        .items {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .item-row {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 24mm;
          column-gap: 2mm;
          width: 100%;
        }
        .item-row > div:first-child {
          min-width: 0;
        }
        .item-name {
          font-weight: 600;
          overflow-wrap: anywhere;
        }
        .item-meta {
          color: #0f172a;
          font-size: 11px;
          overflow-wrap: anywhere;
        }
        .item-discount {
          color: #0f172a;
          margin-left: 4px;
        }
        .item-total {
          font-weight: 600;
          min-width: 0;
          text-align: right;
          white-space: nowrap;
        }
        .totals {
          display: flex;
          justify-content: space-between;
          font-size: 20px;
          margin-top: 8px;
        }
        .totals span {
          font-weight: 800;
          font-size: 20px;
        }
        .totals strong {
          font-size: 20px;
          font-weight: 800;
        }
        .payments .row {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 30mm;
          column-gap: 2mm;
          font-size: 13px;
          margin-bottom: 2px;
        }
        .payments .row > :first-child {
          min-width: 0;
          overflow-wrap: anywhere;
        }
        .payments .row span:last-child {
          min-width: 0;
          text-align: right;
          white-space: nowrap;
        }
        .separated-badge {
          display: table;
          font-size: 13px;
          font-weight: 800;
          color: #0f172a;
          text-align: center;
          margin: 6px auto 6px;
          padding: 5px 12px;
          border: 2px solid #0f172a;
          border-radius: 999px;
          letter-spacing: 0.08em;
        }
        .adjustment-banner {
          margin: 8px 0 10px;
          padding: 7px 10px;
          border: 1px solid #111827;
          background: #ffffff;
          color: #111827;
          text-align: center;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          border-radius: 10px;
        }
        .adjustment-note {
          margin-top: 4px;
          color: #111827;
          font-size: 11px;
          line-height: 1.35;
          text-align: center;
        }
        .separated-row {
          align-items: flex-start;
        }
        .sep-label {
          font-weight: 600;
        }
        .sep-meta {
          font-size: 11px;
          color: #111827;
        }
        .section { margin-bottom: 12px; }
        .barcode { margin-top: 16px; text-align: center; }
        .barcode svg {
          width: 96%;
          height: auto;
        }
        .loyalty-block {
          text-align: center;
          margin: 12px 0;
          page-break-inside: avoid;
        }
        .loyalty-title {
          font-size: 14px;
          font-weight: 900;
          letter-spacing: 0.04em;
          margin-bottom: 5px;
        }
        .loyalty-copy,
        .loyalty-terms {
          font-size: 11px;
          line-height: 1.35;
          color: #111827;
        }
        .loyalty-terms span {
          font-size: 10px;
        }
        .loyalty-qr {
          margin: 8px auto 6px;
          width: 34mm;
          height: 34mm;
        }
        .loyalty-qr img {
          width: 34mm;
          height: 34mm;
          display: block;
          margin: 0 auto;
          image-rendering: pixelated;
          image-rendering: crisp-edges;
        }
        .footer {
          margin-top: 6px;
          text-align: center;
          font-size: 12px;
          color: #111827;
          line-height: 1.4;
          white-space: pre-wrap;
        }
      </style>
    </head>
    <body>
      <div class="ticket">
        <div class="logo">
          ${R?`<img src="${_(R)}" alt="Logo" />`:`<strong>${_(A)}</strong>`}
        </div>
        <h1>${_(A)}</h1>
        <div class="company-info">
          ${_(P)}<br />
          ${_(j)} \xb7 ${_(k)}<br />
          ${_(C)}<br />
          CONSERVA ESTE RECIBO Y EMPAQUE ORIGINAL PARA GARANT\xcdA
        </div>

        <div class="separator"></div>

        ${V}
        ${V?'<div class="separator"></div>':""}
        ${e.adjustmentBadge?`<div class="adjustment-banner">${_(e.adjustmentBadge)}</div>${e.adjustmentNote?`<div class="adjustment-note">${_(e.adjustmentNote)}</div>`:""}`:""}
        <div class="section">
          <div class="line"><span>No. Recibo</span><span>${_(e.documentNumber)}</span></div>
          <div class="line"><span>Fecha</span><span>${(0,d.ms)(e.date,{dateStyle:"short",timeStyle:"short"})}</span></div>
          ${e.vendorName?`<div class="line"><span>Usuario</span><span>${_(e.vendorName)}</span></div>`:""}
          ${e.posName?`<div class="line"><span>POS</span><span>${_(e.posName)}</span></div>`:""}
        </div>

        <div class="separator"></div>
        <div class="section">
          <div class="line-title">Detalle de productos</div>
          <div class="items">
            ${q}
          </div>
        </div>

        <div class="separator"></div>
        <div class="section">
          <div class="line"><span>Subtotal</span><span>${E(e.subtotal)}</span></div>
          ${e.lineDiscountTotal>0?`<div class="line">
                   <span>Descuento art\xedculos</span>
                   <span>- ${E(e.lineDiscountTotal)}</span>
                 </div>`:""}
          <div class="line">
            <span>${_(e.cartDiscountLabel)}</span>
            <span>${_(e.cartDiscountValueDisplay)}</span>
          </div>
          ${e.surchargeLabel&&("number"==typeof e.surchargeAmount?e.surchargeAmount>0:!!(e.surchargeValueDisplay&&e.surchargeValueDisplay.trim()))?`<div class="line">
                   <span>${_(e.surchargeLabel)}</span>
                   <span>${"number"==typeof e.surchargeAmount&&e.surchargeAmount>0?`+ ${E(e.surchargeAmount)}`:_(e.surchargeValueDisplay?.startsWith("+")?e.surchargeValueDisplay:`+${e.surchargeValueDisplay??""}`)}</span>
                 </div>`:""}
        </div>

        <div class="separator"></div>
        <div class="section">
          <div class="line-title">Pagos recibidos</div>
          ${B}
          <div class="payments">
            ${O}
            ${F}
          </div>
        </div>

        ${U}

        <div class="totals">
          <span>TOTAL</span>
          <strong>${E(e.total)}</strong>
        </div>

        ${W}

        <div class="barcode">${Y}</div>

        <div class="footer" style="text-align:${L};">
          ${S(I)}
        </div>

        ${G}
      </div>
    </body>
  </html>`}function j(e){let t=e.expenses.reduce((e,t)=>e+Math.max(Number(t.amount||0),0),0),a=Number(e.expectedCash||0)-t,i=Number(e.countedCash||0)-a,s=e.expenses.length?e.expenses.map(e=>{let t=e.description?.trim()?`<div class="muted">${_(e.description)}</div>`:"";return`
            <div class="expense">
              <div>
                <div class="strong">${_(e.categoryLabel)}</div>
                ${t}
                <div class="muted">${z(e.createdAt)} \xb7 ${_(e.createdBy)}</div>
              </div>
              <div class="amount">${E(e.amount)}</div>
            </div>`}).join(""):'<div class="muted center">No se registraron gastos de caja.</div>';return`<!DOCTYPE html>
  <html>
    <head>
      <meta charSet="utf-8" />
      <title>Gastos ${_(e.documentNumber)}</title>
      <style>
        @page { margin: 4mm; }
        body {
          font-family: "Helvetica Neue", Arial, sans-serif;
          width: 80mm;
          margin: 0 auto;
          font-size: 12px;
          color: #0f172a;
        }
        h1 { font-size: 18px; text-align: center; margin: 2px 0; }
        .center { text-align: center; }
        .muted { color: #374151; font-size: 11px; }
        .subtitle { font-size: 12px; font-weight: 700; }
        .block { margin-top: 10px; }
        .strong { font-weight: 700; }
        hr { border: none; border-top: 1px solid #111827; margin: 8px 0; }
        .row { display: flex; justify-content: space-between; gap: 8px; font-size: 12px; }
        .row.emphasize { font-weight: 700; padding-bottom: 4px; margin-bottom: 2px; }
        .expense {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 8px;
          padding: 6px 0;
          border-bottom: 1px dashed #94a3b8;
        }
        .expense:last-child { border-bottom: none; }
        .amount { font-weight: 700; text-align: right; white-space: nowrap; }
      </style>
    </head>
    <body>
      <h1>Gastos de caja</h1>
      <div class="center muted subtitle" style="margin-top:4px;">Ticket complementario</div>
      <hr />
      <div class="block">
        <div class="row"><span>Cierre</span><span>${_(e.documentNumber)}</span></div>
        <div class="row"><span>Fecha cierre</span><span>${(0,d.ms)(e.closedAt,{dateStyle:"short",timeStyle:"short"})}</span></div>
        ${e.posName?`<div class="row"><span>POS</span><span>${_(e.posName)}</span></div>`:""}
        <div class="row"><span>Responsable</span><span>${_(e.responsible)}</span></div>
      </div>
      <hr />
      <div class="block">
        <div class="row emphasize"><span>Total de HOY</span><span>${E(e.totalToday)}</span></div>
        <div class="row"><span>Efectivo esperado</span><span>${E(e.expectedCash)}</span></div>
        <div class="row"><span>Total gastos</span><span>- ${E(t)}</span></div>
        <div class="row emphasize"><span>Efectivo final esperado</span><span>${E(a)}</span></div>
        <div class="row"><span>Efectivo contado</span><span>${E(e.countedCash)}</span></div>
        <div class="row"><span>Diferencia ajustada</span><span>${E(i)}</span></div>
      </div>
      <hr />
      <div class="block">
        <div class="muted">Detalle de gastos</div>
        ${s}
      </div>
    </body>
  </html>`}function k(e){let t=e.returns.reduce((e,t)=>e+Math.max(Number(t.totalRefund||0),0),0),a=e.changes.reduce((e,t)=>e+Math.max(Number(t.extraPayment||0),0),0),i=e.changes.reduce((e,t)=>e+Math.max(Number(t.refundDue||0),0),0),s=t+i,n=new Map,o=(e,t,a)=>{let i=e?.trim()||"Otro m\xe9todo",s=i.toLowerCase(),o=n.get(s)??{method:i,entries:0,exits:0};"entry"===a&&(o.entries+=t),"exit"===a&&(o.exits+=t),n.set(s,o)};e.returns.forEach(e=>{(e.payments.length?e.payments:[{method:"Efectivo",amount:e.totalRefund}]).forEach(e=>o(e.method,e.amount,"exit"))}),e.changes.forEach(e=>{(e.payments.length?e.payments:e.extraPayment>0?[{method:"Efectivo",amount:e.extraPayment}]:[]).forEach(e=>o(e.method,e.amount,"entry")),e.refundDue>0&&o(e.refundMethod||"Efectivo",e.refundDue,"exit")});let r=Array.from(n.values()).filter(e=>e.entries>0||e.exits>0).sort((e,t)=>e.method.localeCompare(t.method,"es")).map(e=>`
        <div class="method-row">
          <div class="strong">${_(e.method)}</div>
          <div>${E(e.entries)}</div>
          <div>${E(e.exits)}</div>
          <div class="strong">${E(e.entries-e.exits)}</div>
        </div>`).join(""),l=e=>e.length?e.map(e=>`${_(String(e.quantity))} x ${_(e.name)}${e.total?` (${E(e.total)})`:""}`).join("<br />"):"Sin productos",p=e=>e.length?e.map(e=>`${_(e.method)} ${E(e.amount)}`).join("<br />"):"Efectivo",c=e.returns.length?e.returns.map(e=>`
            <div class="movement">
              <div class="movement-head">
                <div>
                  <div class="strong">${_(e.documentNumber||`DV-${e.id}`)}</div>
                  <div class="muted">Origen ${_(e.saleDocumentNumber||"Sin documento")}</div>
                </div>
                <div class="amount exit">${E(e.totalRefund)}</div>
              </div>
              <div class="muted">${z(e.createdAt)} \xb7 ${_(e.createdBy||"Sin usuario")}</div>
              <div class="muted">${l(e.items)}</div>
              <div class="muted">M\xe9todos: ${p(e.payments)}</div>
            </div>`).join(""):'<div class="muted center">Sin devoluciones en este cierre.</div>',m=e.changes.length?e.changes.map(e=>`
            <div class="movement">
              <div class="movement-head">
                <div>
                  <div class="strong">${_(e.documentNumber||`CB-${e.id}`)}</div>
                  <div class="muted">Origen ${_(e.saleDocumentNumber||"Sin documento")}</div>
                </div>
                <div class="amount">${E(e.extraPayment-e.refundDue)}</div>
              </div>
              <div class="muted">${z(e.createdAt)} \xb7 ${_(e.createdBy||"Sin usuario")}</div>
              <div class="muted">Devuelve: ${l(e.returnedItems)}</div>
              <div class="muted">Entrega: ${l(e.newItems)}</div>
              <div class="row"><span>Cr\xe9dito devuelto</span><span>${E(e.totalCredit)}</span></div>
              <div class="row"><span>Nuevo total</span><span>${E(e.totalNew)}</span></div>
              <div class="row"><span>Entrada</span><span>${E(e.extraPayment)}</span></div>
              <div class="row"><span>Salida</span><span>${E(e.refundDue)}</span></div>
              <div class="muted">M\xe9todos entrada: ${p(e.payments)}</div>
              ${e.refundDue>0?`<div class="muted">M\xe9todo salida: ${_(e.refundMethod||"Efectivo")}</div>`:""}
            </div>`).join(""):'<div class="muted center">Sin cambios en este cierre.</div>';return`<!DOCTYPE html>
  <html>
    <head>
      <meta charSet="utf-8" />
      <title>Movimientos ${_(e.documentNumber)}</title>
      <style>
        @page { margin: 4mm; }
        body {
          font-family: "Helvetica Neue", Arial, sans-serif;
          width: 80mm;
          margin: 0 auto;
          font-size: 12px;
          color: #0f172a;
        }
        h1 { font-size: 18px; text-align: center; margin: 2px 0; }
        h2 { font-size: 13px; margin: 10px 0 4px; text-transform: uppercase; }
        .center { text-align: center; }
        .muted { color: #374151; font-size: 11px; }
        .subtitle { font-size: 12px; font-weight: 700; }
        .strong { font-weight: 700; }
        .amount { font-weight: 700; text-align: right; white-space: nowrap; }
        .exit { color: #be123c; }
        hr { border: none; border-top: 1px solid #111827; margin: 8px 0; }
        .row { display: flex; justify-content: space-between; gap: 8px; font-size: 12px; }
        .row.emphasize { font-weight: 700; padding-bottom: 4px; margin-bottom: 2px; }
        .method-head,
        .method-row {
          display: grid;
          grid-template-columns: 1.1fr 0.85fr 0.85fr 0.85fr;
          gap: 4px;
          align-items: start;
          font-size: 10px;
          text-align: right;
        }
        .method-head div:first-child,
        .method-row div:first-child { text-align: left; }
        .method-head { font-weight: 700; border-bottom: 1px solid #111827; padding-bottom: 3px; }
        .method-row { border-bottom: 1px dashed #94a3b8; padding: 4px 0; }
        .movement { border-bottom: 1px dashed #94a3b8; padding: 7px 0; }
        .movement:last-child { border-bottom: none; }
        .movement-head { display: grid; grid-template-columns: 1fr auto; gap: 8px; }
      </style>
    </head>
    <body>
      <h1>Devoluciones y cambios</h1>
      <div class="center muted subtitle" style="margin-top:4px;">Ticket complementario</div>
      <hr />
      <div>
        <div class="row"><span>Cierre</span><span>${_(e.documentNumber)}</span></div>
        <div class="row"><span>Fecha cierre</span><span>${(0,d.ms)(e.closedAt,{dateStyle:"short",timeStyle:"short"})}</span></div>
        ${e.posName?`<div class="row"><span>POS</span><span>${_(e.posName)}</span></div>`:""}
        <div class="row"><span>Responsable</span><span>${_(e.responsible)}</span></div>
      </div>
      <hr />
      <div>
        <div class="row"><span>Devoluciones</span><span>${e.returns.length}</span></div>
        <div class="row"><span>Salidas por devoluciones</span><span>${E(t)}</span></div>
        <div class="row"><span>Cambios</span><span>${e.changes.length}</span></div>
        <div class="row"><span>Entradas por cambios</span><span>${E(a)}</span></div>
        <div class="row"><span>Salidas por cambios</span><span>${E(i)}</span></div>
        <div class="row emphasize"><span>Neto movimientos</span><span>${E(a-s)}</span></div>
      </div>
      <hr />
      <h2>M\xe9todos</h2>
      <div class="method-head"><div>M\xe9todo</div><div>Entrada</div><div>Salida</div><div>Neto</div></div>
      ${r||`<div class="muted center" style="padding:6px 0;">Sin m\xe9todos.</div>`}
      <hr />
      <h2>Devoluciones</h2>
      ${c}
      <hr />
      <h2>Cambios</h2>
      ${m}
    </body>
  </html>`}function M(e){let t=e.settings,a=t?.company_name?.trim()||u,i=t?.tax_id?.trim()||x,s=t?.address?.trim()||g,n=t?.contact_phone?.trim()||h,o=t?.contact_email?.trim()||f,r=y(t?.ticket_footer),l=r.text.trim()||$,p=r.align,c=w(N(t)),m=e.payments.reduce((e,t)=>e+(t.amount??0),0)||e.total,v=Math.max(0,e.total-m),b=e.items.length?e.items.map((e,t)=>{let a=e.quantity??1,i=e.unitPrice&&e.unitPrice>0?e.unitPrice:a>0?e.total/a:e.total,s=Math.max(0,i*a-e.total);return`
            <tr>
              <td>${t+1}</td>
              <td>${_(e.name)}</td>
              <td>${"meter"===e.saleUnit?`${a} m`:a}</td>
              <td>${E(i)}</td>
              <td>${s>0?"-${formatMoney(discount)}":"0"}</td>
              <td>${E(e.total)}</td>
            </tr>`}).join(""):`<tr><td colspan="6" class="muted">Sin art\xedculos</td></tr>`,T=[e.customer?.name?_(e.customer.name):"Cliente Final",e.customer?.taxId?`NIT / Documento: ${_(e.customer.taxId)}`:"",e.customer?.address?`Direcci\xf3n: ${_(e.customer.address)}`:"",e.customer?.phone?`Tel\xe9fono: ${_(e.customer.phone)}`:"",e.customer?.email?`Email: ${_(e.customer.email)}`:""].filter(Boolean).join("<br />"),z=e.payments.length?e.payments.map(e=>`
            <tr>
              <td>${_(e.label)}</td>
              <td>${E(e.amount)}</td>
            </tr>`).join(""):`<tr><td>Pago registrado</td><td>${E(e.total)}</td></tr>`,D=(0,d.ms)(e.date,{dateStyle:"short",timeStyle:"short"})||"",A=e.adjustmentBadge?`<div class="adjustment-banner">${_(e.adjustmentBadge)}</div>${e.adjustmentNote?`<div class="adjustment-note">${_(e.adjustmentNote)}</div>`:""}`:"";return`<!DOCTYPE html>
  <html>
    <head>
      <meta charSet="utf-8" />
      <title>Factura ${_(e.documentNumber)}</title>
      <style>
        * { box-sizing: border-box; }
        body {
          font-family: "Inter", "Helvetica Neue", Arial, sans-serif;
          margin: 0;
          padding: 32px;
          background: #f3f4f6;
          color: #0f172a;
        }
        .sheet {
          width: 210mm;
          margin: 0 auto;
          background: #ffffff;
          padding: 28px 32px 40px;
          border: 1px solid #d1d5db;
        }
        header {
          display: flex;
          justify-content: space-between;
          gap: 24px;
          border-bottom: 2px solid #1f2937;
          padding-bottom: 12px;
          margin-bottom: 18px;
        }
        .company blockquote {
          margin: 0;
        }
        .company h1 {
          margin: 0;
          font-size: 22px;
          letter-spacing: 0.08em;
        }
        .company p {
          margin: 2px 0;
          font-size: 12px;
        }
        .meta {
          text-align: right;
          font-size: 12px;
        }
        .meta div {
          margin-bottom: 4px;
        }
        .meta .doc-number {
          font-size: 18px;
          font-weight: 700;
          margin-bottom: 8px;
        }
        .logo img {
          max-width: 140px;
          max-height: 60px;
          object-fit: contain;
          margin-bottom: 8px;
        }
        .info-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 16px;
          margin-bottom: 18px;
          font-size: 12px;
        }
        .info-box {
          border: 1px solid #d1d5db;
          padding: 12px;
        }
        .info-box strong {
          display: block;
          margin-bottom: 8px;
          text-transform: uppercase;
          font-size: 11px;
          letter-spacing: 0.08em;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          font-size: 12px;
        }
        thead {
          background: #f8fafc;
        }
        th, td {
          padding: 8px 10px;
          border: 1px solid #e5e7eb;
          text-align: left;
        }
        th {
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: #475569;
        }
        td:nth-child(1) { width: 36px; text-align: center; }
        td:nth-child(3),
        td:nth-child(4),
        td:nth-child(5),
        td:nth-child(6) {
          text-align: right;
        }
        .totals {
          width: 300px;
          margin-left: auto;
          margin-top: 16px;
          font-size: 13px;
        }
        .totals tr td:first-child {
          text-align: right;
          padding-right: 12px;
        }
        .totals tr td:last-child {
          text-align: right;
          font-weight: 600;
        }
        .totals tr.total td {
          font-size: 15px;
          font-weight: 700;
        }
        .payments {
          margin-top: 20px;
          width: 340px;
          font-size: 12px;
        }
        .payments th,
        .payments td {
          text-align: left;
        }
        .footer-note {
          margin-top: 24px;
          font-size: 11.5px;
          text-align: center;
          color: #475569;
          white-space: pre-wrap;
        }
        footer {
          margin-top: 18px;
          font-size: 11px;
          text-align: right;
          color: #94a3b8;
        }
      </style>
    </head>
    <body>
      <div class="sheet">
        <header>
          <div class="company">
            <h1>FACTURA</h1>
            <p><strong>${_(a)}</strong></p>
            <p>${_(s)}</p>
            <p>Tel: ${_(n)} \xb7 Email: ${_(o)}</p>
            <p>NIT: ${_(i)}</p>
          </div>
          <div class="meta">
            <div class="logo">${c?`<img src="${_(c)}" alt="Logo" />`:""}</div>
            <div class="doc-number">${_(e.documentNumber)}</div>
            <div>Fecha: ${D}</div>
            <div>POS: ${_(e.posName??"")}</div>
            <div>Cajero: ${_(e.vendorName??"")}</div>
          </div>
        </header>

        <div class="info-grid">
          <div class="info-box">
            <strong>Cliente</strong>
            ${T}
          </div>
          <div class="info-box">
            <strong>Resumen</strong>
            <div>Ticket #: ${_(e.documentNumber)}</div>
            <div>Documentos: ${_(e.documentNumber)}</div>
            <div>Estado del pago: ${v>0?"Pendiente":"Pagado"}</div>
          </div>
        </div>

        ${A}

        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Descripci\xf3n</th>
              <th>Cant.</th>
              <th>Precio</th>
              <th>Desc.</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            ${b}
          </tbody>
        </table>

        <table class="totals">
          <tr>
            <td>Subtotal</td>
            <td>${E(e.subtotal)}</td>
          </tr>
          ${e.lineDiscountTotal>0?`<tr><td>Descuento art\xedculos</td><td>- ${E(e.lineDiscountTotal)}</td></tr>`:""}
          <tr>
            <td>${_(e.cartDiscountLabel)}</td>
            <td>${_(e.cartDiscountValueDisplay)}</td>
          </tr>
          ${e.surchargeLabel&&("number"==typeof e.surchargeAmount?0!==e.surchargeAmount:!!e.surchargeValueDisplay?.trim())?`<tr><td>${_(e.surchargeLabel)}</td><td>${"number"==typeof e.surchargeAmount?(e.surchargeAmount>=0?"+ ":"- ")+E(Math.abs(e.surchargeAmount)):_(e.surchargeValueDisplay??"")}</td></tr>`:""}
          <tr class="total">
            <td>Total</td>
            <td>${E(e.total)}</td>
          </tr>
        </table>

        <table class="payments">
          <thead>
            <tr>
              <th>M\xe9todo</th>
              <th>Monto</th>
            </tr>
          </thead>
          <tbody>
            ${z}
            <tr>
              <td><strong>Pagado</strong></td>
              <td><strong>${E(m)}</strong></td>
            </tr>
            <tr>
              <td><strong>Saldo</strong></td>
              <td><strong>${E(v)}</strong></td>
            </tr>
          </tbody>
        </table>

        <div class="footer-note" style="text-align:${p};">
          ${S(l)}
        </div>
        <footer>P\xe1gina 1</footer>
      </div>
    </body>
  </html>`}function I(e){let t=e.settings,a=t?.company_name?.trim()||u,i=t?.tax_id?.trim()||x,s=t?.address?.trim()||g,n=t?.contact_phone?.trim()||h,o=t?.contact_email?.trim()||f,r=w(N(t)),l=function(e){if(!e)return;let t=Number(e.reservedTotal??0),a=Number(e.paymentsTotal??0),i=Math.max(t-a,0),s=i>0?i:Number(e.pendingTotal??0),n=Number(e.dayCollectedTotal??t-s);return{tickets:Number(e.tickets??0),paymentsTotal:a,reservedTotal:t,pendingTotal:s,dayCollectedTotal:n,dayWithPendingTotal:e.dayWithPendingTotal??n+s}}(e.separatedSummary),p=e.methods.some(e=>"number"==typeof e.gross||"number"==typeof e.refunds||"number"==typeof e.net),c=e.methods.length?e.methods.map(e=>{let t=e.gross??e.amount??0,a=e.refunds??0,i=e.net??e.amount??t-a;return p?`
        <div class="method-grid">
          <span>${_(e.label)}</span>
          <span>${E(t)}</span>
          <span>${T(-Math.abs(a))}</span>
          <span>${T(i)}</span>
        </div>`:`
        <div class="row">
          <span>${_(e.label)}</span>
          <span>${T(i)}</span>
        </div>`}).join(""):p?'<div class="method-grid"><span>Sin m\xe9todos registrados</span><span>$ 0</span><span>$ 0</span><span>$ 0</span></div>':'<div class="row"><span>Sin m\xe9todos registrados</span><span>$ 0</span></div>',m=p?`
      <div class="method-grid header">
        <span>M\xe9todo</span>
        <span>Ventas</span>
        <span>Reembolsos</span>
        <span>Neto</span>
      </div>`:"",v=e.userBreakdown&&e.userBreakdown.length?e.userBreakdown.map(e=>`
        <div class="row">
          <span>${_(e.name)}</span>
          <span>${E(e.total)}</span>
        </div>`).join(""):"",$=e.stationBreakdown&&e.stationBreakdown.length?e.stationBreakdown.map(t=>{let a=e.stationBreakdown?.length===1?Number(l?.pendingTotal??0):0,i=Number(t.pendingTotal??0);return`
        <div class="row">
          <span>${_(t.stationLabel)} (${Math.max(0,Number(t.salesCount||0))})</span>
          <span>${E(Math.max(Number(t.netAmount??0)-(a>0&&i<=0?a:i),0))}</span>
        </div>`}).join(""):"",b=!!e.separatedSummary,y=Number(e.totals.registered),S=Number(e.totals.net),z=b?Number(l?.dayCollectedTotal??S):0,D=e.notes&&e.notes.trim().length?`<div class="block">
          <div class="muted">Notas</div>
          <div>${_(e.notes).split("\n").map(e=>e.trim()).filter(Boolean).map(e=>`<div>${e}</div>`).join("")}</div>
        </div>`:"",A=e.isContingency?`<div class="block" style="border:1px solid #b45309;background:#fffbeb;padding:6px;font-weight:700;text-align:center;">
        CIERRE DE CONTINGENCIA<br/><span style="font-weight:400;">Pendiente de consolidaci\xf3n con Metrik al recuperar conexi\xf3n.</span>
      </div>`:"",C=e.totals.changeExtra??0,P=e.totals.changeRefund??0,j=e.totals.changeCount??0,k=C>0||P>0||j>0;return`<!DOCTYPE html>
  <html>
    <head>
      <meta charSet="utf-8" />
      <title>Reporte ${_(e.documentNumber)}</title>
      <style>
        @page { margin: 4mm; }
        body {
          font-family: "Helvetica Neue", Arial, sans-serif;
          width: 80mm;
          margin: 0 auto;
          font-size: 12px;
          color: #0f172a;
        }
        h1 { font-size: 18px; text-align: center; margin: 2px 0; }
        .center { text-align: center; }
        .muted { color: #374151; font-size: 11px; }
        .subtitle { font-size: 12px; font-weight: 700; }
        .block { margin-top: 10px; }
        hr { border: none; border-top: 1px solid #111827; margin: 8px 0; }
        .row { display: flex; justify-content: space-between; font-size: 12px; }
        .row.emphasize {
          font-weight: 700;
          padding-bottom: 4px;
          margin-bottom: 2px;
        }
        .method-grid { display: grid; grid-template-columns: 1.4fr 1fr 1fr 1fr; gap: 6px; font-size: 11px; }
        .method-grid span:not(:first-child) { text-align: right; }
        .method-grid.header {
          font-weight: 700;
          border-bottom: 1px solid #111827;
          padding-bottom: 4px;
          margin-bottom: 4px;
        }
        .logo { text-align: center; margin-bottom: 8px; }
        .logo img { max-height: 28mm; max-width: 60mm; object-fit: contain; }
      </style>
    </head>
    <body>
      ${r?`<div class="logo"><img src="${_(r)}" alt="Logo" /></div>`:""}
      <h1>${_(a)}</h1>
      <div class="center muted">${_(s)}</div>
      <div class="center muted">${_(n)}</div>
      <div class="center muted">${_(o)}</div>
      <div class="center muted">${_(i)}</div>
      <div class="center muted subtitle" style="margin-top:4px;">${e.isContingency?"Cierre de contingencia":"Reporte Z - Cierre de caja"}</div>
      <hr />
      ${A}
      <div class="block">
        <div class="row"><span>No. Reporte</span><span>${_(e.documentNumber)}</span></div>
        <div class="row"><span>Fecha cierre</span><span>${(0,d.ms)(e.closedAt,{dateStyle:"short",timeStyle:"short"})}</span></div>
        ${e.rangeSummary?`<div class="row"><span>Ventas del</span><span>${_(e.rangeSummary.startLabel===e.rangeSummary.endLabel?e.rangeSummary.startLabel:`${e.rangeSummary.startLabel} - ${e.rangeSummary.endLabel}`)}</span></div>`:""}
        ${e.posName?`<div class="row"><span>POS</span><span>${_(e.posName)}</span></div>`:""}
        <div class="row"><span>Responsable</span><span>${_(e.responsible)}</span></div>
      </div>
      <hr />
      <div class="block">
        <div class="row"><span>Total registrado</span><span>${E(y)}</span></div>
        <div class="row"><span>Devoluciones / reembolsos</span><span>- ${E(e.totals.refunds)}</span></div>
        ${k?`<div class="row"><span>Cambios (excedente)</span><span>${E(C)}</span></div>
               <div class="row"><span>Cambios (reembolsos)</span><span>- ${E(P)}</span></div>
               ${j>0?`<div class="row"><span>Total cambios</span><span>${j}</span></div>`:""}`:""}
        <div class="row emphasize"><span>Neto del d\xeda</span><span>${E(S)}</span></div>
        <div class="row"><span>Efectivo esperado</span><span>${E(e.totals.expectedCash)}</span></div>
        <div class="row"><span>Efectivo contado</span><span>${E(e.totals.countedCash)}</span></div>
        <div class="row"><span>Diferencia</span><span>${E(e.totals.difference)}</span></div>
      </div>
      <hr />
      <div class="block">
        <div class="muted">Detalle por m\xe9todo</div>
        ${m}
        ${c}
        ${p?"":'<div class="muted" style="margin-top:4px;">Totales netos (reembolsos ya descontados).</div>'}
      </div>
      ${v?`<hr />
        <div class="block">
          <div class="muted">Ventas por usuario</div>
          ${v}
        </div>`:""}
      ${b?`<hr />
        <div class="block">
          <div class="muted">Aclaraci\xf3n de total del d\xeda</div>
          <div class="row emphasize"><span>Total de HOY</span><span>${E(z)}</span></div>
        </div>`:""}
      ${$?`<hr />
        <div class="block">
          <div class="muted">Ventas por estaci\xf3n</div>
          ${$}
        </div>`:""}
      ${l?`<hr />
        <div class="block">
          <div class="muted">Ventas por separado</div>
          <div class="row"><span>Tickets registrados</span><span>${l.tickets}</span></div>
          <div class="row"><span>Abonos cobrados</span><span>${E(l.paymentsTotal)}</span></div>
          <div class="row"><span>Total reservado</span><span>${E(l.reservedTotal)}</span></div>
          <div class="row"><span>Saldo pendiente</span><span>${l.pendingTotal>0?E(l.pendingTotal):"$ 0"}</span></div>
        </div>`:""}
      ${D}
    </body>
  </html>`}}}]);