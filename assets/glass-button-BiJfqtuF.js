import{_ as Kl,a as te,j as _e}from"./index-9Cd-VMYA.js";var sl=t=>t.isTrusted;function Vl(t){for(let e=t.parentElement;e;e=e.parentElement){if(!(e instanceof HTMLFieldSetElement)||!e.disabled)continue;const o=e.querySelector(":scope > legend");if(!(o!=null&&o.contains(t)))return!0}return!1}var pi=new WeakMap;function Jl(t,e){let o,r,s=!0;const u=()=>{if(r){r.disconnect();for(let g=t.parentElement;g!=null&&g.closest("fieldset");g=g.parentElement)r.observe(g,{childList:!0,attributeFilter:["disabled"]})}const h=Vl(t);h!==o&&e(o=h)},c=()=>{s&&(typeof MutationObserver<"u"&&(r=new MutationObserver(u)),u(),pi.set(t,u))};return t.isConnected?c():queueMicrotask(c),()=>{s=!1,r==null||r.disconnect(),pi.delete(t)}}var Va=t=>t.disabled||t.formDisabled,Ql=(t,e)=>Jl(t,o=>e.set({formDisabled:o})),mi=!1;function Tf(t){t()}var Zl=["escape-key","outside-press","focus-out","window-blur","back","swipe"];function Sf(t){return Zl.includes(t)}var ec=new Set(["image-load","image-error","imperative","item-removed","unmount","reset","restore","timeout","resize","page-hide"]),Mo;function il(t,e){if(Mo==="agent")return Mo;if(ec.has(t))return"programmatic";if(e){const o=e();return o==="programmatic"&&Mo?Mo:o}return Mo??"programmatic"}function Nr(t,e){const o=Mo;Mo=t;try{return e()}finally{Mo=o}}function tc(t,e,o=!0){if(!o)return{...t,source:e};let r=!1;return{...t,source:e,cancel:()=>{r=!0},get canceled(){return r}}}var nc="Loading",oc=1e3,ll=new WeakSet,Rf=t=>(ll.add(t),t),ac=t=>!!t&&typeof t.then=="function"&&!ll.has(t),rc=Symbol("canceled action");function sc(t,e,o){const r=c=>{o.failed(c)},s=()=>Nr(e,o.done);let u;try{u=t({source:e})}catch(c){return r(c)}if(u!==rc){if(!ac(u))return s();o.pending(!0),u.then(()=>{o.pending(!1),s()},c=>{o.pending(!1),r(c)})}}function ic(t,e){const o=()=>{const c=t.options().pendingAnnouncement??nc;Kl(async()=>{const{announce:h}=await import("./announce-Ddw3EClf.js");return{announce:h}},[]).then(({announce:h})=>s&&h(c),()=>{})};let r,s=!1;const u=t.store.subscribe(()=>{const c=e();c!==s&&(s=c,clearTimeout(r),c&&(r=setTimeout(o,oc)))});t.onDestroy(()=>{s=!1,clearTimeout(r),u()})}function Ms(t){return t.tagName==="BUTTON"?"button":t.matches("a[href]")?"link":"other"}function lc(t){return{role:(e,o)=>t(e,o)==="other"?"button":void 0,roles:["button"]}}function cc(t,e){const o=t==="button",r=t==="unknown",s=o||r,u=e.disabled&&!e.focusable,h=u&&!s?"-1":t==="other"?"0":void 0;return{type:s?e.type:void 0,disabled:s&&u?"":void 0,"aria-disabled":e.disabled&&(r||!(o&&u))?"true":void 0,tabindex:e.tabindex??h}}function cl(t,e){sl(t)?Nr("keyboard",()=>e.click()):e.click()}function uc(t,e){t.target!==e||Ms(e)!=="other"||(t.key==="Enter"?(t.preventDefault(),t.repeat||cl(t,e)):t.key===" "&&t.preventDefault())}function fc(t,e){t.target===e&&t.key===" "&&Ms(e)==="other"&&cl(t,e)}var rr=new WeakMap,So,Rr=!1;function dc(t){try{t()}finally{}}function hc(t){const e=So,o={starts:[]};So=o;let r;try{r=t()}finally{So=e}return rr.set(r,o),e?e.starts.push(()=>(fs(r),()=>Es(r))):!Rr&&typeof document<"u"&&fs(r),r}function pc(t){const e=Rr;Rr=!0;try{return t()}finally{Rr=e}}function ul(t){So&&So.starts.push(t)}function mc(t,e){const o=So,r={starts:[]};So=r;try{e()}finally{So=o}const s=rr.get(t);if(s){s.starts.push(...r.starts);for(const u of s.stops?r.starts:[]){const c=u();c&&s.stops.push(c)}}}function fs(t){const e=rr.get(t);if(!e||e.stops)return;const o=e.stops=[];for(const r of e.starts){const s=r();s&&o.push(s)}}function Es(t){const e=rr.get(t),o=e==null?void 0:e.stops;o&&(e.stops=void 0,o.forEach(r=>r()))}function gc(t){Es(t),rr.delete(t)}var fl=Symbol.for("ui-sdk.controller.attach"),dl=Symbol.for("ui-sdk.controller.detach"),hl=Symbol.for("ui-sdk.controller.attached");function Cf(t){return!!(t!=null&&t[hl])}function gi(t,e){var o;(o=t==null?void 0:t[fl])==null||o.call(t,e)}function xi(t,e){var o;(o=t==null?void 0:t[dl])==null||o.call(t,e)}var xc=t=>typeof t=="string"&&/^[a-z]/.test(t)&&!/^(internal|then|toJSON)$/.test(t)&&!(t in{});function Ff(){let t;const e=new Map,o=c=>c==="internal"||t==null?void 0:t[c],r=c=>{let h=e.get(c);return h||(h=(...g)=>{const m=o(c);if(typeof m=="function")return m.apply(t,g)},e.set(c,h),h)},s=c=>{if(!t)return xc(c)?r(c):void 0;const h=o(c);return typeof h=="function"?r(c):h},u=c=>c!=="internal"&&!!t&&Object.hasOwn(t,c);return new Proxy(Object.create(null),{get(c,h){return h===fl?g=>{t=g}:h===hl?t!==void 0:h===dl?g=>{t===g&&(t=void 0)}:s(h)},has:(c,h)=>u(h),ownKeys:()=>t?Reflect.ownKeys(t).filter(u):[],getOwnPropertyDescriptor:(c,h)=>u(h)?{value:s(h),enumerable:!0,configurable:!0}:void 0})}function vc(t,e){let o=t.options().controller,r=!1;ul(()=>(r=!0,gi(o,e),()=>{r=!1,xi(o,e)})),t.onOptions(({controller:s})=>{s!==o&&(xi(o,e),o=s,r&&gi(s,e))})}var ds=new WeakMap;function bc(t,e){let o=ds.get(t);o||ds.set(t,o=[]),o.push(e)}function Af(t,e,o){bc(t.store,{from:"options",keys:e,derive:o})}function yc(t,e,o,r){const s=ds.get(t);if(!s)return o;let u=o??{};for(const c of s){if(!o&&c.from==="state")continue;const h={...r,...u},g=c.from==="state"?t.view(h,()=>c.derive(h)):c.derive(u,r,e);u={...u};for(const m of c.keys)g&&m in g?u[m]=g[m]:c.from==="state"&&(u[m]=h[m])}return o||Object.keys(u).length?u:void 0}var Lr=new Set;function wc(t){Lr.add(t),queueMicrotask(()=>{Lr.delete(t)&&t()})}function Mc(){for(const t of Lr)Lr.delete(t),t()}function Lf(t,e,o){const r=t.style.getPropertyValue(e),s=t.style.getPropertyPriority(e);t.style.setProperty(e,o);const u=t.style.getPropertyValue(e);return()=>{t.style.getPropertyValue(e)===u&&(r?t.style.setProperty(e,r,s):t.style.removeProperty(e))}}var vi=()=>{var t;return globalThis[t=Symbol.for("ui-sdk.styles@1")]??(globalThis[t]=new WeakMap)},Gr=new WeakMap;function pl(t){var r,s,u;if(Gr.has(t))return Gr.get(t);let e;for(let c=t;c&&!e;c=(s=(r=c.defaultView)==null?void 0:r.frameElement)==null?void 0:s.ownerDocument)e=(u=c.head)==null?void 0:u.querySelector('meta[property="csp-nonce"]');const o=e?e.nonce||e.getAttribute("nonce")||"":null;return Gr.set(t,o),o}function Ec(t,e,o){if(!t.head)return;const r=t.defaultView;pl(t)===""&&r&&"adoptedStyleSheets"in t?Tc(t,r,e,o):kc(t,e,o)}var Yr=new WeakMap;function kc(t,e,o){const r=t.getElementById(e);if(r){if(Yr.get(r)===o)return;r.textContent!==o&&(r.textContent=o),Yr.set(r,o);return}const s=t.createElement("style");s.id=e;const u=pl(t);u&&(s.nonce=u),s.textContent=o,Yr.set(s,o);const c=t.head.querySelectorAll(':scope > style[id^="ui-sdk-"]');c.length?c[c.length-1].after(s):t.head.prepend(s)}function Tc(t,e,o,r){let s=vi().get(t);s||vi().set(t,s=new Map);let u=s.get(o);u||s.set(o,u={sheet:new e.CSSStyleSheet,css:""}),u.css!==r&&(u.sheet.replaceSync(r),u.css=r),t.adoptedStyleSheets.includes(u.sheet)||(t.adoptedStyleSheets=[...t.adoptedStyleSheets,u.sheet])}function Sc(t){Ec(t,"ui-sdk-hidden",'@layer ui-sdk { :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important } }')}var Xa;function Bf(t){typeof window>"u"||(performance.getEntriesByType("paint").length?Xa?Xa.push(t):(Xa=[t],(window.requestIdleCallback??setTimeout)(()=>{const e=Xa;Xa=void 0,e.forEach(o=>o())})):t())}function Pf(t){let e;const o=requestAnimationFrame(()=>{e=setTimeout(t)});return()=>{cancelAnimationFrame(o),clearTimeout(e)}}function Rc(t,e,o,r){return t.addEventListener(e,o,r),()=>t.removeEventListener(e,o,r)}function Cc(t){const e="nativeEvent"in t?t.nativeEvent:t;return e.isComposing===!0||e.keyCode===229}var Br=new WeakSet;function Ro(t,e){return Object.is(t,e)?!0:!Array.isArray(t)||!Array.isArray(e)||t.length!==e.length||Br.has(t)||Br.has(e)?!1:t.every((o,r)=>Object.is(o,e[r]))}var bi=t=>{if(typeof t!="object"||t===null)return!1;const e=Object.getPrototypeOf(t);return e===Object.prototype||e===null};function Fc(t,e){return hs(t,e,void 0)}function hs(t,e,o){if(Object.is(t,e))return!0;const r=Array.isArray(t)&&Array.isArray(e);if(!r&&!(bi(t)&&bi(e)))return!1;if(o){for(let u=0;u<o.length;u+=2)if(o[u]===t&&o[u+1]===e)return!0}const s=o??[];s.push(t,e);try{if(r){const g=t,m=e;if(g.length!==m.length||Br.has(g)||Br.has(m))return!1;for(let x=0;x<g.length;x++)if(!hs(g[x],m[x],s))return!1;return!0}const u=t,c=e,h=Object.keys(u);if(h.length!==Object.keys(c).length)return!1;for(const g of h)if(!(g in c)||!hs(u[g],c[g],s))return!1;return!0}finally{s.length-=2}}function Ac(t,e){let o=t,r=0,s=0,u,c,h=!1,g;const m=new Set,x=new Map;let v;const R={get(){return g??y()},set(M,O=!1){if(u&&!O&&!h){const I=y();if(I!==o){const oe={...I};for(const k in M)delete oe[k];R.set(oe,!0)}}const $=[];for(const I in M)Ro(o[I],M[I])||$.push(I);if(!$.length)return;const G=o;o={...o,...M};const Q=$.every(I=>e.includes(I));S($,G,Q,O)},subscribe(M){return m.add(M),()=>{m.delete(M)}},setFanout(M){v=M},follow(M){u=M},view(M,O){const $=g;g=M;try{return O()}finally{g=$}}};function y(){if(!u||h)return o;h=!0;let M;try{M=u(o)}finally{h=!1}if(!M)return o;if((c==null?void 0:c.state)===o&&c.over===M)return c.result;let O=o;for(const $ in M)if(!Ro(o[$],M[$])){O={...o,...M};break}return c={state:o,over:M,result:O},O}function S(M,O,$,G){$||r++,G||s++;const Q=I=>I($,G,M);m.forEach(Q);for(const[I,oe]of x)(!M.length||M.some(k=>!Object.hasOwn(I,k)))&&oe.forEach(Q);v==null||v(M,O,Q)}return Ho.set(R,{state:()=>o,renders:()=>r,writes:()=>s,touch:()=>S([],o,!1,!1),skipping:x}),R}var Ho=new WeakMap;function Lc(t,e,o){return Bc(Ho.get(t).skipping,e,o)}function Bc(t,e,o){let r=t.get(e);return r||t.set(e,r=new Set),r.add(o),()=>{r.delete(o),!r.size&&t.get(e)===r&&t.delete(e)}}var wr=t=>Ho.get(t).state(),ml=t=>Ho.get(t).renders(),Pc=(t,e)=>{Ho.set(t,Ho.get(e))},Oc=t=>Ho.get(t).touch(),tr=t=>t.owner,Ln=t=>tr(t).slots[t.slot],sr=(t,e)=>({id:t.id,key:t.key,props:e,api:t.api}),yi=(t,e=t.props)=>({el:t.el,id:t.id,key:t.key,props:e,store:t.store,api:t.api});function gl(t){const{parts:e}=t.owner,o=`${t.slot}:${t.key}`;e.has(o)||e.set(o,t),t.leases++;let r=!0;return()=>{if(!r||(r=!1,--t.leases))return;const{owner:s}=t;s.released.length||queueMicrotask(()=>xl(s)),s.released.push(t)}}function Dc(t){const{owner:e}=t;e.released.length||queueMicrotask(()=>xl(e)),e.released.push(t)}function xl(t){for(const e of t.released){const o=`${e.slot}:${e.key}`;!e.leases&&t.parts.get(o)===e&&t.parts.delete(o)}t.released=[]}function ps(t,e=t.props,o=t.store.get()){var x;const r=Ln(t),s=sr(t,e),u=(x=r.attrs)==null?void 0:x.call(r,o,s),c=r.role,h=typeof c=="function"?c(o,s):c,{name:g}=tr(t),m={"data-slot":t.slot==="root"?g:`${g}-${t.slot}`,...c===void 0?void 0:{role:h},...u};return c!==void 0&&(m.role=h),jc(t,m)}var Nc=new Set(["aria-label","aria-labelledby","aria-description","title","autocomplete","autocapitalize","autocorrect","spellcheck","inputmode","enterkeyhint"]);function Uc(t,e){let o;for(const r in t)t[r]!==void 0&&Nc.has(r)&&e(r)&&((o??(o={...t}))[r]=void 0);return o??t}function wi(t,e=t.props,o=t.store.get()){var r,s;return((s=(r=Ln(t)).state)==null?void 0:s.call(r,o,sr(t,e)))??{}}function Pr(t,e=t.props,o=t.store.get()){var r,s;return((s=(r=Ln(t)).present)==null?void 0:s.call(r,o,sr(t,e)))??!0}var zc=t=>{var e;return(e=Ln(t).direct)==null?void 0:e.names},_c=(t,e=t.props)=>{var o;return((o=Ln(t).selects)==null?void 0:o.selection(t,e))??""},Ic={};function Xc(t,e,o=t.props){const r=Ln(t).selects,s=[gl(t),r?r.subscribe(t,e,o):Lc(t.store,Ic,e)];return()=>s.forEach(u=>u())}function vl(t){const{on:e,press:o}=Ln(t),r={};for(const s in e){const u=e[s];r[s]=c=>{var h;c.defaultPrevented||Jc(c)||((h=tr(t).sleeping)==null||h.wake(),u(c,yi(t)))}}return typeof o=="function"&&!r.click&&(r.click=s=>{var u;s.defaultPrevented||((u=tr(t).sleeping)==null||u.wake(),o(yi(t),s))}),r}function $c(t,e){t.props!==e&&(t.props=e,bl(t))}function bl(t){var e;(e=t.propsListeners)==null||e.forEach(o=>o())}function Of(t,e){const o=t.propsListeners??(t.propsListeners=new Set);return o.add(e),()=>{o.delete(e)}}var Mi=new WeakMap;function Wc(t){const e=Ln(t);let o=Mi.get(e);return o===void 0&&(o=!!e.attrs&&"hidden"in e.attrs(t.store.get(),sr(t,t.props)),Mi.set(e,o)),o}function qc(t,e,o={by:"core"}){var R;const r=t,{parts:s}=r.owner,u=`${t.slot}:${t.key}`;!t.el&&(s.get(u)??r)===r&&(s.delete(u),s.set(u,r));const c={};t.el=e,r.binding=c;const h=[gl(r)];Wc(t)&&Sc(e.ownerDocument);for(const[y,S]of Object.entries(vl(t)))(o.by==="core"||o.attaches!=="all"&&!o.attaches.includes(y))&&h.push(Rc(e,y,S));const g=Ln(t);g.live&&h.push(g.live.attach(t,e)),o.by==="framework"&&g.direct&&h.push(g.direct.attach(t,e));const m=(R=g.asleep)==null?void 0:R.call(g,e,t);m&&h.push(m);const x=()=>{var S;const y=(S=g.bind)==null?void 0:S.call(g,e,t);y&&h.push(y)},{sleeping:v}=r.owner;return v&&g.bind?(v.binds.add(x),h.push(()=>v.binds.delete(x))):x(),g.attrs&&typeof MutationObserver<"u"&&h.push(Gc(r,e)),()=>{h.forEach(y=>y()),r.binding===c&&(t.el=r.binding=void 0,r.own!==void 0&&ms(r))}}function yl(t,e){const o=t;if(o.ref)return o.ref;let r=null,s=()=>{};return o.ref=u=>{u!==r&&(s(),r=u,s=u?qc(t,u,e):()=>{})}}var Ei=["aria-activedescendant","aria-controls","aria-describedby","aria-details","aria-errormessage","aria-flowto","aria-labelledby","aria-owns","for","headers"],wl=t=>{var e,o;return(o=(e=Ln(t)).attrs)==null?void 0:o.call(e,t.store.get(),sr(t,{...t.props,id:void 0})).id};function jc(t,e){var u;const{owner:o}=t;if(!((u=o.named)!=null&&u.size)||!Ei.some(c=>e[c]))return e;const r=Hc(o,t.store);if(!r.size)return e;const s={...e};for(const c of Ei){const h=s[c];h&&(s[c]=h.split(" ").map(g=>r.get(g)??g).join(" "))}return s}function Hc(t,e){var s;const o=ml(e);if(((s=t.aliases)==null?void 0:s.version)===o)return t.aliases.map;const r=new Map;for(const u of t.named){const c=wl(u);c!==void 0&&c!==u.own&&r.set(c,u.own)}return t.aliases={version:o,map:r},r}function Gc(t,e){(e.hasAttribute("id")||t.own!==void 0)&&ms(t);const o=new MutationObserver(()=>ms(t));return o.observe(e,{attributeFilter:["id"]}),()=>o.disconnect()}function ms(t){const{owner:e}=t;e.unread||(e.unread=new Set,wc(()=>Yc(e,t.store))),e.unread.add(t)}function Yc(t,e){const o=t.unread;t.unread=void 0;let r=t.renamed===!0;t.renamed=void 0;for(const s of o)r=Ml(s,s.el&&Kc(s.el))||r;r&&Oc(e)}var Kc=t=>t.localName==="form"?t.getAttribute("id"):t.id;function Vc(t,e){t.el||typeof e!="string"||!Ln(t).attrs||Ml(t,e)&&(tr(t).renamed=!0)}function Ml(t,e){const o=wl(t),r=e&&e!==o?e:void 0;if(r===t.own)return!1;const{owner:s}=t;return t.own=r,s.named??(s.named=new Set),r===void 0?s.named.delete(t):s.named.add(t),s.aliases=void 0,o!==void 0}function Jc(t){return(t.type==="keydown"||t.type==="keyup")&&Cc(t)}var Eo={},$a=new Set,Qc=new WeakMap;function Zc(t,e,o){let r,s;const u=()=>{r==null||r(),r=void 0,s&&$a.delete(s),s=void 0};ul(()=>{if(Eo.add)r=Eo.add(t,e,o);else if(typeof document<"u"&&($a.add(s=new WeakRef(t)),Qc.set(t,()=>{var c;return r=(c=Eo.add)==null?void 0:c.call(Eo,t,e,o)}),$a.size%1e3===0))for(const c of $a)c.deref()||$a.delete(c);return u})}function eu(t){const e=t.slots(c=>c),o=t.name,r=t.label??o,s=c=>{var be,Be;let h=c;const g=c.id,m=Ac({...t.state(h),...(be=t.sync)==null?void 0:be.call(t,h)},t.live??[]),x=[],v=[],R=Object.create(e),y=new Set;function S(B){var q;y.has(B)||(y.add(B),Object.assign(R,B.slots),N(),(q=B.extend)==null||q.call(B,k))}const M={name:o,label:r,slots:R,parts:new Map,released:[]},{parts:O}=M;function $(B={}){return B.id??(B.value==null?"":String(B.value))}let G;function Q(B,q={},se=!1){const ue=$(q),ae=`${B}:${ue}`;let Z=O.get(ae);if(!Z)O.set(ae,Z={slot:B,key:ue,id:g,get api(){return k},store:m,props:q,el:void 0,owner:M,leases:0}),se&&Dc(Z);else if(se)return Z;return Z.props=q,bl(Z),Z}function I(B,q){var ue,ae;if(q===void 0){for(const Z of O.values())if(Z.slot===B&&((ue=Z.el)!=null&&ue.isConnected))return Z.el;return}const se=(ae=O.get(`${B}:${q}`))==null?void 0:ae.el;return se!=null&&se.isConnected?se:void 0}const oe={id:g,label:r,store:m,options:()=>h,onOptions:B=>v.push(B),onDestroy:B=>x.push(B),parts:()=>O.values(),element:I,props:(B,q="")=>{var ue;const se=G==null?void 0:G[B];return se&&$(se)===q?se:(ue=O.get(`${B}:${q}`))==null?void 0:ue.props}};let k;function _(){k=t.api(oe),vc(oe,k)}function N(){const{sleeping:B}=M;if(B){M.sleeping=void 0,mc(He,_);for(const q of[...B.binds])q()}}(Be=t.asleep)!=null&&Be.call(t,h)?M.sleeping={wake:N,binds:new Set}:_();let J=!1;const ne=(B,q)=>{var se;return yc(m,B,(se=t.sync)==null?void 0:se.call(t,B),q)},He={types:void 0,name:o,id:g,get:m.get,subscribe:m.subscribe,get api(){return N(),k},part:Q,use:S,preview(B){const q=ne({...B,id:g},m.get()),se=m.get();for(const ue in q)if(!Ro(se[ue],q[ue]))return{...se,...q}},view(B,q,se){const ue=G;G=se;try{return m.view(B,q)}finally{G=ue}},setOptions(B){const q=wr(m);h=B.id===g?B:{...B,id:g},M.sleeping&&!t.asleep(h)&&N();const ue=ne(h,q);let ae;try{for(const Ie of v)ae=Ie(h,ue)??ae;const Z=wr(m)===q?ue:ne(h,wr(m));Z&&Nr(ae,()=>m.set(Z,!0))}finally{}},startState:B=>t.state({...B,id:g}),follow(B){let q,se;const ue=(ae=wr(m),Z)=>{if(Z)return ne({...Z,id:g},ae);if(J)return se;const Ie=B();return((q==null?void 0:q.options)!==Ie||q.state!==ae)&&(q={options:Ie,state:ae},se=ne({...Ie,id:g},ae)),se};return m.follow(ue),ue},destroy(){J||(J=!0,gc(He),dc(()=>x.forEach(B=>B())))}};return Pc(He,m),Zc(He,O,t),He},u=c=>hc(()=>s(c));return Object.defineProperty(u,"name",{value:o}),Object.assign(u,{options:t.options,slots:e})}var ki=new WeakMap;function El(t){let e=ki.get(t);if(!e){const{options:o,slots:r={}}=t;e={options:{debug:"boolean",...o},slots:Object.fromEntries(Object.entries(r).map(([s,u])=>[s,u.props??{}]))},ki.set(t,e)}return e}var Kr=t=>ml(t),tu=t=>`${t[0].toUpperCase()}${t.slice(1)}`,nu=(t,e)=>`on${tu(t)}${e}`;function ou(t,e){const{store:o,options:r}=t,s=new Map,u=new Map,c=new Map;return t.onOptions((h,g)=>{if(!g)return;let m;for(const[x,v]of s)x in g&&(Ro(g[x],v.value)&&(m=v.source),s.delete(x));return m}),(h,g,m)=>{var Q;if(c.has(h)&&Ro(c.get(h),g))return!1;const x=(u.get(h)??0)+1;u.set(h,x);const v=o.get()[h];if(Ro(v,g))return!1;const{reason:R,event:y}=m,S=tc(m,m.source??e(R,y));S.source;const M=r(),O=M[h]!==void 0,$=c.has(h),G=c.get(h);c.set(h,g);try{Nr(S.source,()=>{const I=nu(h,"Change"),oe=M[I];if(typeof oe=="function"){const _=mi&&!!(y!=null&&y.defaultPrevented);oe(g,S)}const k=u.get(h)!==x;!S.canceled&&!O&&!k&&o.set({[h]:g})})}finally{$?c.set(h,G):c.delete(h)}return S.canceled?!1:((Q=Eo.change)==null||Q.call(Eo,t.id,h,g,S,v),O&&s.set(h,{value:g,source:S.source}),!0)}}function au(t,e,o,r){r.source??il(r.reason),r.reason}var ks="pointer",gs=!1,Ti=!1,nr="mouse",xs=!1,ru=()=>xs=!1,Or=null,su=()=>Or=null;function kl(t){t.key!=="Enter"&&t.key!==" "||(Or=t.target,setTimeout(su))}function iu(t){kl(t);const e=t.metaKey||t.ctrlKey||t.altKey||/^(Meta|Control|Alt|Shift)$/.test(t.key);(t.key==="Tab"||!e)&&(ks="keyboard")}function Si(t){if(ks="pointer",!("pointerType"in t)){xs||(nr="touch");return}xs=!0,setTimeout(ru);const e=t.pointerType;nr=Tl(t)?"virtual":e==="touch"||e==="pen"?e:"mouse"}function Ur(){gs||typeof document>"u"||(gs=!0,document.addEventListener("keydown",iu,!0),document.addEventListener("keyup",kl,!0),document.addEventListener("pointerdown",Si,!0),document.addEventListener("touchstart",Si,{capture:!0,passive:!0}),window.addEventListener("blur",t=>{t.target}))}function lu(){gs||Ti||(Ti=!0,queueMicrotask(Ur))}function Tl(t){return t.type==="pointermove"?!1:t.width===0&&t.height===0&&t.pressure===0?!0:t.pointerType==="mouse"&&t.width===1&&t.height===1&&t.pressure===0&&t.detail===0}function cu(t){return t.detail>0?nr:!!Or&&Or.contains(t.target)?"keyboard":"virtual"}var Ri=()=>ks==="keyboard"?"keyboard":nr;function uu(t){if(Ur(),!t)return Ri();if(!sl(t))return"programmatic";if(t.type.startsWith("key"))return"keyboard";if(t.type.startsWith("touch"))return"touch";if(t.type==="click")return cu(t);const e=t.pointerType;return e==="mouse"||e==="touch"||e==="pen"?Tl(t)?"virtual":e:"button"in t?nr:Ri()}function Df(t){Ur();try{t.focus({preventScroll:!0})}finally{}}function Nf(t){Ur();try{t.focus({preventScroll:!0})}finally{}}var fu=(t,e)=>il(t,e&&(()=>uu(e)));function Sl(){return lu(),fu}function Uf(t,e=Sl()){return ou(t,e)}function du(t){const{store:e,options:o}=t,r=Sl(),s=(u,c,h)=>{Ro(e.get()[u],c)||(e.set({[u]:c}),au(t,u,c,{reason:"action",source:h}))};return ic(t,()=>e.get().pending),{internal:{press(u,c=h=>{var g,m;return(m=(g=o()).action)==null?void 0:m.call(g,u,h)}){const h=e.get();if(Va(h)||h.pending)return u==null?void 0:u.preventDefault();const g=r("action",u);s("error",void 0,g),sc(c,g,{pending:m=>s("pending",m,g),done:()=>{},failed:m=>s("error",m,g)})}}}}var hu=du,pu=eu({name:"button",options:{disabled:"boolean",focusableWhenDisabled:"boolean",type:"string",pendingAnnouncement:"string",action:"action"},state:t=>({disabled:!!t.disabled,formDisabled:!1,focusableWhenDisabled:!!t.focusableWhenDisabled,type:t.type??"button",element:"unknown",pending:!1,error:void 0}),sync:t=>({disabled:!!t.disabled,focusableWhenDisabled:!!t.focusableWhenDisabled,type:t.type??"button"}),api:t=>hu(t),slots:t=>({root:t({...lc(e=>e.element),focus:"tab-stop",state:e=>({disabled:Va(e),pending:e.pending,error:e.error}),attrs:e=>({...cc(e.element,{type:e.type,disabled:Va(e),focusable:e.focusableWhenDisabled}),...e.pending&&!Va(e)&&{"aria-disabled":"true"},"aria-busy":e.pending?"true":void 0,"data-disabled":Va(e)?"":void 0,"data-pending":e.pending?"":void 0}),press:({api:e},o)=>e.internal.press(o),on:{keydown:(e,{el:o})=>uc(e,o),keyup:(e,{el:o})=>fc(e,o)},bind(e,{store:o}){return o.set({element:Ms(e)}),Ql(e,o)}})})}),mu=pu;function gu(t){var o;const e=t;return!!(((o=e==null?void 0:e.isDefaultPrevented)==null?void 0:o.call(e))??(e==null?void 0:e.defaultPrevented))}function Rl(...t){const e={};for(const o of t)for(const r in o){const s=o[r];if(s===void 0)continue;const u=e[r];u===void 0?e[r]=s:r==="className"&&u?e.className=`${u} ${s}`:r==="style"&&u?e.style=xu(u,s):r==="ref"&&u?e.ref=vu(u,s):/^on[A-Z]/.test(r)&&typeof u=="function"&&typeof s=="function"?e[r]=(...c)=>{s(...c),gu(c[0])||u(...c)}:e[r]=s}return e}function xu(t,e){if(typeof t!="function"&&typeof e!="function")return{...t,...e};const o=(r,s)=>typeof r=="function"?r(s):r;return r=>({...o(t,r),...o(e,r)})}var Ci=new WeakMap;function Vr(t,e){if(typeof t=="function")return t(e);t&&(t.current=e)}function vu(t,e){if(!t||!e)return t??e;let o=Ci.get(t);o||Ci.set(t,o=new WeakMap);let r=o.get(e);return r||(r=s=>{const u=[Vr(t,s),Vr(e,s)];return()=>u.forEach((c,h)=>typeof c=="function"?c():Vr(h?e:t,null))},o.set(e,r)),r}function Cl(t){let e=t,o=e;for(;(o==null?void 0:o.$$typeof)===Symbol.for("react.lazy");)e=o._init(o._payload),o=e;return e}function Fl(t,e,o,r={}){if(typeof e.className=="function"&&(e={...e,className:e.className(r)}),typeof e.style=="function"&&(e={...e,style:e.style(r)}),typeof e.children=="function"&&(e={...e,children:e.children(r)}),typeof o=="function")return o(e,r);const s=Cl(o);return s?te.cloneElement(s,Rl(e,s.props)):te.createElement(t,e)}var Al=(t,e="")=>Object.fromEntries(t.split(" ").map(o=>[o.toLowerCase(),e+o])),Ll={class:"className",for:"htmlFor",checked:"defaultChecked",...Al("tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength")},bu=new Set(["hidden","disabled","readonly","required","inert","checked","multiple"]),Mr=new Map;function yu(t){let e=Mr.get(t);if(e)return e;e={};for(const o of t.split(";")){const r=o.indexOf(":");if(r===-1)continue;const s=o.slice(0,r).trim();e[s.startsWith("--")?s:s.replace(/-(\w)/g,(u,c)=>c.toUpperCase())]=o.slice(r+1).trim()}return Mr.size>=500&&Mr.clear(),Mr.set(t,e),e}var Bl=Object.assign(Al("Click KeyDown KeyUp ContextMenu PointerDown MouseDown PointerUp PointerMove","on"),{dblclick:"onDoubleClick",focusin:"onFocus",focusout:"onBlur",input:"onChange",submit:"onSubmit"}),Pl={by:"framework",attaches:Object.keys(Bl)};function wu(t){const e={};for(const o in t){const r=t[o];r!==void 0&&(e[Ll[o]??o]=bu.has(o)?!0:o==="style"?yu(r):r)}return e}function Ol(t,e){const o=`ui-sdk-${te.useId()}`,r=(S={})=>pc(()=>t({...e,...S,controller:void 0,id:o})),[s,u]=te.useState(()=>r());te.useLayoutEffect(()=>fs(s),[s]);const c={...e,id:o},h=ku(e),g=s.get(),m=Ts(h,()=>s.preview(c)),x=m&&{options:c,outers:h,base:g,state:m,handed:!1,pending:new Set};te.useLayoutEffect(()=>{Mu(s,c,x,h)});const v=te.useRef({mounted:0,destroyed:!1});te.useEffect(()=>{const S=v.current;return S.mounted++,Ja.delete(s),ua==null||ua.unregister(S),S.destroyed&&(S.destroyed=!1,u(r(Ru(t,s,e)))),()=>{S.mounted--,queueMicrotask(()=>{if(S.mounted||S.destroyed)return;Es(s);const M=()=>{S.destroyed=!0,s.destroy()};Rs.has(s)?Cs(s)?Su(s,M):M():ua==null||ua.register(S,s,S)})}},[s]),te.useEffect(()=>Mc());const R=te.useMemo(()=>({primitive:t,instance:s,get state(){return Ss(this)},get api(){return s.api}}),[s]);if(!x)return R;const y=Tu(R,{});return or.set(y,x),y}var or=new WeakMap,ga;function Mu(t,e,o,r){o&&(o.handed=!0);const s=ga;ga=o;try{Ts(r,()=>t.setOptions(e))}finally{ga=s}}var Eu=new WeakMap;function ku(t){let e;for(const o in t){const r=Eu.get(t[o]);r&&(e??(e=[])).push(r)}return e}function Ts(t,e){if(!t)return e();let o=e;for(const r of t){const s=o;o=()=>ba(r,s)}return o()}function Tu(t,e){const o=Object.defineProperties({},{...Object.getOwnPropertyDescriptors(t),...Object.getOwnPropertyDescriptors(e),state:{get:()=>Ss(o),enumerable:!0}}),r=or.get(t);return r&&or.set(o,r),o}function zf(t,e,o){const r=t.instance.part(e,o);return ba(t,s=>Pr(r,r.props,s))}function _f(t,e,o,r={}){const s=t.instance.part(e,o);return ba(t,u=>Dl(s,s.props,r,u))}function Ss(t){const{instance:e}=t,o=e.get(),r=or.get(t);return!r||r.handed?o:(r.base!==o&&(r.base=o,r.state=Ts(r.outers,()=>e.preview(r.options))),r.state??o)}function ba(t,e,o){const r=Ss(t);return r===t.instance.get()&&!o?e(r):t.instance.view(r,()=>e(r),o)}var Rs=new WeakMap,Cs=t=>{var e;return!!((e=Rs.get(t))!=null&&e.isConnected)},ua=typeof FinalizationRegistry>"u"?void 0:new FinalizationRegistry(t=>t.destroy()),Ja=new Map,Jr;function Su(t,e){Ja.set(t,e),Jr??(Jr=setInterval(()=>{for(const[o,r]of Ja)Cs(o)||(Ja.delete(o),r());Ja.size||(clearInterval(Jr),Jr=void 0)},1e3))}function Ru(t,e,o){const r=El(t).options,s=e.get(),u={};for(const c in s){const h=`default${c[0].toUpperCase()}${c.slice(1)}`;h in r&&o[c]===void 0&&(u[h]=s[c])}return u}var Fi=new WeakMap;function Cu(t){let e=Fi.get(t);if(e)return e;const o=yl(t,Pl);let r=!1;return e=s=>{if(r=!s,s)return o(s);queueMicrotask(()=>{r&&o(null)})},Fi.set(t,e),e}function Dl(t,e,o,r){Vc(t,o.id);const s={};for(const[c,h]of Object.entries(vl(t))){const g=Bl[c];g&&(s[g]=m=>{h(m.nativeEvent),m.nativeEvent.defaultPrevented&&!m.isDefaultPrevented()&&m.preventDefault()})}const u=Uc(ps(t,e,r),c=>o[Ll[c]??c]!=null);return Rl(s,o,wu(u),{id:o.id,ref:Cu(t)})}function Fu(t,e,o=[]){const r=Object.keys(t);return r.length===Object.keys(e).length&&r.every(s=>t[s]===e[s]||o.includes(s))}var Qr=new WeakMap;function Au(t,e){for(const o in{...t,...e})if(!(typeof t[o]=="function"&&typeof e[o]=="function")&&!Ro(t[o],e[o]))return!0;return!1}function Lu(t,e,o,r){const{instance:s}=t,[,u]=te.useReducer(y=>y+1,0),c=s.part(e,o,!0),h=ba(t,y=>({handle:t,around:r,props:o,snapshot:wi(c,o,y),read:new Set,attrs:ps(c,o,y),present:Pr(c,o,y),version:Kr(s)}),r),g=new Proxy(h.snapshot,{get(y,S){return typeof S=="string"&&h.read.add(S),y[S]}}),m=te.useRef(h),x=or.get(t);x&&!x.handed&&x.pending.add(m);const v=te.useCallback((y,S=!1)=>{const M=m.current;ba(M.handle,$=>{if(M.read.size){const Q=wi(c,M.props,$);for(const I of M.read)if(!Fc(Q[I],M.snapshot[I]))return M.snapshot=Q,!0}const G=Pr(c,M.props,$);return G!==M.present?!0:Kr(s)===M.version&&!S?!1:(M.version=Kr(s),G&&!Fu(ps(c,M.props,$),M.attrs,y?void 0:zc(c)))},M.around)&&u()},[s,c]);te.useLayoutEffect(()=>{var S;const y=c.props!==o&&Au(c.props,o);$c(c,o),x==null||x.pending.delete(m),c.el&&!Cs(s)&&Rs.set(s,c.el),m.current=h,v(!0),y&&((S=Qr.get(s))==null||S.forEach(M=>M()))});const R=_c(c,o);return te.useLayoutEffect(()=>{const y=()=>v(!0,!0);let S=Qr.get(s);S||Qr.set(s,S=new Set),S.add(y);const M=Xc(c,()=>{ga!=null&&ga.pending.has(m)||v(!1)},m.current.props);return()=>{S.delete(y),M()}},[c,R,v]),g}var Zr=t=>typeof t=="object"?t.kind:t,Ai=(t,e)=>{if(typeof t!="object")return;const[o,r=e]=t.from.split(".");return{slot:o,prop:r}},Er=t=>t.replace(/(^|-)(\w)/g,(e,o,r)=>r.toUpperCase());function es(t,e){const o={},r={};for(const s in t)(s in e?o:r)[s]=t[s];return[o,r]}var Li=new WeakMap;function zr(t){let e=Li.get(t);return e||Li.set(t,e={context:te.createContext(null),provides:new Set,keyed:new Set}),e}function Bu({handle:t,children:e}){const{context:o}=zr(t.primitive),r=te.useMemo(()=>({handle:t,around:{}}),[t]);return _e.jsx(o.Provider,{value:r,children:e})}function Pu(t){var e;return(e=te.useContext(zr(t).context))==null?void 0:e.handle}function If(t){const e=Pu(t);if(!e)throw new Error(`The ${t.name} parts must be used inside their root.`);return e}function vs(t,e,o,r={},s="div"){const u=typeof t=="function"?t:t.primitive,{context:c,provides:h,keyed:g}=zr(u),m=te.useContext(c),x=typeof t=="function"?m==null?void 0:m.handle:t;if(!x)throw new Error(`The ${u.name} ${e} part must be used inside its root.`);const{render:v,...R}=r,y=te.useMemo(()=>({handle:x,around:{}}),[x]),S=(m==null?void 0:m.handle)===x?m:y,M=g.has(e)?{...o,value:o.id}:o,O=h.has(e)?{handle:x,around:{...S.around,[e]:M},shown:{...S.shown,[e]:o}}:S,$=Lu(x,e,o,O.shown),G=x.instance.part(e,o,!0);te.useLayoutEffect(()=>()=>yl(G,Pl)(null),[G]);const Q=ba(x,oe=>{if(!Pr(G,o,oe))return;const k=Cl(v),_=te.isValidElement(k)?k.props.id:void 0,N=_===void 0?R:{...R,id:_};return Dl(G,o,N,oe)},O.shown),I=Q?Fl(s,Q,v,$):null;return O===m?I:_e.jsx(c.Provider,{value:O,children:I})}function Xf(t,e){const o=El(t),{context:r,provides:s,keyed:u}=zr(t);for(const[m,x]of Object.entries(o.slots))for(const v in x){const R=Ai(x[v],v);R&&s.add(R.slot),Zr(x[v])==="key"&&u.add(m)}const c=Er(t.name??""),h={};function g(m){const[x,v]=es(m,o.options),R=Ol(t,x);return e.root?vs(R,"root",...es(v,o.slots.root??{}),e.root):_e.jsx(Bu,{handle:R,children:m.children})}g.displayName=c,h.Root=g;for(const[m,x]of Object.entries(e)){if(m==="root")continue;const v=o.slots[m]??{},R=Object.keys(v).filter(M=>Zr(v[M])==="id"),y=Object.keys(v).find(M=>Zr(v[M])==="key"),S=M=>{var Q;const[O,$]=es(M,v);M.id!==void 0&&($.id=M.id);for(const I of R){const oe=te.useId();O[I]??(O[I]=oe)}const G=te.useContext(r);y&&(O.id??(O.id=(Q=G==null?void 0:G.handle.api)==null?void 0:Q.internal.keyOf(O[y])));for(const I in v){const oe=v[I],k=Ai(oe,I);if(!k||O[I]!==void 0)continue;const _=G==null?void 0:G.around[k.slot];if(!_&&oe.required)throw new Error(`<${S.displayName}> must be used inside <${c}${Er(k.slot)}>.`);O[I]=_==null?void 0:_[k.prop]}return vs(t,m,O,$,x)};S.displayName=c+Er(m),h[Er(m)]=S}return h}function Ou({disabled:t,focusableWhenDisabled:e,type:o,pendingAnnouncement:r,debug:s,onClick:u,render:c,...h}){const g=Ol(mu,{disabled:t,focusableWhenDisabled:e,type:o,pendingAnnouncement:r,debug:s}),m=x=>{g.api.internal.press(x.nativeEvent,v=>u==null?void 0:u(x,v)),x.nativeEvent.defaultPrevented&&!x.isDefaultPrevented()&&x.preventDefault()};return vs(g,"root",{},{...h,render:(x,v)=>Fl("button",{...x,onClick:m},c,v)},"button")}const Bi=84;function An(t,e,{omega:o,zeta:r},s){const u=t.x-e;if(r>.9995){const g=t.v+o*u,m=Math.exp(-o*s);t.x=e+(u+g*s)*m,t.v=(t.v-o*g*s)*m}else{const g=o*Math.sqrt(1-r*r),m=(t.v+r*o*u)/g,x=Math.exp(-r*o*s),v=Math.cos(g*s),R=Math.sin(g*s),y=(u*v+m*R)*x;t.x=e+y,t.v=x*g*(m*v-u*R)-r*o*y}const c=Math.max(1,Math.abs(e)),h=Math.abs(t.x-e)<5e-4*c&&Math.abs(t.v)<.005*c;return h&&(t.x=e,t.v=0),!h}const er={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},xe={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},bs={...er,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},Du={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10};({...er});({...bs});const Wn={strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},qn={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1}},Qe={smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},ko={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function Nl(t){return Math.min(Math.max(ko.reach*t,ko.reachMin),Math.max(ko.reachMin,ko.reachMax))}const jn={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},ts=new WeakSet,Nu=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function Pi(t,e,o=.55){return e>0?Math.sign(t)*e*(1-1/(Math.abs(t)*o/e+1)):0}const at=(t,e,o)=>t+(e-t)*o,V=(t,e=0,o=1)=>Math.max(e,Math.min(o,t)),Hn=(t,e,o)=>{const r=V((o-t)/(e-t));return r*r*(3-2*r)},fa=(t,e,o)=>[at(t[0],e[0],o),at(t[1],e[1],o),at(t[2],e[2],o)],Uu=t=>`rgb(${Math.round(t[0]*255)} ${Math.round(t[1]*255)} ${Math.round(t[2]*255)})`,zu=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function Oi(t){for(let e=t;e;e=e.parentElement){const o=getComputedStyle(e).backgroundColor;if(zu(o))return o}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}const Qa=120,Di=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],_u=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,Iu=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,Xu=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;
uniform vec2 uAt;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
uniform vec4 uCorners, uFieldCorners;
#ifdef DROPS
uniform vec3 uDrop;
uniform vec4 uDrops[4];
uniform float uDropCount;
#endif
uniform float uNever;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform vec4 uBlobLine;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
#ifdef BEND
uniform vec2 uRadial;
uniform vec4 uBezel;
#else
const vec2 uRadial = vec2(0.0);
const vec4 uBezel = vec4(0.0);
#endif
uniform float uBezelShine;
#ifdef FACE
#ifdef TAB
uniform vec4 uTab;
#else
const vec4 uTab = vec4(0.0, 0.0, 1.0, 0.0);
#endif
uniform vec4 uFace, uFaceBend, uFaceLight, uFaceCast;
uniform float uFaceAim;
uniform vec3 uFaceMore;
uniform vec4 uFaceTint;
uniform vec2 uFaceMade;
uniform vec4 uFrame;
uniform vec2 uFrameOn;
uniform vec3 uKept;
uniform highp sampler2DArray uKeptPic;
#endif
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLook;
uniform sampler2D uFrostPic;
#ifdef PASS
uniform vec4 uFrostPass;
#else
const vec4 uFrostPass = vec4(0.0);
#endif
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
uniform float uNearFade;
out vec4 outColor;

vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
#ifdef FACE
float tabProfile(float within, float band) {
  float t = clamp(within / max(band, 1e-4), 0.0, 1.0);
  return 1.0 - sqrt(t * (2.0 - t));
}
float faceCover(float d, float px) {
  return 1.0 - smoothstep(-0.8 * px, 0.8 * px, d);
}
float faceLine(float d, float width, float px) {
  float line = 7.0 * (faceCover(d - width * 0.173, px) + faceCover(d - width * 0.827, px)) + 16.0 * faceCover(d - width * 0.5, px);
  return max(line / 30.0 - faceCover(d, px), 0.0);
}
float faceEdge(float x) {
  float a = abs(x) * 0.70710678;
  float t = 1.0 + a * (0.278393 + a * (0.230389 + a * (0.000972 + a * 0.078108)));
  float t2 = t * t;
  return 0.5 * (1.0 + sign(x) * (1.0 - 1.0 / (t2 * t2)));
}
float faceLuma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
vec3 faceFinish(vec3 seen, vec2 n, float d, float px, vec2 light, float follow) {
  if (d <= -18.0 || follow < 0.0) return seen;
  float depth = max(-d, 0.0);
  vec2 from = normalize(mix(vec2(0.0, -1.0), uLightDir, follow) + vec2(1e-4, 0.0));
  float facing = follow > 0.0 ? dot(n, from) : -n.y;
  float flank = 1.0 - abs(facing);
  float bump = depth < 7.0 ? smoothstep(0.0, 7.0, depth) : 1.0 - smoothstep(7.0, 18.0, depth);
  seen *= 1.0 - 0.019 * (max(facing, 0.0) * bump + flank * (1.0 - smoothstep(5.0, 17.0, depth)));
  float shine = abs(facing * facing * facing);
  shine *= mix(1.0, facing > 0.0 ? 2.8 : 0.6, follow);
  seen += (1.0 - seen) * light.y * shine * max(1.0 - depth / 6.0, 0.0);
  return min(seen + light.x * shine * faceLine(-d, 1.02, px) / max(faceCover(d, px), 1e-4), vec3(1.0));
}
float faceHairline(vec3 page, vec2 n, float d, float px, vec2 dark) {
  return faceLine(d, 0.85, px) * min(dark.x * mix(dark.y, 1.0, 1.0 - abs(n.y)) / max(faceLuma(page), 0.35), 0.9);
}
vec3 tabField(vec2 p, vec2 h) {
  float r = min(h.x, h.y);
  vec2 v = p - clamp(p, r - h, h - r);
  float l = length(v);
  return vec3(l > 1e-4 ? v / l : vec2(0.0, -1.0), l - r);
}
vec2 tabUv(vec2 p) {
  return toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx * uFaceCast.w);
}
vec3 tabSeen(vec2 p, vec2 h) {
  vec3 f = tabField(p, h);
  if (f.z >= 0.0) return backdrop(tabUv(p), 0.0);
  float within = -f.z;
  float size = 2.0 * min(h.x, h.y);
  float inner = min(60.0, 0.15 * size) * uTab.x * tabProfile(within, min(0.1 * size, 20.0) * uTab.x);
  float below = 9.0 * uTab.y * tabProfile(within + inner, 36.0);
  vec3 ground = backdrop(tabUv(p + f.xy * (below * uTab.x - inner)), 0.0);
  float material = 0.2 * size * uTab.x * tabProfile(within, 0.16 * size);
  float content = 17.5 * uTab.x * tabProfile(within + material, 11.2);
  vec4 label = textureLod(uFront, tabUv((p - f.xy * (material + content)) / max(uTab.z, 1e-3)), 0.0);
  label.rgb = min(label.rgb + label.a * uTab.w * 0.62 * max(ground - 0.06, 0.0), vec3(label.a));
  return label.rgb + ground * (1.0 - label.a);
}
vec3 tabLens(vec2 p) {
  vec2 h = uHalf / (uCssPx * uFaceCast.w);
  float px = uDevicePx / (uCssPx * uFaceCast.w);
  vec3 f = tabField(p, h);
  vec2 n = f.xy;
  float depth = max(-f.z, 0.0);
  vec3 seen = tabSeen(p, h);
  if (depth < 14.0) {
    vec2 way = mat2(-0.258819, 0.965926, 0.965926, 0.258819) * n * (2.0 * min(h.x, h.y) * uTab.x / 57.0);
    vec3 w1 = tabSeen(p + way, h);
    vec3 c1 = tabSeen(p - way, h);
    vec3 w2 = tabSeen(p + 2.0 * way, h);
    vec3 c2 = tabSeen(p - 2.0 * way, h);
    vec3 w3 = tabSeen(p + 3.0 * way, h);
    vec3 c3 = tabSeen(p - 3.0 * way, h);
    vec3 parted = vec3(
      (w1.r + 2.0 * w2.r + 3.0 * w3.r) / 6.0,
      (3.0 * seen.g + 2.0 * (w1.g + c1.g) + w2.g + c2.g) / 9.0,
      (c1.b + 2.0 * c2.b + 3.0 * c3.b) / 6.0);
    seen = mix(seen, parted, (1.0 - depth / 14.0) * smoothstep(0.0, px, depth) * uTab.x);
  }
  return seen;
}
vec4 tabFace(vec2 p) {
  vec2 h = uHalf / uCssPx;
  float px = uDevicePx / uCssPx;
  vec3 f = tabField(p, h);
  vec2 n = f.xy;
  float d = f.z;
  float cover = faceCover(d, px);
  float dark = 0.0;
  if (cover < 1.0) {
    float sigma = mix(1.0, 3.0, uTab.x);
    float drop = tabField(p - vec2(0.0, 8.0), h).z;
    dark = 0.1 * uTab.x * (faceEdge((drop + 4.0) / sigma) - faceEdge(drop / sigma));
    dark += min((1.45 + 0.6 * abs(n.y)) * faceHairline(backdrop(toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx), 0.0), n, d, px, uFaceLight.zw), 0.95) * uTab.x * (1.0 - dark);
  }
  if (cover <= 0.0) return vec4(0.0, 0.0, 0.0, dark);
  vec3 seen = tabLens(p / uFaceCast.w);
  float depth = max(-d, 0.0);
  float weight = uTab.x * (1.0 - smoothstep(0.16, 0.4, depth / min(h.x, h.y)));
  if (weight > 0.0) {
    vec3 lit = faceFinish(seen, n, d, px, uFaceLight.xy, uFaceAim);
    lit *= 1.0 - min(faceLine(-d, px * 0.9, px) / max(cover, 1e-4), 1.0) * mix(0.16, 0.07 * (1.0 - abs(n.y)), uTab.w);
    seen = mix(seen, lit, weight);
  }
  return vec4(seen * cover, cover + dark * (1.0 - cover));
}
#endif
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
#ifdef FACE
vec2 squircleTurn(float s, float psi) {
  float from = 1.5707963 - 0.7853982 * s;
  if (s < 1e-3 || psi <= from) return vec2(1.0, 0.0);
  float span = 1.5707963 + atan(s) - from;
  float root = sqrt(1.0 + s * s);
  float m1 = s * root * span;
  float k1 = s * s * (-0.76417 + s * (0.00658 + s * (1.63745 - 0.77474 * s)));
  float k2 = s * s * (0.29963 + s * (-0.15395 + s * (0.60184 + 0.57503 * s)));
  float u = clamp((psi - from) / span, 0.0, 1.0);
  float v = 1.0 - u;
  float bump = u * u * v * v;
  float bumps = 2.0 * u * v * v - 2.0 * u * u * v;
  float at = 1.0 + u * u * ((3.0 - 2.0 * u) * (root - 1.0) + (u - 1.0) * m1) + k1 * bump + k2 * bump * u;
  float slope = u * (6.0 * v * (root - 1.0) + (3.0 * u - 2.0) * m1) + k1 * bumps + k2 * (bumps * u + bump);
  return vec2(at, slope / span);
}
float squircle(vec2 p, vec2 b, float r, float much) {
  r = min(r, min(b.x, b.y));
  vec2 q = abs(p) - b + r;
  float edge = max(q.x, q.y) - r;
  if (r < 1e-3) return edge;
  vec2 s = clamp(b / r - 1.0, 0.0, 0.8125 * much);
  float span = length(q);
  if (span < 1e-4 || q.y < -s.y * q.x || q.x < -s.x * q.y) return edge;
  float phi = atan(q.y, q.x);
  bool top = phi > 0.7853982;
  vec2 turn = squircleTurn(top ? s.x : s.y, top ? phi : 1.5707963 - phi);
  float slope = turn.y / turn.x;
  return max((span - r * turn.x) * inversesqrt(1.0 + slope * slope), edge);
}
#endif
float bodyRect(vec2 p, vec4 r) {
#ifdef FACE
  if (uFaceMade.y > 0.0) return squircle(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z), uFaceMade.y);
#endif
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
#ifdef DROPS
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
#endif
  return body;
}
float blobRect(vec2 p) {
#ifdef FACE
  if (uFrameOn.y > 0.0) return squircle(p - uBlob.xy, uBlob.zw, uBlobShape.x, 1.0);
#endif
  return roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x);
}
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
float selfShape(vec2 p) {
  float s = bodyShape(p);
#ifdef BLOB
  if (uBlobShape.y <= 0.0) return s;
  return melt(blobRect(p), s, blobSoft(p));
#else
  return s;
#endif
}
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
float shape(vec2 p) {
  float s = selfShape(p);
#if defined(NEAR) || defined(BLOB)
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
#else
  if (uNever > 0.0) s = min(s, length(p) - uNever);
#endif
  return s;
}
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
#ifdef BLOB
  if (uBlobShape.y > 0.0) f = melt(blobRect(p), f, blobSoft(p));
#endif
#ifdef NEAR
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
#endif
  return f;
}
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, (gl_FragCoord.xy - uAt) * uFrostPass.zw).rgb;
}

#ifdef FACE
vec4 spelled(float x) {
  highp uint bits = floatBitsToUint(x);
  return vec4(uvec4(bits, bits >> 8, bits >> 16, bits >> 24) & 255u) / 255.0;
}
float kept(int colour) {
  highp uvec4 b = uvec4(texelFetch(uKeptPic, ivec3(ivec2(gl_FragCoord.xy - uAt - uKept.yz), colour), 0) * 255.0 + 0.5);
  return uintBitsToFloat(b.x | b.y << 8 | b.z << 16 | b.w << 24);
}
vec3 faceFrost(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += pow(max(backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod), vec3(0.0)), vec3(uFaceBend.w)) * w;
    total += w;
  }
  return pow(sum / total, vec3(1.0 / uFaceBend.w));
}
vec3 faceGlass(vec3 frost, vec2 local, vec2 n, float d) {
  float px = uDevicePx / uCssPx;
  float dist = d / uCssPx;
  float within = max(-dist, 0.0);
  float halfMin = min(uHalf.x, uHalf.y) / uCssPx;
  float luma = faceLuma(frost);
  float most = max(max(frost.r, frost.g), frost.b);
  float chroma = most - min(min(frost.r, frost.g), frost.b);
  float saturation = uFace.w * (1.0 - 0.38 * smoothstep(0.12, 0.72, chroma));
  vec3 seen = uFace.x > 0.0 ? clamp(vec3(uFace.x + luma * (uFace.y - uFace.z * luma)) + (frost - luma) * saturation, 0.0, 1.0) : frost;
  if (within < 1.0 && uFace.x > 0.0) {
    float outer = max(16.0, halfMin * 0.5) * tabProfile(within, max(16.0, halfMin * 0.4));
    seen = mix(seen, faceFrost(uCenter + local + n * outer * uCssPx, uFaceMore.y), 0.6 * (1.0 - within));
  }
  if (uFaceTint.a > 0.0) seen = mix(seen, clamp(uFaceTint.rgb * (0.75 + 0.5 * faceLuma(seen)), 0.0, 1.0), uFaceTint.a);
  vec3 lit = faceFinish(seen, n, dist, px, uFaceLight.xy, uFaceAim);
  bool crisp = uFaceMore.y <= 0.0;
  float reach = min(crisp ? 5.0 : 12.0, 0.6 * halfMin);
  if (within < reach && uFaceAim >= 0.0) {
    float wash = 1.0 - within / reach;
    vec2 edge = uCenter + local - n * d;
    vec2 ray = n * 60.0 * uCssPx;
    float soft = uFaceMore.y * 1.6;
    vec3 nearby;
    if (crisp) {
      vec2 side = vec2(-ray.y, ray.x) * 0.1;
      nearby = 0.24 * around(edge + ray * 0.24 - side, 0.0) + 0.22 * around(edge + ray * 0.4 + side, 0.0) + 0.2 * around(edge + ray * 0.57, 0.0) + 0.18 * around(edge + ray * 0.76 - side, 0.0) + 0.16 * around(edge + ray * 0.98 + side, 0.0);
    } else {
      vec3 far = around(edge + ray, soft);
      nearby = max(0.42 * around(edge + ray * 0.33, soft) + 0.34 * around(edge + ray * 0.66, soft) + 0.24 * far, 0.62 * far);
    }
    float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);
    if (hue > 0.008) {
      vec3 delta = max(nearby - around(edge, soft), vec3(0.0));
      float peak = max(max(delta.r, delta.g), delta.b);
      if (peak > 0.0) {
        float bevel = faceLine(-dist, 1.2, px) / max(faceCover(dist, px), 1e-4);
        vec2 off = (local - n * d - vec2(uBodyX, 0.0)) / uHalf;
        float glint = 1.0 - smoothstep(0.0, 0.75, abs(dot(off, vec2(-n.y, n.x))));
        lit += (1.0 - lit) * delta * (crisp ? 0.55 : inversesqrt(0.05 + peak)) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + (0.66 + 0.2 * glint) * bevel);
      }
    }
  }
  return lit;
}
#endif
void main() {
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = gl_FragCoord.xy - uAt;
  if (pre) fc *= uFrostPass.y;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);
#ifdef FACE
  bool faced = uFaceBend.x > 0.0;
  bool blends = faced && uFaceMore.x < 1.0;
  if (faced && uTab.x > 0.0) {
    outColor = pre ? vec4(0.0) : tabFace((local - vec2(uBodyX, 0.0)) / uCssPx);
    return;
  }
#endif

  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  float aa = max(fwidth(dist), 1e-4);
#ifdef FACE
  if (faced && !blends) aa = 0.8 * uDevicePx;
#endif
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  float cover = 1.0;
#ifdef NEAR
  if (uNearCount > 0.0) {
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
  }
#else
  if (uNever > 0.0) cover *= uNever;
#endif
  bool bare = !pre && mask * cover < 1.0;

  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));
  float stacked = 0.0;
#ifdef NEAR
  if (bare && uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
  }
#endif
  float sh = 0.0;
  bool shaded = bare && (uShadow > 0.0 || uNearCount > 0.0);
#ifdef FACE
  if (faced && !blends) shaded = false;
#endif
  if (shaded) {
    float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
    float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
    float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
    float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
    sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));
#ifdef FACE
  if (faced && bare) {
    float shade = uFaceCast.z * (1.0 - faceEdge(caster(local - vec2(0.0, uFaceCast.x * uCssPx)) / (uFaceCast.y * uCssPx)));
    float d = dist / uCssPx;
    if (d < 2.5 && uFaceLight.z > 0.0) {
      float e = 0.5 * uCssPx;
      vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);
      shade += (1.0 - shade) * faceHairline(backdrop(toUv(uCenter + local), 0.0), n, d, uDevicePx / uCssPx, uFaceLight.zw);
    }
    outsideCol = mix(outsideCol, vec4(0.0, 0.0, 0.0, shade), uFaceMore.x);
  }
  float frameHere = uFrameOn.y > 0.0 ? max(uFrameOn.x, uBlobShape.y > 0.0 ? smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 0.0) : 0.0;
  vec2 frameOut = vec2(0.0, -1.0);
#ifdef FRAME
  if (frameHere > 0.0 && dist > -18.0 * uCssPx && dist < 2.5 * uCssPx) {
    float e = 0.5 * uCssPx;
    frameOut = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);
    float line = frameHere * faceHairline(backdrop(toUv(uCenter + local), 0.0), frameOut, dist / uCssPx, uDevicePx / uCssPx, uFrame.zw);
    outsideCol = vec4(0.0, 0.0, 0.0, line) + outsideCol * (1.0 - line);
  }
#endif
#endif

  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  if (uNearCount > 0.0) {
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

#ifdef FACE
  vec3 faceBody = vec3(0.0);
  float faceShare = blends ? uFaceMore.x * (uBlobShape.y > 0.0 ? 1.0 - smoothstep(-2.0, uFaceMore.z, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 1.0) : 1.0;
  if (faced && faceShare > 0.0 && !(pre && blends)) {
    float e = 0.5 * uCssPx;
    vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);
    float halfMin = min(uHalf.x, uHalf.y);
    float pull = halfMin * uFaceBend.y * tabProfile(max(-dist, 0.0), clamp(uFaceBend.x * uCssPx, uCssPx, halfMin));
    float deep = pre || blends ? 0.0 : frostDeep(dist);
    vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
    if (uKept.x > 3.5) frost = vec3(kept(0), kept(1), kept(2));
    else if (deep < 1.0) {
      vec2 at = uCenter + local;
      vec3 here = uFaceMore.y > 0.0 ? faceFrost(at - n * pull, uFaceMore.y) : backdrop(toUv(at - n * pull), 0.0);
      float parted = uFaceMade.x * pull / max(halfMin * uFaceBend.y, 1e-3);
      if (parted > 0.001) {
        vec2 red = at - n * pull * (1.0 - parted);
        vec2 blue = at - n * pull * (1.0 + parted);
        here.r = uFaceMore.y > 0.0 ? faceFrost(red, uFaceMore.y).r : backdrop(toUv(red), 0.0).r;
        here.b = uFaceMore.y > 0.0 ? faceFrost(blue, uFaceMore.y).b : backdrop(toUv(blue), 0.0).b;
      }
      frost = mix(here, frost, deep);
    }
    if (pre) {
      outColor = vec4(frost, 1.0);
      return;
    }
    if (uKept.x > 0.5 && uKept.x < 3.5) {
      outColor = spelled(uKept.x < 1.5 ? frost.r : uKept.x < 2.5 ? frost.g : frost.b);
      return;
    }
    vec3 face = faceGlass(frost * (1.0 - uFaceBend.z), local, n, dist);
    faceBody = face;
    if (uFaceAim >= 0.0) {
      float glow = glowAt;
      if (uNearCount > 0.0) glow = glow * ownLight + glowNear;
      float faceL = max(faceLuma(face), 1e-4);
      face *= pow(faceL, 1.0 / (1.0 + glow)) / faceL;
      float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
      if (uNearCount > 0.0) white = white * ownLight + lightNear;
      face = mix(face, vec3(1.0), min(white, 1.0));
#ifdef LIT
      if (!blends) {
        outColor = mix(outsideCol, vec4(clamp(face, 0.0, 1.0), 1.0), mask * cover);
        return;
      }
      faceBody = face;
#else
      outColor = mix(outsideCol, vec4(clamp(face, 0.0, 1.0), 1.0), mask * cover);
      return;
#endif
    }
  }
#endif

#ifdef LIT
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
#ifdef FACE
  if (faced && !blends) {
    glass = faceBody;
  } else if (uTab.x > 0.0) {
    glass = tabLens((local - vec2(uBodyX, 0.0)) / (uCssPx * uFaceCast.w));
  } else
#endif
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
#ifdef FACE
  if (blends && uFaceAim < 0.0) glass = mix(glass, faceBody, faceShare);
#endif
  float mirrorShare = 1.0;
#ifdef NEAR
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }
#endif

  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
#ifdef FACE
  if (frameHere > 0.0 && dist > -18.0 * uCssPx) {
    float px = uDevicePx / uCssPx;
    float d = dist / uCssPx;
    vec3 framed = faceFinish(clamp(glass, 0.0, 1.0), frameOut, d, px, uFrame.xy, 0.0);
    if (d > -12.0) {
      float wash = 1.0 + min(d, 0.0) / 12.0;
      vec2 edge = uCenter + local - frameOut * dist;
      vec2 ray = frameOut * 24.0 * uCssPx;
      float lod = log2(max(12.0 * uCssPx * uUnit, 1.0));
      vec3 nearby = 0.4 * backdrop(toUv(edge + ray * 0.33), lod) + 0.35 * backdrop(toUv(edge + ray * 0.66), lod) + 0.25 * backdrop(toUv(edge + ray), lod);
      vec3 delta = max(nearby - backdrop(toUv(edge), lod), vec3(0.0));
      float peak = max(max(delta.r, delta.g), delta.b);
      float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);
      if (peak > 0.0 && hue > 0.008) {
        float bevel = faceLine(-d, 1.2, px) / max(faceCover(d, px), 1e-4);
        framed += (1.0 - framed) * delta * inversesqrt(0.05 + peak) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + 0.76 * bevel);
      }
    }
    glass = mix(glass, framed, frameHere);
  }
  if (blends && uFaceAim >= 0.0) glass = mix(glass, faceBody, faceShare);
#endif
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  vec4 fg = texture(uFront, (gl_FragCoord.xy - uAt) / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
#endif
}
`;function $u(){const t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)return null;const o=(n,a)=>{const l=e.createShader(n);return l?(e.shaderSource(l,a),e.compileShader(l),l):null},r=e.getExtension("KHR_parallel_shader_compile"),s=o(e.VERTEX_SHADER,_u);if(!s)return null;const u=0;e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(u),e.vertexAttribPointer(u,2,e.FLOAT,!1,0,0);const c=()=>{const n=document.createElement("canvas");return{canvas:n,ctx:n.getContext("2d")}},h=n=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},g=n=>{const a=e.createTexture();return e.bindTexture(e.TEXTURE_2D,a),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),h(n),n&&e.generateMipmap(e.TEXTURE_2D),a},m={clear:c(),face:c()},x=(n,a,l,f)=>n.tex&&n.w===a&&n.h===l?(e.bindTexture(e.TEXTURE_2D,n.tex),!1):(n.tex&&e.deleteTexture(n.tex),n.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,n.tex),h(f),e.texStorage2D(e.TEXTURE_2D,f?Math.floor(Math.log2(Math.max(a,l)))+1:1,e.RGBA8,a,l),n.w=a,n.h=l,!0),v=(n,a,l,f,d=l,p=m.clear)=>{const i=a.width,E=a.height;if(x(n,i,E,l)&&(f=null),f&&p.ctx){const T=Math.min(i,Math.max(p.canvas.width,f.w)),P=Math.min(E,Math.max(p.canvas.height,f.h));(p.canvas.width!==T||p.canvas.height!==P)&&(p.canvas.width=T,p.canvas.height=P),f={x:Math.min(f.x,i-T),y:Math.min(f.y,E-P),w:T,h:P};const U=p.ctx;U.globalCompositeOperation="copy",U.imageSmoothingEnabled=!1,U.drawImage(a,f.x,f.y,f.w,f.h,0,0,f.w,f.h),e.texSubImage2D(e.TEXTURE_2D,0,f.x,E-f.y-f.h,e.RGBA,e.UNSIGNED_BYTE,p.canvas)}else f=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,a);return d&&e.generateMipmap(e.TEXTURE_2D),f??null},R=c(),y=c();if(!R.ctx||!y.ctx)return null;const S=12,M=new Map;let O=0;const $=(n,a)=>{const l=c();return l.canvas.width=n,l.canvas.height=a,l},G=(n,a,l,f,d)=>{const p=`${n}x${a}|${l}x${f}`;let i=M.get(p);if(!i){if(M.size>=S){let E="",T=1/0;for(const[U,Y]of M)Y.used<T&&([E,T]=[U,Y.used]);const P=M.get(E);for(const U of P?[P.back,P.front]:[])U&&(U.canvas.width=U.canvas.height=0);M.delete(E)}M.set(p,i={back:$(n,a),front:null,used:0,of:d})}return l&&!i.front&&(i.front=$(l,f)),i.used=++O,i},Q={most:2},I=(n,a)=>{var d,p;const l=n.refraction;if(!l||(d=n.blob)!=null&&d.material||V(l.blurMix??1)<1)return 0;const f=Math.max(0,l.blur??0)*Math.min(1,Math.max(.05,((p=n.tune)==null?void 0:p.frostEdge)??1))*a;return f>0?V(Math.floor(Math.log2(f*.8)-.5),0,Q.most):0},oe=(n,a,l)=>{var d,p,i;const f=n.refraction;return f.tab?!0:l||n.face||n.frame||(f.blur??0)>0||n.blob||(((d=n.droplet)==null?void 0:d.r)??0)>0||(p=n.droplets)!=null&&p.length||(f.radial??0)>0||(((i=f.bezel)==null?void 0:i.depth)??0)>0?!1:Math.max(f.blurCenter,f.blurEdge)+Math.log2(Math.max(n.unit*a/2.27,.001))<-.01},k=new Map;let _=c();if(!_.ctx)return null;const N=[],J=new Map,ne=.5,He=new Set,be=.25,Be=2;let B=document.createElement("canvas"),q=B.getContext("2d",{willReadFrequently:!0});const se=n=>{if(!q)return null;const a=Math.max(1,Math.round(n.width*be)),l=Math.max(1,Math.round(n.height*be));return(B.width<a||B.height<l)&&(B.width=Math.max(B.width,a),B.height=Math.max(B.height,l)),q.globalCompositeOperation="copy",q.imageSmoothingQuality="high",q.drawImage(n,0,0,n.width,n.height,0,0,a,l),q.getImageData(0,0,a,l).data},ue=(n,a)=>{if(n.length!==a.length)return!0;for(let l=0;l<n.length;l++)if(Math.abs(n[l]-a[l])>Be)return!0;return!1};let ae;const Z=()=>{if(ae!==void 0)return ae;ae=null;const n=o(e.FRAGMENT_SHADER,Iu),a=e.createProgram(),l=e.createFramebuffer();return!n||!a||!l?null:(e.attachShader(a,s),e.attachShader(a,n),e.bindAttribLocation(a,u,"a"),e.linkProgram(a),ae={program:a,at:null,fbo:l,sure:!1})},Ie=()=>{const n=Z();if(!n||n.sure)return!!n;if(e.getProgramParameter(n.program,e.LINK_STATUS)){e.useProgram(n.program),e.uniform1i(e.getUniformLocation(n.program,"uWas"),4),e.uniform1i(e.getUniformLocation(n.program,"uNext"),5),n.at=e.getUniformLocation(n.program,"uMix");const a={tex:null,w:0,h:0};e.activeTexture(e.TEXTURE5),x(a,1,1,!1),e.bindFramebuffer(e.FRAMEBUFFER,n.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,a.tex,0),n.sure=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;for(const l of[e.TEXTURE4,e.TEXTURE5])e.activeTexture(l),e.bindTexture(e.TEXTURE_2D,tt.front);n.sure&&(e.viewport(0,0,1,1),e.drawArrays(e.TRIANGLES,0,3)),e.deleteTexture(a.tex),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram((ct==null?void 0:ct.program)??null)}return n.sure||(ae=null),n.sure},ye=n=>{[n.pic,n.next]=[n.next,n.pic],n.since=0},j=(n,a)=>{if(!Ie())return ye(n);const l=ae;e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,n.was.tex),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,n.next.tex),e.activeTexture(e.TEXTURE2),x(n.pic,n.w,n.h,!0),e.bindFramebuffer(e.FRAMEBUFFER,l.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n.pic.tex,0),e.viewport(0,0,n.w,n.h),e.useProgram(l.program),e.uniform4f(l.at,n.dx,n.dy,a,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram((ct==null?void 0:ct.program)??null),e.generateMipmap(e.TEXTURE_2D)},Ge=400,Ye=2e3;let Te=!1,Xe=!1;const tt={back:g(!0),front:g(!1)};for(const n of[e.TEXTURE1,e.TEXTURE2,e.TEXTURE3])e.activeTexture(n),e.bindTexture(e.TEXTURE_2D,tt.front);const vn=e.createTexture();e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_2D_ARRAY,vn),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA8,1,1,3),e.activeTexture(e.TEXTURE0);const Gn=120,Ce={reach:48,after:600};e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const W={area:15e4,sigma:5,texel:2.5,most:3},me={tex:null,fbo:null,w:0,h:0,broken:!1},Se=(n,a)=>{if(me.broken)return!1;if(me.tex&&me.w>=n&&me.h>=a)return!0;const l=Math.max(me.w,n),f=Math.max(me.h,a);me.tex&&e.deleteTexture(me.tex),me.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,me.tex),h(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,l,f);const d=!me.fbo;return me.fbo??(me.fbo=e.createFramebuffer()),e.bindFramebuffer(e.FRAMEBUFFER,me.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,me.tex,0),d&&(me.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE),e.bindFramebuffer(e.FRAMEBUFFER,null),me.w=l,me.h=f,!me.broken},pe={face:1,tab:2,frame:4,bend:8,pass:16,drops:32,blob:64,near:128,lit:256},he=["FACE","TAB","FRAME","BEND","PASS","DROPS","BLOB","NEAR","LIT"],ie=511,Bt=pe.face|pe.tab|pe.frame,Bn=n=>r?n|(n&Bt?pe.face:pe.lit)|(n&pe.frame?pe.lit:0)|(n&pe.bend?pe.pass:0):n&Bt?ie:ie&~Bt,Yo=pe.drops|pe.blob|pe.near,Pt=new Map,an=new Map;let ct=null;const ya=n=>{let a=0;for(;n;n&=n-1)a++;return a},Pn=n=>{const a=Pt.get(n);if(a)return a;const l=o(e.FRAGMENT_SHADER,Xu.replace(`
`,`
${he.map((p,i)=>n&1<<i?`#define ${p}
`:"").join("")}`)),f=e.createProgram();if(!l||!f)return;e.attachShader(f,s),e.attachShader(f,l),e.bindAttribLocation(f,u,"a"),e.linkProgram(f);const d={parts:n,started:f,shader:l};return Pt.set(n,d),d},Vt=n=>!r||!!e.getProgramParameter(n,r.COMPLETION_STATUS_KHR),$t=n=>n.ready!==void 0||Vt(n.started),Ot=n=>{if(n.ready!==void 0)return n.ready;if(!e.getProgramParameter(n.started,e.LINK_STATUS))return e.isContextLost()||console.warn("[liquid-glass] shader failed to compile",[s,n.shader].map(l=>e.getShaderInfoLog(l)).join(" ")),n.ready=null;an.clear();const a=n.started;return e.useProgram(a),e.uniform1i(e.getUniformLocation(a,"uBack"),0),e.uniform1i(e.getUniformLocation(a,"uFront"),1),e.uniform1i(e.getUniformLocation(a,"uAround"),2),e.uniform1i(e.getUniformLocation(a,"uFrostPic"),3),e.uniform1i(e.getUniformLocation(a,"uKeptPic"),6),ct=n.ready={program:a,at:new Map,held:new Map,frostPassAt:e.getUniformLocation(a,"uFrostPass"),frostPassHeld:0,keptAt:e.getUniformLocation(a,"uKept"),reads:!1,origin:e.getUniformLocation(a,"uAt"),warm:!1}},bn=(n,a)=>{let l,f=1/0;for(const d of Pt.values()){if((d.parts&n)!==n||(d.parts^n)&pe.face||!a(d))continue;const p=16*ya(d.parts&~n&Yo)+ya(d.parts&~n);p<f&&([l,f]=[d,p])}return l},On=n=>{var a;return n.sync&&e.getSyncParameter(n.sync,e.SYNC_STATUS)===e.SIGNALED&&(e.deleteSync(n.sync),n.sync=null,an.clear()),n.ready===null||!!((a=n.ready)!=null&&a.warm)&&!n.sync},oo=n=>{const a=an.get(n);if(a)return a;let l=bn(n,d=>!!d.ready&&On(d))??bn(n,d=>!!d.ready);for(;!(l!=null&&l.ready)&&(l=bn(n,d=>d.ready===void 0&&Vt(d.started))??bn(n,d=>d.ready===void 0)??(Pt.has(n)?void 0:Pn(n)),!!l);)Ot(l);const f=(l==null?void 0:l.ready)??(n&Bt?oo(Bn(n&~Bt)):null);return f&&(an.set(n,f),r&&cn(n)),f},Yn=n=>{ct!==n&&(ct=n,e.useProgram(n.program))},Kn=(n,a)=>{var p,i;const l=n.refraction,f=l&&!((p=n.blob)!=null&&p.material)?Math.max(0,l.blur??0)*Math.min(1,Math.max(.05,((i=n.tune)==null?void 0:i.frostEdge)??1))*a:0,d=f>=W.sigma&&4*n.hx*n.hy*a*a>=W.area?Math.min(W.most,Math.floor(f/W.texel)):0;return d>=2?d:0},F=(n,a,l)=>{var E,T,P,U,Y,A,b;const f=n.refraction;let d=0;n.face&&(d|=pe.face),f!=null&&f.tab&&(d|=pe.tab),n.frame&&(d|=pe.frame);const p=((E=n.face)==null?void 0:E.bezel)??0,i=p>0&&(((T=n.face)==null?void 0:T.share)??1)>=1;return!(i&&((P=n.face)==null?void 0:P.kitLight)===void 0)&&!(p>0&&(((U=f==null?void 0:f.tab)==null?void 0:U.lift)??0)>0)&&(d|=pe.lit),!i&&(((f==null?void 0:f.radial)??0)>0||(((Y=f==null?void 0:f.bezel)==null?void 0:Y.depth)??0)>0)&&(d|=pe.bend),l&&(d|=pe.pass),((((A=n.droplet)==null?void 0:A.r)??0)>0||(b=n.droplets)!=null&&b.length)&&(d|=pe.drops),n.blob&&(d|=pe.blob),a&&(d|=pe.near),Bn(d)},ao=[ie,ie&~Bt],Wt=new Set;let rn=!1;const sn=[],ut={wait:100,calm:1e3,most:4e3,last:2e3,tries:30,load:3e3};let Fe=0,ro=!1;const ir=n=>!!bn(n,a=>a.ready!==null&&!(a.parts&~n&Yo)),Co=n=>{const a=Ot(n);if(a){Yn(a);for(const l of[e.TEXTURE2,e.TEXTURE1,e.TEXTURE0])e.activeTexture(l),e.bindTexture(e.TEXTURE_2D,tt.front);e.viewport(0,0,1,1),e.drawArrays(e.TRIANGLES,0,3),n.sync=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush(),a.warm=!0,an.clear()}};let Dn=0,Vn=0;const Ko=n=>{const{pointerType:a,buttons:l}=n;n.type==="pointermove"&&a==="mouse"&&!l?Vn=performance.now():Dn=performance.now()},Fo=["pointermove","pointerdown","touchmove","wheel","scroll","keydown"],so=n=>{for(const a of Fo)n?window.addEventListener(a,Ko,{passive:!0,capture:!0}):window.removeEventListener(a,Ko,{capture:!0})},ln=n=>ao.includes(n.parts);let io=0;const lo=()=>{const n=[...Pt.values()].filter(a=>{var l;return a.sync||a.ready!==null&&!((l=a.ready)!=null&&l.warm)&&(io<ut.tries||!ln(a))});return n.find(a=>a.sync)??n.find(a=>!ln(a)&&$t(a))??n.find(a=>!ln(a))??n[0]},wa=()=>r?ao.filter(n=>!Pt.has(n)):[],Dt=()=>[...ve.keys()].some(n=>n.visible);let Nn=!1;const lr=()=>{var n;return!!((n=document.getAnimations)!=null&&n.call(document).some(a=>a.playState==="running"&&a.playbackRate!==0))};let Ma,Ao=0,Lo=0,Ea=!1;const yn=()=>{if(We||Dt())return;if(Fe){if(!ro||!sn.length)return;clearTimeout(Fe)}Fe=0;const n=lo();if(n!==Ma&&([Ma,Ao]=[n,performance.now()]),Ea!==!!n&&so(Ea=!!n),!n&&!sn.length&&!wa().length)return;const a=()=>{if(Fe=0,We)return so(!1);if(Dt())return;if(document.hidden)return document.addEventListener("visibilitychange",yn,{once:!0});ae&&!ae.sure&&Vt(ae.program)&&Ie();const f=wa();if(sn.length){for(const d of sn.splice(0))ir(d)||Pn(d);e.flush()}else if(f.length&&[...Pt.values()].every($t))f.forEach(Pn),e.flush();else{const d=performance.now(),p=lo();if(p!=null&&p.sync)On(p);else if(p&&$t(p)){Lo||(Lo=d);const i=d-(ln(p)?Math.max(Dn,Vn):Dn)>ut.calm;i&&d-Ao>ut.calm&&!Sn&&!lr()?Co(p):ln(p)?io+=i?1:0:(i&&d-Ao>ut.most||!Ta()&&d-Lo<ut.load&&!Sn&&d-Dn>ut.wait)&&Co(p)}}yn()};ro=!sn.length&&!!n&&ln(n)&&!n.sync&&$t(n);const l=ut.calm+Math.max(Dn,Vn,Ao)-performance.now();Fe=window.setTimeout(()=>{ro=!1,typeof requestIdleCallback=="function"?requestIdleCallback(a,{timeout:1e3}):a()},ro?l>0?l+ut.wait:ut.last:ut.wait)},cn=n=>{!sn.includes(n)&&!ir(n)&&sn.push(n),yn()},wn=n=>Bn(n.reduce((a,l)=>a|pe[l],0)),Mn=(n=["face","tab","lit"],a=!1)=>{const l=wn(n);if(a)return cn(l);Wt.add(l),!rn&&(rn=!0,queueMicrotask(()=>{rn=!1;const f=[...Wt];if(Wt.clear(),!We){for(const d of[pe.face,0]){const p=f.filter(E=>(E&pe.face)===d),i=p.reduce((E,T)=>E|T,0);p.length&&!bn(i,E=>E.ready!==null)&&Pn(i)}Z(),e.flush(),r&&f.forEach(cn),yn()}}))},ka={most:2e4,after:5e3},ve=new Map,co=new Map;let Bo=!1,Jn=!1;const Vo=n=>{n.type==="pointerdown"&&(Bo=!0);const a=n.target;if(a instanceof Node&&[...ve.keys()].some(l=>{var f;return(f=de(l))==null?void 0:f.contains(a)})&&(Jn=!0,ke()),Bo&&!ve.size)for(const l of["pointerdown","keydown"])window.removeEventListener(l,Vo,{capture:!0})};for(const n of["pointerdown","keydown"])window.addEventListener(n,Vo,{passive:!0,capture:!0});const Ta=()=>{var n;return Bo||((n=navigator.userActivation)==null?void 0:n.hasBeenActive)!==!1},Sa=n=>{var l;if(!r||Ta()||(l=n.parts)!=null&&l.includes("frame"))return!1;const a=performance.getEntriesByType("navigation")[0];return!(a!=null&&a.loadEventEnd)||performance.now()-a.loadEventEnd<ka.after},Po=n=>bn(n,a=>!!a.ready&&On(a))??bn(n,a=>a.ready!==null),Jo=n=>{var a;return((a=ve.get(n))==null?void 0:a.need)??wn(n.parts)},fe=n=>{const a=Po(n);return!!a&&!On(a)},Ra=()=>[...ve.keys()].some(n=>n.visible&&fe(Jo(n))),qt=(n,a)=>{const l=ve.get(n);return!l||!n.visible?!1:(l.since||(l.since=a||1),!Jn&&(fe(Jo(n))||Ra())&&a-l.since<ka.most?!0:(ve.delete(n),co.set(n,l),Dt()||yn(),!1))},_r=(n,a)=>{const l=co.get(n);return!l||(co.delete(n),Jn||performance.now()-l.since>=ka.most)||(!Po(a)&&Pn(a)&&e.flush(),!fe(a)&&!Ra())?!1:(l.need=a,ve.set(n,l),n.dirty=!0,ke(),!0)},cr=({at:n,program:a},l)=>(n.has(l)||n.set(l,e.getUniformLocation(a,l)),n.get(l)??null),ft=[],un=[],uo=[],C=(n,a,l,f,d)=>{un.push(n),uo.push(l===void 0?1:f===void 0?2:d===void 0?3:4),ft.push(a,l??0,f??0,d??0)},ur=n=>{const{held:a}=n;for(let l=0;l<un.length;l++){const f=l*4,d=ft[f],p=ft[f+1],i=ft[f+2],E=ft[f+3];let T=a.get(un[l]);if(T&&T[0]===d&&T[1]===p&&T[2]===i&&T[3]===E)continue;T?[T[0],T[1],T[2],T[3]]=[d,p,i,E]:a.set(un[l],T=[d,p,i,E]);const P=cr(n,un[l]);P&&(uo[l]===1?e.uniform1f(P,d):uo[l]===2?e.uniform2f(P,d,p):uo[l]===3?e.uniform3f(P,d,p,i):e.uniform4f(P,d,p,i,E))}},Oo=new WeakMap,gt=new Set,Nt={step:256,most:2e6,side:2048,patience:12,rest:1e3,fit:64,spare:1/3},Rt=[],rt={x:0,y:0,row:0},X=[];let we=0,re=0,ge=null,xt=!1,$e=!1;const dt=n=>void(n.canvas.shows={}),ht=()=>{for(const{v:n,x:a,y:l,w:f,h:d,only:p}of Rt){delete n.canvas.settle,dt(n),n.ctx.clearRect(0,0,f,d);for(const i of p)n.ctx.drawImage(t,a+i.x,t.height-l-d+i.y,i.w,i.h,i.x,i.y,i.w,i.h)}Rt.length=0,rt.x=rt.y=rt.row=0},fn=(n,a)=>{xt||(xt=n>t.width||a>t.height),t.width!==n&&(t.width=n),t.height!==a&&(t.height=a)},Ut=(n,a=Nt.step)=>Math.ceil(n/a)*a,Un=(n,a)=>fn(Math.max(t.width,Ut(n)),Math.max(t.height,Ut(a))),dn=(n,a=1,l=t.width,f=Nt.step)=>{let d=0,p=l;for(let P=0;P<n.length;P+=2)d+=n[P]*n[P+1]*a,p=Math.max(p,n[P]);p=Ut(Math.max(p,Math.min(Nt.side,Math.sqrt(d))),f);let i=0,E=0,T=0;for(let P=0;P<n.length*a;P+=2){const U=P%n.length;i+n[U]>p&&(E+=T,i=T=0),i+=n[U],T=Math.max(T,n[U+1])}return{w:p,h:Math.min(E+T,Nt.side,Math.floor(Nt.most/p/f)*f)}},hn=()=>{const n=[...gt].filter(f=>{var d;return f.visible&&((d=Oo.get(f))==null?void 0:d.clear)===!1}).map(({canvas:f})=>({w:f.width,h:f.height,b:f.getBoundingClientRect()}));let a=[],l=0;for(;n.length;){const f=n.splice(-1);let d=0;for(const{w:p,h:i,b:E}of f){d+=p*i;for(let T=n.length;T--;){const P=n[T].b;P.left<E.right&&P.right>E.left&&P.top<E.bottom&&P.bottom>E.top&&f.push(...n.splice(T,1))}}d<=l||(l=d,a=f.flatMap(({w:p,h:i})=>[p+p%2,i+i%2]))}return a},Qo=(n,a)=>{const l=n+n%2,f=a+a%2;if(X.push(l,f),rt.x+l>t.width&&(rt.y+=rt.row,rt.x=rt.row=0),l>t.width||rt.y+f>t.height){if(Rt.length&&(ht(),++we>1&&!Te)){const{w:p,h:i}=dn(X,2);Un(p,i)}rt.x=rt.y=rt.row=0,Un(l,f)}Rt.length||e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR]);const d={x:rt.x,y:rt.y};return rt.x+=l,rt.row=Math.max(rt.row,f),d},pn=n=>{ht(),we&&n&&(ge=dn(X)),xt&&!n&&($e=!0),xt=!1,re=we?re+1:0,ge&&re>=Nt.patience&&(Un(ge.w,ge.h),ge=null),we=X.length=0};let fo=0;const Jt=()=>{var f;if(fo=0,We||Sn)return;let n=2,a=2;const l=new Set;for(const{canvas:d}of gt)n=Math.max(n,d.width),a=Math.max(a,d.height),l.add(`${d.width}x${d.height}`);if($e&&gt.size){const d=dn(hn(),1,n,Nt.fit),p=Ut(Math.max(a,d.h),Nt.fit);(!(d.w<=t.width&&p<=t.height)||d.w*p<t.width*t.height*(1-Nt.spare))&&fn(d.w,p)}else ge&&Un(ge.w,ge.h);ge=null,$e=xt=!1,(!gt.size||t.width*t.height>Nt.most&&Ut(n)*Ut(a)<=Nt.most)&&fn(Ut(n),Ut(a));for(const[d,p]of M)if(!l.has(p.of)){for(const i of[p.back,p.front])i&&(i.canvas.width=i.canvas.height=0);M.delete(d)}for(const[d,p]of k)(f=Oo.get(d))!=null&&f.clear&&(e.deleteTexture(p.back.tex),e.deleteTexture(p.front.tex),k.delete(d));for(const d of it.keys())Pe(d);for(const d of J.values())if(!d.since)for(const p of[d.was,d.next])e.deleteTexture(p.tex),p.tex=null,p.w=p.h=0;if(!gt.size){for(const d of[m.clear,m.face,_])d.canvas.width=d.canvas.height=1;B.width=B.height=1,me.tex&&e.deleteTexture(me.tex),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,tt.front),me.tex=null,me.w=me.h=0}},jt=()=>{fo||(fo=window.setTimeout(Jt,Nt.rest))},Qn=window.matchMedia("(prefers-reduced-motion: reduce)");let We=!1;const le=document.createElement("canvas");le.width=le.height=1;const ho=le.getContext("2d",{willReadFrequently:!0}),fr=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,Zo=new Map,Ca=n=>{if(!ho)return[1,1,1,1];const a=fr.test(n)&&!/currentcolor/i.test(n),l=a?Zo.get(n):void 0;if(l)return[l[0],l[1],l[2],l[3]];const f=document.createElement("span");f.style.color=n,document.body.appendChild(f);const d=getComputedStyle(f).color;f.remove(),ho.clearRect(0,0,1,1),ho.fillStyle=d,ho.fillRect(0,0,1,1);const[p,i,E,T]=ho.getImageData(0,0,1,1).data;return a&&(Zo.size>400&&Zo.clear(),Zo.set(n,[p/255,i/255,E/255,T/255])),[p/255,i/255,E/255,T/255]},Re={x:0,y:0,active:!1,moved:!1,slid:!1,mix:0},Le={x:0,y:0,over:null,id:-1},Ct=new Map;let Do=!1;const de=n=>n.canvas.parentElement,ea=n=>!!n.blob&&Math.abs(Le.x-(n.sx-n.bodyX+n.blob.x))<=n.blob.hx&&Math.abs(Le.y-(n.sy+n.blob.y))<=n.blob.hy,Fa=(n,a)=>{if((Math.abs(Le.x-a.sx)>a.hx||Math.abs(Le.y-a.sy)>a.hy)&&!ea(a))return!1;if(a.free)return!0;const l=de(n);return!!l&&Le.over instanceof Node&&l.contains(Le.over)&&!l.matches(':disabled, [data-disabled], [aria-disabled="true"]')},dr=n=>{const a=de(n);for(const[l,f]of Ct){const d=de(l);if(l!==n&&!f.free&&l.visible&&a&&d&&d!==a&&a.contains(d)&&Fa(l,f))return!1}return!0},hr=n=>{var l,f;const a=Ct.get(n);return!a||n.follows||a.free||a.lent||a.press||a.key||Re.mix>0||(l=J.get(n))!=null&&l.due?!1:!(Le.over instanceof Node&&((f=de(n))!=null&&f.contains(Le.over)))},pr=(n,a,l)=>{const f=Ct.get(n);if(!f)return!1;const d=f.press||f.key,p=d?Wn.press:0;if(l){const i=f.glow.x!==p;return f.glow.x=p,f.glow.v=0,i}return An(f.glow,p,d?{omega:2*Math.PI/Math.max(Wn.rise,.01),zeta:V(1-Wn.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(Wn.fade,.01),zeta:1},a)},Ze=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",Ht=new Map,Qt=(n,a=!1)=>{if(a)return{...Qt(n),...Du};if(n<=0)return er;if(n>=1)return bs;const l={...er};for(const f of Object.keys(l))l[f]=at(er[f],bs[f],n);return l},pt=(n,a,l,f,d,p=!1,i=!1)=>{const E=de(n);if(!E)return null;let T=Ht.get(n);T||Ht.set(n,T={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});const P=E.getBoundingClientRect();T.glow.x<.08&&(T.spread.x=T.spread.v=0),T.x=a===void 0?0:V(a-(P.left+P.width/2),-P.width/2,P.width/2),T.y=l===void 0?0:V(l-(P.top+P.height/2),-P.height/2,P.height/2),T.choice=!!f,T.halo=p,T.brief=i,T.height=(f??d??E).offsetHeight,T.small=f?0:1-Hn(2,2.4,(d??E).offsetWidth/Math.max(T.height,1));const U=Qt(T.small,T.brief),Y=n.button===!0?1:n.flash??1;return T.level=Math.min(Math.max(T.glow.x,0)+(f?U.select:Y),U.stack*Y),T.hold=U.hold,ke(),T},Ir=(n,a,l)=>{const f=Ht.get(n);if(!f)return!1;if(l){const P=f.glow.x!==0;return f.glow.x=f.glow.v=f.spread.x=f.spread.v=f.hold=0,P}const d=f.by!==-1||f.key||f.hold>0,p=f.hold>0;f.hold=Math.max(0,f.hold-a);const i=Qt(f.small,f.brief),E=An(f.glow,d?f.level:0,{omega:d?i.riseSpeed:i.fadeSpeed,zeta:1},a),T=An(f.spread,d||f.glow.x>.004?1:0,{omega:i.spreadSpeed,zeta:1},a);return p||E||T&&f.glow.x>.004},ta=n=>{const a=Ht.get(n);if(!a||a.glow.x<=.004)return;const l=Qt(a.small,a.brief),f=Math.max(.5,n.grow??1),d=V(a.spread.x),p=a.choice?l.selectReach+l.selectSpread*d:l.reach+l.spread*d;return{x:a.x/f,y:a.y/f,r:a.height*p,amount:Math.max(0,a.glow.x)*l.amount,blob:1,halo:a.halo?{around:"body",amount:l.halo}:void 0}},Zt=new Map,na=n=>{let a=Zt.get(n);return a||Zt.set(n,a={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),a},po=(n,a)=>{const l=n.getBoundingClientRect();return{x:l.left+l.width/2-a.x.x,y:l.top+l.height/2-a.y.x}},mo=(n,a)=>{a.by=null,n.held=!1},mr=(n,a,l)=>{const f=Zt.get(n);if(!f&&n.grow===void 0)return!1;const d=de(n);if(!d)return!1;const p=f??na(n);p.by&&n.pull!==!0&&mo(n,p);let i=1,E=1,T=!1;if(l)p.x.x=p.x.v=p.y.x=p.y.v=p.driftX=p.driftY=0;else if(p.by||p.x.x!==0||p.y.x!==0||p.x.v!==0||p.y.v!==0||p.driftX!==0||p.driftY!==0){const Ue=Math.max(d.offsetWidth,1),Ke=Math.max(d.offsetHeight,1),Ve=Math.max(Ue,Ke),qe=Ve<=Qe.smallUntil;let kt=0,Tt=0;const Ne=p.by;if(Ne){const L=po(d,p),$n=qe?Ne.nowX-Ne.x-(L.x-Ne.cx):Ne.nowX-V(Ne.nowX,L.x-Ue/2,L.x+Ue/2),la=qe?Ne.nowY-Ne.y-(L.y-Ne.cy):Ne.nowY-V(Ne.nowY,L.y-Ke/2,L.y+Ke/2),vo=qe?Qe.smallReach+Qe.smallReachPerPx*Ve:Math.min(Qe.reachMax,Qe.reach+Qe.reachPerPx*Ve);kt=Pi($n,vo,Qe.resistance),Tt=Pi(la,vo,Qe.resistance),a>0&&(p.driftX+=((L.x-Ne.lastX)/a-p.driftX)*Math.min(1,a*Qe.driftIn),p.driftY+=((L.y-Ne.lastY)/a-p.driftY)*Math.min(1,a*Qe.driftIn)),Ne.lastX=L.x,Ne.lastY=L.y}else p.driftX=Math.abs(p.driftX)<1?0:p.driftX*Math.exp(-a*Qe.driftOut),p.driftY=Math.abs(p.driftY)<1?0:p.driftY*Math.exp(-a*Qe.driftOut);const nt=Ne?{omega:2*Math.PI/(Qe.follow+Qe.followPerPx*Ne.size),zeta:1}:{omega:2*Math.PI/Qe.release,zeta:1-Qe.releaseBounce},Je=An(p.x,kt,nt,a),gn=An(p.y,Tt,nt,a),St=qe?Qe.smallStretchMax:Qe.stretchMax,ia=(L,$n,la)=>Math.min(St,Qe.stretch*Math.abs(L.x)/$n+Qe.stretchPerSpeed*Math.abs(L.v)+Qe.stretchPerDrift*Math.abs(la)),Io=ia(p.x,Ue,p.driftX),Xt=ia(p.y,Ke,p.driftY);i=(1+Io)/Math.sqrt(1+Xt),E=(1+Xt)/Math.sqrt(1+Io),T=!!Ne||Je||gn||p.driftX!==0||p.driftY!==0}const P=Math.abs(p.x.x)>.01||Math.abs(p.y.x)>.01,U=`${p.x.x.toFixed(3)}px`,Y=`${p.y.x.toFixed(3)}px`,A=P?p.own?`calc(${p.own[0]} + ${U}) calc(${p.own[1]??"0px"} + ${Y})`:`${U} ${Y}`:"",b=n.grow??1,H=Math.abs(i-1)<1e-4&&Math.abs(E-1)<1e-4,z=H?b===1?"":b.toFixed(4):`${(b*i).toFixed(5)} ${(b*E).toFixed(5)}`;(A!==p.moved||z!==p.scaled)&&(T=!0),A!==p.moved&&(d.style.translate=p.moved=A),z!==p.scaled&&(d.style.scale=p.scaled=z);const K=n.pulled??(n.pulled={x:0,y:0,sx:1,sy:1});return K.x=P?p.x.x:0,K.y=P?p.y.x:0,K.sx=H?1:i,K.sy=H?1:E,T},No=n=>{var i;const a=Re.x-n.screenX,l=Re.y-n.screenY,f=Math.hypot(a,l),d=n.cursorLight||(i=n.face)!=null&&i.follow?Re.mix:0;return{aim:d>0&&f>.5?Math.round(Math.atan2(l,a)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:d}},Aa=(n,a)=>{const l=a.pointerLight!==!1?V(n.glow.x):0;if(l<=0)return null;const f=.2126*a.surface[0]+.7152*a.surface[1]+.0722*a.surface[2],d=n.onBlob&&n.blob?Math.max(n.blob.hx,n.blob.hy):Math.max(a.hx,a.hy),p=V(Wn.size*2*d,Wn.sizeMin,Math.max(Wn.sizeMin,Wn.sizeMax));return[n.x,n.y,p,l*V(at(Wn.strengthDark,Wn.strength,Hn(.25,.6,f)))]},oa=4,D=Array.from({length:oa},(n,a)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(l=>`${l}[${a}]`)),Xr=Array.from({length:oa},(n,a)=>`uNearPair[${a}]`),En=D[0].length*4+2,aa=n=>{var a,l;return n.refraction?n.strength*Math.max(0,((a=n.tune)==null?void 0:a.mirror)??1)*V((1-(((l=n.face)==null?void 0:l.kitLight)??n.refraction.frost))/.4):0},$r=n=>{const a=n.reflection?V(n.reflection.height*xe.reach,xe.reachMin,Math.max(xe.reachMin,xe.reachMax)):0;return{deep:Math.max(.01,xe.depth)*Math.max(1,Math.min(n.hx,n.hy,a||1/0)),reach:aa(n)>0&&n.reflection?a:0,soft:Math.max(0,xe.soft)*a}},La=28,Ba=new Set,mn=new Map;let Pa=new Set,ra=!1;const gr=(n,a)=>{const l=de(n);if(!l||!a||a.width<2||a.height<2)return null;const f=a.scale&&a.scale>0?a.scale:1,d=Math.max(0,Math.min(a.radius,a.hx-.5,a.hy-.5)),p=a.refraction?(a.band??0)*a.unit:0;return{v:n,m:a,host:l,g:f,sx:a.screenX,sy:a.screenY,x:a.screenX+a.bodyX*f,y:a.screenY,hx:Math.max(a.hx,.5*a.unit)*f,hy:Math.max(a.hy,.5*a.unit)*f,r:d*f,fr:Math.min(Math.max(d,p),Math.max(0,Math.min(a.hx,a.hy)-.5))*f,rest:Qa*a.unit*f,du:a.unit*f}},Oa=n=>n.dialog===void 0?n.dialog=n.host.closest('dialog, [role="dialog"], [role="alertdialog"]'):n.dialog,Da=n=>Number.parseInt(getComputedStyle(n).zIndex)||0,xr=(n,a,l,f,d)=>{const p=1/n.du,i=a.m,E=i.refraction,T=i.border?Math.max(0,i.borderWidth??1):0,P=i.border??i.color;d.push((a.x-n.sx)*p,(a.y-n.sy)*p,a.hx*p,a.hy*p),d.push(a.r*p,a.fr*p,Math.max(l*p,.001),Math.max(i.bevel,2)*a.du*p),d.push(i.color[0],i.color[1],i.color[2],E?V(E.frost):0),d.push(P[0],P[1],P[2],T>0?V(i.borderAlpha??1):0),d.push(((E==null?void 0:E.refract)??0)*a.du*p,E?1:0,T*a.g*p,No(i).aim),d.push(i.shadow*i.strength,i.shadowSoftness*a.du*p,i.shadowOffset*a.du*p,a.du*p);const U=$r(i),Y=aa(n.m);d.push(U.deep*a.g*p,U.reach*a.g*p,U.soft*a.g*p,Y>0?aa(i)/Y:0);const A=i.glow??ta(a.v);A?d.push((a.sx+A.x*a.g-n.sx)*p,(a.sy+A.y*a.g-n.sy)*p,A.r*a.g*p,Math.max(0,A.amount)):d.push(0,0,1,0);const b=Ct.get(a.v),H=b?Aa(b,i):null;H?d.push((a.sx+H[0]*a.g-n.sx)*p,(a.sy+H[1]*a.g-n.sy)*p,H[2]*a.g*p,H[3]):d.push(0,0,1,0);const[z,K]=[Da(n.host),Da(a.host)];d.push((z!==K?K>z:n.host.compareDocumentPosition(a.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,f)},vr=n=>{const a=[],l=new Set;for(const i of gt){if(i.button!==!0||!i.visible)continue;l.add(i);let E=n.get(i);E===void 0&&n.set(i,E=i.lens(!1));const T=gr(i,E);T&&a.push(T)}Pa=l;const f=new Set,d=new Set,p=new Set;for(const i of a){const E=[];for(const b of a){if(b===i)continue;const H=Nl(Math.min(i.rest,b.rest));if(H<=0)continue;const z=Math.max(Math.abs(b.x-i.x)-i.hx-b.hx,Math.abs(b.y-i.y)-i.hy-b.hy);if(z>=Math.max(H,La)||Oa(i)!==Oa(b)||i.host.contains(b.host)||b.host.contains(i.host))continue;if(z<La){const Ue=F(i.m,!0,!1);Ba.has(Ue)||(Ba.add(Ue),cn(Ue))}const K=H*(1-Hn(.5,1,z/H));K>.05&&E.push({b,gap:z,k:K,join:(1-Hn(H/4,H/2,z))*V(ko.light)})}E.sort((b,H)=>b.gap-H.gap);const T=E.length?ve.get(i.v):void 0;T&&(T.need=F(i.m,!0,Kn(i.m,Math.min(window.devicePixelRatio||1,2))>0),!Po(T.need)&&Pn(T.need)&&e.flush());const P=[],U=[];for(const{b,k:H,join:z}of E.slice(0,oa))xr(i,b,H,z,P),U.push(b.host);const Y=mn.get(i.v);(((Y==null?void 0:Y.length)??0)!==P.length||P.some((b,H)=>b!==Y[H]))&&f.add(i.v),P.length?(mn.set(i.v,P),p.add(i.v)):mn.delete(i.v);const A=i.v.near??[];(A.length!==U.length||U.some(b=>!A.includes(b)))&&(i.v.near=U.length?U:void 0,d.add(i.v))}for(const i of[...mn.keys()])p.has(i)||(mn.delete(i),f.add(i));return{changed:f,regrouped:d}},Me={grain:32,most:.85},en=(n,a,l,f,d,p)=>{var qe,kt;const i=a.refraction;if(!(i!=null&&i.part)||p||i.tab||(i.blur??0)>0||(i.radial??0)>0||i.bezel&&i.bezel.depth>0||i.magnify<=-1||a.blob||a.droplet&&a.droplet.r>0||(qe=a.droplets)!=null&&qe.length||n.button===!0&&ko.on&&((kt=mn.get(n))!=null&&kt.length))return null;const E=a.unit,T=i.magnify>=0?1:1/(1+i.magnify),P=Math.max(a.hx,E/2)+2,U=Math.max(a.hy,E/2)+2;let Y=Math.abs(i.refract)*(1+.35*Math.abs(i.dispersion))*E;const A=Math.log2(Math.max(E*l/2.27,.001));let b=Math.max(i.blurCenter,i.blurEdge)+A;if(a.face){const Tt=Math.max(0,a.face.frost??0);Y=Math.max(Y,Math.max(16,Math.min(P,U)/2)+2.5*Tt),b=Math.max(b,Math.log2(Math.max(Tt*.8*l,1))-.5,Math.max(A,0)+1.4)}const H=2**(Math.ceil(Math.max(b,0))+2)+4,z=(Tt,Ne,nt)=>{const Je=Math.max(0,Math.floor(V(Tt*l,0,nt)-H)),gn=Math.min(nt,Math.ceil(V(Ne*l,0,nt)+H)),St=Math.min(nt,Math.ceil((gn-Je)/Me.grain)*Me.grain);return[Math.max(0,Math.min(Je,nt-St)),St]},[K,Ue]=z(a.cx+Math.min(0,T*(a.bodyX-P))-Y,a.cx+Math.max(0,T*(a.bodyX+P))+Y,f),[Ke,Ve]=z(a.cy-T*U-Y,a.cy+T*U+Y,d);return Ue*Ve<Me.most*f*d?{x:K,y:Ke,w:Ue,h:Ve}:null},st=(n,a)=>!n||!!a&&n.x<=a.x&&n.y<=a.y&&n.x+n.w>=a.x+a.w&&n.y+n.h>=a.y+a.h,yt={pad:3,most:.85},tn=(n,a,l,f,d,p)=>{var Ve;if(d||p||n.blob||n.droplet&&n.droplet.r>0||(Ve=n.droplets)!=null&&Ve.length)return null;const i=n.unit,E=Math.max(n.hx/i,.5),T=Math.max(n.hy/i,.5);let P=E,U=T,Y=T;if(n.face){const qe=(2.6*n.face.shadow.sigma+n.face.shadow.y+3)/i;P=E+qe,U=T+qe,Y=T+qe}if((!n.face||(n.face.share??1)<1)&&n.shadow*n.strength>0){const qe=n.shadowSoftness,kt=n.shadowOffset;if(!(qe>0)||!Number.isFinite(kt))return null;P=Math.max(P,E+1.5*qe),U=Math.max(U,T+Math.max(0,qe-kt,1.5*qe-1.6*kt)),Y=Math.max(Y,T+Math.max(0,qe+kt,1.5*qe+1.6*kt))}const A=i*a,b=(n.cx+n.bodyX)/i,H=n.cy/i,z=Math.max(0,Math.floor((b-P)*A)-yt.pad),K=Math.min(l,Math.ceil((b+P)*A)+yt.pad),Ue=Math.max(0,Math.floor((H-U)*A)-yt.pad),Ke=Math.min(f,Math.ceil((H+Y)*A)+yt.pad);return K>z&&Ke>Ue&&(K-z)*(Ke-Ue)<yt.most*l*f?{x:z,y:Ue,w:K-z,h:Ke-Ue}:null},kn=(n,a,l)=>{const f=(d,p,i)=>V(Math.round(d*l),p,p+i);return n.map(d=>{const p=f(d.x,a.x,a.w),i=f(d.y,a.y,a.h);return{x:p,y:i,w:f(d.x+d.w,a.x,a.w)-p,h:f(d.y+d.h,a.y,a.h)-i}}).filter(d=>d.w>0&&d.h>0)},zt={after:3,most:25e5},it=new Map,wt=e.createFramebuffer(),ee=new Set(["uFaceAim","uLightDir","uLightMix","uGlow","uGlowHalo","uGlowBlob","uLight","uAroundBox","uAroundScale","uReach",...D.flatMap(n=>n.filter(a=>/Glow|Light/.test(a)))]),Tn=new Set([...D.flatMap(n=>n.filter(a=>/Look/.test(a)))]),Mt=n=>{if(n.length!==ft.length)return!1;for(let a=0;a<un.length;a++){const l=a*4;if(!(n[l]===ft[l]&&n[l+1]===ft[l+1]&&n[l+2]===ft[l+2]&&(n[l+3]===ft[l+3]||Tn.has(un[a])))&&!ee.has(un[a]))return!1}return!0},Pe=n=>{const a=it.get(n);a&&(e.bindFramebuffer(e.FRAMEBUFFER,wt),e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,null,0,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_2D_ARRAY,vn),e.deleteTexture(a.tex),it.delete(n))},Ft=(n,a,l,f,d,p)=>{var K,Ue;const i=p>0||!!a.blob||(((K=a.droplet)==null?void 0:K.r)??0)>0||!!((Ue=a.droplets)!=null&&Ue.length),E=Math.max(a.hx,a.unit/2),T=Math.max(a.hy,a.unit/2),P=Ke=>Math.max(0,2*Math.floor(Ke/2)-2),U=i?0:P((a.cx+a.bodyX-E)*l),Y=i?0:P(d-(a.cy+T)*l),A=(i?f:Math.min(f,Math.ceil((a.cx+a.bodyX+E)*l)+2))-U,b=(i?d:Math.min(d,Math.ceil(d-(a.cy-T)*l)+2))-Y;if(!(A>0&&b>0))return;let H=it.get(n);if(H&&(H.w!==A||H.h!==b))Pe(n);else if(H)return H.x=U,H.y=Y,H;let z=A*b;for(const Ke of it.values())z+=Ke.w*Ke.h;if(!(z>zt.most))return H={tex:e.createTexture(),x:U,y:Y,w:A,h:b,colours:0},e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_2D_ARRAY,H.tex),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA8,A,b,3),it.set(n,H),H},_t=(n,a,l,f,d=!1,p=!1)=>{var Hs,Gs,Ys,Ks,Vs,Js,Qs,Zs,ei,ti,ni,oi,ai,ri,si,ii,li,ci,ui,fi,di,hi;if(We)return;n.canvas.settle&&ht();const i=f!==void 0?f:n.lens(a);let E=Oo.get(n);if(E||Oo.set(n,E={sent:[],box:"",still:0}),!i||i.width<2||i.height<2){E.clear||(dt(n),n.ctx.clearRect(0,0,n.canvas.width,n.canvas.height)),E.clear=!0,E.sent.length=0;return}if(!n.parts&&!Jn&&Dt())return Jn=n.dirty=!0,ke();const T=Math.min(window.devicePixelRatio||1,2);if(co.has(n)&&_r(n,F(i,n.button===!0&&!!((Hs=mn.get(n))!=null&&Hs.length),Kn(i,T)>0)))return;const P=`${i.left}|${i.top}|${i.width}|${i.height}`;if(P!==E.box){E.box=P;const w=n.canvas.style;w.left=`${i.left}px`,w.top=`${i.top}px`,w.width=`${i.width}px`,w.height=`${i.height}px`}const U=Math.max(2,Math.round(i.width*T)),Y=Math.max(2,Math.round(i.height*T));(n.canvas.width!==U||n.canvas.height!==Y)&&(dt(n),n.canvas.width=U,n.canvas.height=Y,E.sent.length=0);const A=i.unit,b=i.refraction;let H=!0,z,K,Ue=!1;const Ke=!!b&&b.front!==!1&&b.paint.length>1,Ve=I(i,T),qe=b!=null&&b.part?en(n,i,T,U,Y,Ve):null;if(b){z=k.get(n),z||k.set(n,z={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,levels:!1,near:-1/0});const w=performance.now(),Ae=z.w===U&&z.h===Y&&z.skip===Ve,bt=st(z.held,qe);Re.active&&Math.abs(Re.x-i.screenX)<=i.width/2+Ce.reach&&Math.abs(Re.y-i.screenY)<=i.height/2+Ce.reach&&(z.near=w);const Yt=p&&w-z.near>Ce.after;if(H=!l&&Ae&&bt&&(d||Yt||w-z.at<Gn),!H){const Cn=Ve?Math.max(2,Math.ceil(U/2**Ve)):U,Fn=Ve?Math.max(2,Math.ceil(Y/2**Ve)):Y,ot=G(Cn,Fn,Ke?U:0,Ke?Y:0,`${U}x${Y}`);ot.back.ctx.setTransform(1,0,0,1,0,0),ot.back.ctx.clearRect(0,0,Cn,Fn),Ve?ot.back.ctx.setTransform(Cn/i.width,0,0,Fn/i.height,0,0):ot.back.ctx.setTransform(T,0,0,T,0,0),Ke&&ot.front&&(ot.front.ctx.setTransform(1,0,0,1,0,0),ot.front.ctx.clearRect(0,0,U,Y),ot.front.ctx.setTransform(T,0,0,T,0,0));const Ia=Ae&&bt&&(!Ke||!!z.front.tex&&z.front.w===U&&z.front.h===Y),qo=b.paint(ot.back.ctx,(ot.front??y).ctx,Ia);H=(qo===!1||qo==="same")&&Ae&&bt,qo==="same"&&(z.at=w),H||(K=ot,Ue=Ke&&!(Ia&&qo==="back"),z.w=U,z.h=Y,z.skip=Ve,z.at=w)}}ft.length=un.length=uo.length=0;const kt=b?V((1-(((Gs=i.face)==null?void 0:Gs.kitLight)??b.frost))/.4):0,Tt=i.strength*Math.max(0,((Ys=i.tune)==null?void 0:Ys.mirror)??1)*kt,Ne=!!i.face&&i.face.kitLight===void 0,nt=Ne||Tt>.001?i.reflection:void 0;if(a&&i.reflection&&!nt){const w=J.get(n);w&&(w.due=!0)}let Je,gn=!1,St,ia=-1;if(nt){let w=J.get(n);w||(Z(),J.set(n,w={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),St=w;const Ae=w,bt=V(nt.height*xe.reach,Ne?Bi:xe.reachMin,Math.max(xe.reachMin,xe.reachMax,Ne?Bi:0)),Yt=Math.max(2,Math.ceil((i.width+2*bt)*ne)),Cn=Math.max(2,Math.ceil((i.height+2*bt)*ne)),Fn=performance.now();if((a||nt.live&&l||w.w!==Yt||w.h!==Cn||w.reach!==bt)&&(w.due=!0),!(w.due&&w.w&&n.around==="moving"&&!nt.live)){if(w.due&&w.w&&Te&&!nt.live&&Fn-w.at<Ye)w.busy=!0;else if(w.due&&w.w&&Fn-w.at<Ge)w.timer||(w.timer=window.setTimeout(()=>{Ae.timer=0,J.get(n)===Ae&&(n.repaint=!0,ke())},Ge-(Fn-w.at)));else if(w.due){w.due=!1,(_.canvas.width!==Yt||_.canvas.height!==Cn)&&(_.canvas.width=Yt,_.canvas.height=Cn);const ot=_.ctx;ot.setTransform(1,0,0,1,0,0),ot.clearRect(0,0,Yt,Cn),ot.setTransform(ne,0,0,ne,bt*ne,bt*ne),nt.paint(ot,bt),Je=w,w.since&&Fn-w.since>=w.over&&ye(w);const Ia=Math.max(0,nt.live?Math.min(xe.fade,Ge):xe.fade),qo=w.pic.tex!==null&&w.w===Yt&&w.h===Cn&&w.reach===bt,Hr=Ia>0?se(_.canvas):null;qo&&Hr&&w.glance&&ue(Hr,w.glance)&&Z()?(gn=!0,w.since=Fn,w.over=Ia,w.even=!!nt.live,w.dx=(i.left-w.left)*ne/Yt,w.dy=-(i.top-w.top)*ne/Cn):qo||(w.since=0),w.glance=Hr,w.w=Yt,w.h=Cn,w.at=Fn,w.left=i.left,w.top=i.top,w.reach=bt,N.push(w),H=!1}}if(w.since){H=!1;const ot=(Fn-w.since)/w.over;ia=ot>=1?1:w.even?ot:.5-.5*Math.cos(Math.PI*ot),ot<1&&He.add(n)}C("uAroundBox",(w.left-i.left-w.reach)/A,(w.top-i.top-w.reach)/A,w.w/ne/A,w.h/ne/A),C("uAroundScale",ne*A),C("uReach",bt/A)}else C("uAroundBox",0,0,1,1),C("uAroundScale",1),C("uReach",0);C("uTextured",b?1:0),C("uRefract",(b==null?void 0:b.refract)??0),C("uMag",(b==null?void 0:b.magnify)??0),C("uDisp",(b==null?void 0:b.dispersion)??0),C("uBlurCenter",(b==null?void 0:b.blurCenter)??0),C("uBlurEdge",(b==null?void 0:b.blurEdge)??0),C("uBlurShift",Math.log2(Math.max(A*T/2.27,.001))),C("uFrost",(b==null?void 0:b.frost)??0),C("uBackSkip",Ve),C("uFrostBlur",Math.max(0,(b==null?void 0:b.blur)??0)/A),C("uFrostMix",V((b==null?void 0:b.blurMix)??1));const Io=Math.max(0,(b==null?void 0:b.radial)??0);C("uRadial",Io&&Io*window.innerWidth/A,Io&&Io*window.innerHeight/A);const Xt=b!=null&&b.bezel&&b.bezel.depth>0?b.bezel:void 0;C("uBezel",Xt?Xt.depth/A:0,Xt?Xt.bend/A:0,Xt?V(Xt.zoom??1,.25,8):1,Xt?Math.max(0,Xt.split??0):0),C("uBezelShine",Xt?V(Xt.shine??0):0);const L=i.face;if(L||b!=null&&b.tab||i.frame){const w=i.frame;C("uFrame",(w==null?void 0:w.shine)??0,(w==null?void 0:w.sheen)??0,(w==null?void 0:w.hairline)??0,(w==null?void 0:w.hairlineCap)??0),C("uFrameOn",V((w==null?void 0:w.body)??0),w?1:0),C("uTab",((Ks=b==null?void 0:b.tab)==null?void 0:Ks.lift)??0,((Vs=b==null?void 0:b.tab)==null?void 0:Vs.size)??0,((Js=b==null?void 0:b.tab)==null?void 0:Js.zoom)??1,(Qs=b==null?void 0:b.tab)!=null&&Qs.dark?1:0),C("uFace",(L==null?void 0:L.lift)??0,(L==null?void 0:L.gain)??0,(L==null?void 0:L.curve)??0,(L==null?void 0:L.saturation)??0),C("uFaceBend",(L==null?void 0:L.bezel)??0,(L==null?void 0:L.pull)??0,V((L==null?void 0:L.dim)??0),(L==null?void 0:L.gamma)??1),C("uFaceLight",(L==null?void 0:L.shine)??0,(L==null?void 0:L.sheen)??0,(L==null?void 0:L.hairline)??0,(L==null?void 0:L.hairlineCap)??0),C("uFaceMore",V((L==null?void 0:L.share)??1),Math.max(0,(L==null?void 0:L.frost)??(b==null?void 0:b.blur)??0)/A,Math.max(1,(L==null?void 0:L.spread)??3)/A);const Ae=L==null?void 0:L.tint;C("uFaceTint",(Ae==null?void 0:Ae.color[0])??0,(Ae==null?void 0:Ae.color[1])??0,(Ae==null?void 0:Ae.color[2])??0,V((Ae==null?void 0:Ae.alpha)??0)),C("uFaceMade",(L==null?void 0:L.split)??0,L!=null&&L.squircle?1:V((w==null?void 0:w.body)??0)),C("uFaceAim",(L==null?void 0:L.kitLight)!==void 0?-1:((L==null?void 0:L.follow)??0)*No(i).mix),C("uFaceCast",(L==null?void 0:L.shadow.y)??0,(L==null?void 0:L.shadow.sigma)??1,(L==null?void 0:L.shadow.alpha)??0,((Zs=b==null?void 0:b.tab)==null?void 0:Zs.px)??1)}C("uCssPx",1/A),C("uSize",U,Y),C("uRoom",Math.max(0,((ei=i.room)==null?void 0:ei.x)??0)*T,Math.max(0,((ti=i.room)==null?void 0:ti.top)??0)*T),C("uUnit",A*T),C("uDevicePx",1/(A*T)),C("uCenter",i.cx/A,i.cy/A),C("uHalf",Math.max(i.hx/A,.5),Math.max(i.hy/A,.5));const $n=Math.max(0,Math.min(i.radius,i.hx-.5,i.hy-.5)/A);C("uRadius",$n);const la=b?Xt?Xt.depth/A:i.band??0:0;C("uBand",la);const vo=w=>Math.min(Math.max(w,la),Math.max(0,(Math.min(i.hx,i.hy)-.5)/A));C("uFieldRadius",vo($n));const[Ps,Os,Ds,Ns]=i.corners?i.corners.map(w=>Math.max(0,Math.min(w,i.hx-.5,i.hy-.5)/A)):[$n,$n,$n,$n];C("uCorners",Ps,Os,Ds,Ns),C("uFieldCorners",vo(Ps),vo(Os),vo(Ds),vo(Ns)),C("uBodyX",i.bodyX/A),C("uDrop",(((ni=i.droplet)==null?void 0:ni.x)??0)/A,(((oi=i.droplet)==null?void 0:oi.r)??0)/A,(((ai=i.droplet)==null?void 0:ai.k)??0)/A);const ca=i.droplets,Us=ca?Math.min(Di.length,ca.length):0;C("uDropCount",Us);for(let w=0;w<Us;w++)C(Di[w],ca[w].x/A,ca[w].y/A,ca[w].r/A,ca[w].k/A);const ce=i.blob;C("uBlob",((ce==null?void 0:ce.x)??0)/A,((ce==null?void 0:ce.y)??0)/A,((ce==null?void 0:ce.hx)??0)/A,((ce==null?void 0:ce.hy)??0)/A),C("uBlobShape",((ce==null?void 0:ce.r)??0)/A,((ce==null?void 0:ce.k)??0)/A),C("uBlobNeck",(((ri=ce==null?void 0:ce.neck)==null?void 0:ri.x)??0)/A,(((si=ce==null?void 0:ce.neck)==null?void 0:si.w)??0)/A),C("uBlobFade",((ii=ce==null?void 0:ce.fade)==null?void 0:ii.amount)??0,((li=ce==null?void 0:ce.fade)==null?void 0:li.reach)??.5);const De=ce==null?void 0:ce.material;C("uBlobMat",V((De==null?void 0:De.frost)??0),Math.max(0,(De==null?void 0:De.blur)??0)/A,Math.max(.05,(De==null?void 0:De.bendCurve)??1.6),.35*Math.max(.05,(De==null?void 0:De.bendDepth)??1)),C("uBlobLine",Math.max(0,(De==null?void 0:De.borderWidth)??0)/A,V((De==null?void 0:De.borderAlpha)??0),De?1:0,V((De==null?void 0:De.borderShade)??1));const Wr=(De==null?void 0:De.color)??i.color;C("uBlobLook",Wr[0],Wr[1],Wr[2],Math.max(0,(De==null?void 0:De.saturation)??((ci=i.tune)==null?void 0:ci.saturation)??1)),C("uBevel",Math.max(i.bevel,2));const Rn=i.tune??{};C("uRim",.55*i.strength*(Rn.rim??1)),C("uCaustic",.08*i.strength*(Rn.caustic??1)),C("uInner",.1*i.strength*(Rn.inner??1)),C("uTopRefl",.3*i.strength*(Rn.reflection??1)),C("uTopBase",.02*i.strength*(Rn.reflection??1)),C("uRimWidth",Math.max(.05,Rn.rimWidth??1)),C("uFresnel",.02*(Rn.fresnel??1));const zs=i.reflection?V(i.reflection.height*xe.reach,xe.reachMin,Math.max(xe.reachMin,xe.reachMax)):0,Gl=Math.max(.01,xe.depth)*Math.max(1,Math.min(i.hx,i.hy,zs||1/0))/A;C("uMirror",V(xe.line)*Tt,xe.band*Tt,Gl,V(xe.dim)),C("uSoft",Math.max(0,xe.soft)*zs/A);const qr=Math.max(xe.near+xe.mid+xe.far,.001);C("uSeen",xe.near/qr,xe.mid/qr,xe.far/qr,Math.max(0,xe.gain)),C("uBounce",Math.max(0,xe.bounce),V(xe.tint)*kt),C("uFall",Math.max(.05,xe.fall)),C("uUnder",Math.max(0,xe.under),Math.max(xe.under+.001,xe.underFull)),C("uBendCurve",Math.max(.05,Rn.bendCurve??1.6)),C("uEdgeBand",.35*Math.max(.05,Rn.bendDepth??1)),C("uSaturation",Math.max(0,Rn.saturation??1)),C("uFrostEdge",Math.max(.05,Rn.frostEdge??1)),C("uShadow",i.shadow*i.strength),C("uShadowSoft",i.shadowSoftness),C("uShadowOffset",i.shadowOffset),C("uShadowFlush",i.shadowFlush?1:0),C("uSurface",...i.surface),C("uColor",...i.color),C("uEdgeClear",i.edgeClear),C("uBorder",...i.border??i.color);const jr=i.outline&&i.outline.alpha>0?Math.max(0,i.outline.width):0;C("uBorderWidth",i.border?(Math.max(0,i.borderWidth??1)+jr)/A:0),C("uOutline",...((ui=i.outline)==null?void 0:ui.color)??i.color,jr?V(i.outline.alpha):0),C("uOutlineWidth",jr/A),C("uBorderAlpha",V(i.borderAlpha??1));const{aim:_s,mix:Yl}=No(i);C("uLightDir",Math.cos(_s),Math.sin(_s)),C("uLightMix",Yl);const je=i.glow??ta(n);C("uGlow",((je==null?void 0:je.x)??0)/A,((je==null?void 0:je.y)??0)/A,((je==null?void 0:je.r)??0)/A,Math.max(0,(je==null?void 0:je.amount)??0)),C("uGlowHalo",je!=null&&je.halo?je.halo.around==="blob"&&ce?2:1:0,V(((fi=je==null?void 0:je.halo)==null?void 0:fi.amount)??0)),C("uGlowBlob",V((je==null?void 0:je.blob)??1));let ze=Ct.get(n);const bo=i.lightOf&&i.lightOf!==n?Ct.get(i.lightOf):void 0;if(ze&&(ze.lent=!!bo),bo)ze={...bo,x:bo.x+bo.sx-bo.bodyX-i.screenX,y:bo.y+bo.sy-i.screenY};else if(i.pointerLight!==!1){if(!ze){const Ae=de(n);ze={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!Ae&&getComputedStyle(Ae).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1,lent:!1},Ct.set(n,ze)}ze.sx=i.screenX+i.bodyX,ze.sy=i.screenY,ze.hx=i.hx,ze.hy=i.hy,ze.bodyX=i.bodyX,ze.blob=ce?{x:ce.x,y:ce.y,hx:ce.hx,hy:ce.hy}:null;const w=ze.press||Le.id!==-1&&Fa(n,ze)&&dr(n);w!==ze.press&&(Do=!0,w&&(ze.x=Le.x-i.screenX,ze.y=Le.y-i.screenY,ze.onBlob=ea(ze)&&(Math.abs(Le.x-ze.sx)>ze.hx||Math.abs(Le.y-ze.sy)>ze.hy))),ze.press=w}const _a=ze?Aa(ze,i):null;_a?C("uLight",_a[0]/A,_a[1]/A,_a[2]/A,_a[3]):C("uLight",0,0,1,0);const yo=n.button===!0&&ko.on?mn.get(n):void 0,Xo=yo?Math.min(oa,yo.length/En):0;C("uNearCount",Xo),Xo&&C("uNearFade",Math.max(.01,ko.lightFade));for(let w=0;w<Xo;w++){const Ae=D[w];for(let bt=0;bt<Ae.length;bt++){const Yt=w*En+bt*4;C(Ae[bt],yo[Yt],yo[Yt+1],yo[Yt+2],yo[Yt+3])}C(Xr[w],yo[w*En+En-2],yo[w*En+En-1])}for(const w of i.shows??[])C("uShows",w.x,w.y,w.w,w.h);if(H&&E.sent.length===ft.length&&ft.every((w,Ae)=>w===E.sent[Ae]))return;E.still=!K&&i.face&&i.face.bezel>0&&(i.face.share??1)>=1&&!((((di=b==null?void 0:b.tab)==null?void 0:di.lift)??0)>0)&&Mt(E.sent)?E.still+1:0,E.sent=ft.slice(),E.clear=!1;const $o=Qo(U,Y);e.activeTexture(e.TEXTURE0);const yr=!!b&&!oe(i,T,Xo);z&&K?z.held=v(z.back,K.back.canvas,!0,qe,yr,i.face?m.face:m.clear):e.bindTexture(e.TEXTURE_2D,(z==null?void 0:z.back.tex)??tt.back),z!=null&&z.back.tex&&(yr&&!K&&!z.levels&&(e.generateMipmap(e.TEXTURE_2D),E.still=0),(yr||K)&&(z.levels=yr)),e.activeTexture(e.TEXTURE1),z&&(K!=null&&K.front)&&Ue?v(z.front,K.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,Ke&&(z==null?void 0:z.front.tex)||tt.front),Je&&gn?([Je.pic,Je.was]=[Je.was,Je.pic],e.activeTexture(e.TEXTURE5),v(Je.next,_.canvas,!0)):Je&&(e.activeTexture(Je.since?e.TEXTURE5:e.TEXTURE2),v(Je.since?Je.next:Je.pic,_.canvas,!0)),St!=null&&St.since&&(ia>=1?ye(St):j(St,ia)),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,(St==null?void 0:St.pic.tex)||tt.back);const Zn=Kn(i,T),Is=Zn?Math.ceil(U/Zn)+1:0,Xs=Zn?Math.ceil(Y/Zn)+1:0,$s=Zn>0&&Se(Is,Xs),et=oo(F(i,Xo>0,$s));if(!et)return Lt(e.isContextLost()?void 0:null);Yn(et),ur(et);const Ws=it.get(n);Ws&&!E.still&&(Ws.colours=0);const lt=E.still>=zt.after&&et.keptAt?Ft(n,i,T,U,Y,Xo):void 0,Wo=(lt==null?void 0:lt.colours)===3;if(et.reads&&!Wo&&(e.uniform3f(et.keptAt,0,0,0),et.reads=!1),$s&&!Wo){const w=1/(Zn*me.w),Ae=1/(Zn*me.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,tt.front),e.bindFramebuffer(e.FRAMEBUFFER,me.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,Is,Xs),e.uniform4f(et.frostPassAt,1,Zn,w,Ae),e.uniform2f(et.origin,0,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,me.tex),e.uniform4f(et.frostPassAt,2,Zn,w,Ae),et.frostPassHeld=2}else et.frostPassHeld&&(e.uniform4f(et.frostPassAt,0,1,0,0),et.frostPassHeld=0);lt&&!Wo&&(e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_2D_ARRAY,vn),e.bindFramebuffer(e.FRAMEBUFFER,wt),e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,lt.tex,0,lt.colours++),e.viewport(-lt.x,-lt.y,U,Y),e.uniform3f(et.keptAt,lt.colours,lt.x,lt.y),e.uniform2f(et.origin,-lt.x,-lt.y),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),et.reads=!0),(Wo||et.reads)&&(Wo&&(e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_2D_ARRAY,lt.tex)),e.uniform3f(et.keptAt,Wo?4:0,(lt==null?void 0:lt.x)??0,(lt==null?void 0:lt.y)??0),et.reads=Wo);const qs=tn(i,T,U,Y,Xo,!!(je!=null&&je.halo))??{x:0,y:0,w:U,h:Y},js=i.shows?kn(i.shows,qs,T):[qs];e.uniform2f(et.origin,$o.x,$o.y),e.viewport($o.x,$o.y,U,Y),e.enable(e.SCISSOR_TEST);for(const w of js)e.scissor($o.x+w.x,$o.y+Y-w.y-w.h,w.w,w.h),e.drawArrays(e.TRIANGLES,0,3);e.disable(e.SCISSOR_TEST),et.warm=!0,Rt.push({v:n,...$o,w:U,h:Y,only:js}),n.canvas.settle=ht,(hi=n.drawn)==null||hi.call(n)},zn=new WeakSet,Gt=(...n)=>{try{_t(...n)}catch(a){zn.has(n[0])||console.error("[liquid-glass] a glass could not be drawn",a),zn.add(n[0]);const l=[m.clear.canvas,m.face.canvas,_.canvas,B];for(const f of M.values())for(const d of[f.back,f.front])d&&l.push(d.canvas);for(const f of l)f.width=f.height=0;m.clear=c(),m.face=c(),_=c(),B=document.createElement("canvas"),q=B.getContext("2d",{willReadFrequently:!0}),M.clear()}},vt=new Set,Ee=n=>{let a=!1;for(const l of[...vt])l(n)?a=!0:vt.delete(l);return a};let nn=!1,Oe=0;const Et=n=>{const a=Oe?Math.min((n-Oe)/1e3,.03333333333333333):.016666666666666666;Oe=n,nn=Ee(a),nn?requestAnimationFrame(Et):Oe=0},on=()=>{nn||!vt.size||(nn=!0,requestAnimationFrame(Et))};let Sn=0,_n=0;const sa=n=>{if(Sn=0,We)return;for(const b of ve.keys()){const H=b.visible?Po(Jo(b)):void 0;(H==null?void 0:H.ready)===void 0&&H&&$t(H)&&Co(H)}co.clear();const a=_n?Math.min((n-_n)/1e3,1/30):1/60;_n=n;const l=Qn.matches,f=Re.active&&!l?1:0,d=Re.mix;Re.mix+=(f-Re.mix)*Math.min(1,a*6),Math.abs(Re.mix-f)<.002&&(Re.mix=f);const p=Re.moved||Re.mix!==d,i=Re.slid;Re.moved=Re.slid=!1;let E=Re.mix!==f;Te=Xe||E,Ee(a)&&(E=Te=!0);const T=[];let P=!1,U=!1,Y=ra;ra=!1;for(const b of gt){if(ve.size&&qt(b,n)){b.visible&&(U=!0);continue}const H=b.step(a,l),z=mr(b,a,l),K=H||z,Ue=pr(b,a,l),Ke=Ir(b,a,l),Ve=Ue||Ke;(K||Ve)&&(E=Te=!0);const qe=b.button===!0;qe&&b.visible!==Pa.has(b)&&(Y=!0);let kt=He.delete(b);if(!b.visible)continue;const Tt=b.repaint===!0;if(b.around==="changed"){const Je=J.get(b);Je&&P?U=!0:(b.around=void 0,Je&&(P=kt=Je.due=!0))}const Ne=i&&!p&&hr(b),nt=p||i&&!Ne;if(Ne&&qe&&(Y=!0),K||Ve||b.dirty||Tt||nt||kt){const Je=!(K||Ve||b.dirty||Tt||nt),gn=b.dirty;b.dirty=!1,b.repaint=!1;const St=!(K||Ve||gn||Tt);if(qe?T.push({v:b,refresh:gn,repaint:K||gn||Tt,kept:Je,lightOnly:St}):Gt(b,gn,K||gn||Tt,void 0,Je,St),We)return}}if(T.length||Y){const b=new Map;for(const K of T)b.set(K.v,K.v.lens(K.refresh));const{changed:H,regrouped:z}=vr(b);for(const K of T)Gt(K.v,K.refresh,K.repaint||z.has(K.v),b.get(K.v),K.kept,K.lightOnly&&!H.has(K.v)&&!z.has(K.v));for(const K of H)K.visible&&!ve.has(K)&&!T.some(Ue=>Ue.v===K)&&Gt(K,!1,z.has(K),b.get(K))}if(pn(E),Do&&(E=!0),Do=!1,E)for(const b of N)b.busy=!0;if(N.length=0,Xe=E,E)ke();else{Sn||(_n=0);let b=!1;for(const[H,z]of J)z.busy&&(z.busy=!1,z.due=!0,z.at=0,H.repaint=!0,b=!0);b&&ke()}(He.size||U)&&ke(),Sn||jt();const A=ve.size>0&&Dt();Nn&&!A&&yn(),Nn=A},ke=()=>{!Sn&&!We&&(Sn=requestAnimationFrame(sa))},Uo=()=>{for(const n of gt)n.dirty=!0;ke()},Na=120,At={at:0,timer:0,boxes:new Set,beside:new Set},Ua=()=>{const n=Na-(performance.now()-At.at);if(n>1){At.timer=window.setTimeout(Ua,n);return}At.timer=0,At.boxes.clear();let a=!1;for(const l of At.beside)gt.has(l)&&(l.around="changed",a=!0);At.beside.clear(),a&&ke()};window.addEventListener("scroll",n=>{const a=n.target instanceof Element?n.target:null;if(!(!a||!J.size)){if(!At.boxes.has(a)){At.boxes.add(a);let l;for(const[f,d]of J){if(!f.visible||!d.w||At.beside.has(f)||a.contains(f.canvas))continue;l??(l=a.getBoundingClientRect());const p=f.canvas.getBoundingClientRect();l.right>p.left-d.reach&&l.left<p.right+d.reach&&l.bottom>p.top-d.reach&&l.top<p.bottom+d.reach&&(At.beside.add(f),f.around="moving")}}At.at=n.timeStamp,At.timer||(At.timer=window.setTimeout(Ua,Na))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",n=>{n.pointerType==="mouse"&&(Re.x=n.clientX,Re.y=n.clientY,Re.active=!0,Re.moved=!0,ke())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{Re.active=!1,Re.moved=!0,ke()}),window.addEventListener("pointerdown",n=>{var p;if(n.button!==0||Qn.matches||!(n.target instanceof Node)||ts.has(n))return;let a=null,l=null;for(const i of gt){const E=de(i);if(!(i.pull!==!0||!E||!E.contains(n.target)||E.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if((p=Zt.get(i))!=null&&p.by)return;(!l||l.contains(E))&&(a=i,l=E)}}if(!a||!l)return;const f=na(a);if(!f.moved){const i=getComputedStyle(l).translate;f.own=!i||i==="none"?null:i.split(" ")}const d=po(l,f);f.by={id:n.pointerId,x:n.clientX,y:n.clientY,nowX:n.clientX,nowY:n.clientY,cx:d.x,cy:d.y,lastX:d.x,lastY:d.y,size:Math.max(l.offsetWidth,l.offsetHeight)},f.driftX=f.driftY=0,a.held=!0,ke()},{passive:!0,capture:!0}),window.addEventListener("pointermove",n=>{var a;for(const l of Zt.values())((a=l.by)==null?void 0:a.id)===n.pointerId&&(l.by.nowX=n.clientX,l.by.nowY=n.clientY,ke())},{passive:!0,capture:!0});const za=n=>{var a;for(const[l,f]of Zt)((a=f.by)==null?void 0:a.id)===n.pointerId&&(mo(l,f),ke())};window.addEventListener("pointerup",za,{passive:!0,capture:!0}),window.addEventListener("pointercancel",za,{passive:!0,capture:!0});const mt=()=>{Re.moved=!0,ke()};window.addEventListener("pointermove",n=>{n.pointerId===Le.id&&(Le.x=n.clientX,Le.y=n.clientY,Le.over=n.target,Re.slid=!0,ke())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",n=>{n.button!==0||ts.has(n)||(Le.x=n.clientX,Le.y=n.clientY,Le.over=n.target,Le.id=n.pointerId,mt())},{passive:!0,capture:!0});const It=n=>{if(n.pointerId===Le.id){Le.id=-1,Le.over=null;for(const a of Ct.values())a.press=!1;mt()}};window.addEventListener("pointerup",It,{passive:!0,capture:!0}),window.addEventListener("pointercancel",It,{passive:!0,capture:!0}),window.addEventListener("pointerdown",n=>{if(n.button!==0||ts.has(n)||!(n.target instanceof Node))return;const a=n.target instanceof Element?n.target.closest(Ze):null,l=a&&!a.matches('[data-disabled], [aria-disabled="true"]')?a:null;let f=null,d=null;for(const i of gt){const E=de(i);!E||E.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(i.button===!0||!!i.flash?!(i.pressArea??E).contains(n.target):!l||i.choices===!1||!i.visible||!E.contains(l))||(!d||d.contains(E))&&(f=i,d=E)}const p=f&&pt(f,n.clientX,n.clientY,f.button===!0||f.flash?void 0:l??void 0);p&&(p.by=n.pointerId)},{passive:!0,capture:!0});const go=n=>{for(const a of Ht.values())a.by===n.pointerId&&(a.by=-1,ke())};window.addEventListener("pointerup",go,{passive:!0,capture:!0}),window.addEventListener("pointercancel",go,{passive:!0,capture:!0});const xo=n=>{if(n.key!==" "&&n.key!=="Enter")return;const a=n.type==="keydown";if(a&&n.repeat)return;if(!a){for(const E of Ht.values())E.key=!1;return ke()}const l=document.activeElement;if(!l)return;const f=l.closest(Ze),d=f&&!f.matches('[data-disabled], [aria-disabled="true"]')?f:null;let p=null,i=null;for(const E of gt){const T=de(E);if(!(!T||T.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(E.button===!0){if(!l.contains(E.canvas))continue;const P=pt(E);P&&(P.key=!0)}else d&&E.choices!==!1&&E.visible&&T.contains(d)&&(!i||i.contains(T))&&(p=E,i=T)}if(p&&d){const E=d.getBoundingClientRect(),T=pt(p,E.left+E.width/2,E.top+E.height/2,d);T&&(T.key=!0)}ke()};window.addEventListener("keydown",xo,!0),window.addEventListener("keyup",xo,!0),window.addEventListener("focusout",()=>{for(const n of Ht.values())n.key=!1;ke()},!0);const br=n=>{if(n.key!==" "&&n.key!=="Enter")return;const a=n.type==="keydown";if(a&&n.repeat)return;const l=document.activeElement;for(const[f,d]of Ct){const p=a&&!d.free&&!!l&&l.contains(f.canvas);p&&!d.key&&!d.press&&(d.x=d.bodyX,d.y=0),d.key=p}ke()};window.addEventListener("keydown",br,!0),window.addEventListener("keyup",br,!0),window.addEventListener("focusout",()=>{for(const n of Ct.values())n.key=!1;ke()},!0),new MutationObserver(Uo).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(Uo).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Uo),window.addEventListener("resize",Uo,{passive:!0});const zo=new WeakSet,_o=()=>{const n=c();return n.canvas.width=n.canvas.height=1,n};let In=_o(),Xn=null;Dr=n=>{if(zo.has(n))return!0;const a=e.getParameter(e.ACTIVE_TEXTURE);e.activeTexture(e.TEXTURE7),Xn||e.bindTexture(e.TEXTURE_2D,Xn=e.createTexture());try{return In.ctx.drawImage(n,0,0,1,1,0,0,1,1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,In.canvas),!e.isContextLost()}catch{return In=_o(),!1}finally{e.activeTexture(a)}};const Lt=n=>{if(!We){We=!0,Dr=null;for(const{v:a}of Rt)delete a.canvas.settle;Rt.length=0;for(const a of gt)a.lost(),a.ctx.clearRect(0,0,a.canvas.width,a.canvas.height);for(const[a,l]of Zt){const f=de(a);a.held=!1,f&&l.moved&&(f.style.translate=""),f&&l.scaled&&(f.style.scale="")}Zt.clear(),on(),jo=n}};t.addEventListener("webglcontextlost",()=>Lt(void 0));for(const n of Za.splice(0))Mn(n,!0);return r||Mn([]),{prepare:Mn,add:n=>{gt.add(n),zo.add(n.canvas),ra=!0,n.parts&&(Mn(n.parts),Sa(n)&&ve.set(n,{since:0})),ke()},remove:n=>{n.canvas.settle&&ht(),delete n.canvas.shows,gt.delete(n),jt(),ve.delete(n)&&yn(),Ct.delete(n),Ht.delete(n),n.button===!0&&(ra=!0,ke()),mn.delete(n),Pa.delete(n),n.near=void 0;const a=Zt.get(n);if(a){Zt.delete(n),n.held=!1;const d=de(n);d&&a.moved&&(d.style.translate=""),d&&a.scaled&&(d.style.scale="")}const l=J.get(n);l&&(J.delete(n),He.delete(n),clearTimeout(l.timer),e.deleteTexture(l.pic.tex),e.deleteTexture(l.was.tex),e.deleteTexture(l.next.tex)),Pe(n);const f=k.get(n);f&&(k.delete(n),e.deleteTexture(f.back.tex),e.deleteTexture(f.front.tex))},wake:ke,light:(n,a)=>{n.button===!0||a!=null&&a.press?pt(n,void 0,void 0,void 0,a==null?void 0:a.on,(a==null?void 0:a.press)===!0&&n.button!==!0,a==null?void 0:a.brief):pt(n,void 0,void 0,(a==null?void 0:a.on)??de(n)??void 0,void 0,!1,a==null?void 0:a.brief)},lit:n=>{var a,l;return(((a=Ht.get(n))==null?void 0:a.glow.x)??0)>.004||(((l=Ct.get(n))==null?void 0:l.glow.x)??0)>.004},drive:n=>(vt.add(n),We?on():ke(),()=>void vt.delete(n)),awaits:n=>[...ve.keys()].some(a=>a.visible&&de(a)===n),resolveColor:Ca}}let jo,Dr=null;const Za=[];function $f(...t){if(jo)return jo.prepare(t,!0);if(jo===null||Za.some(r=>r.join()===t.join())||(Za.push(t),Za.length>1))return;const e=()=>void(Za.length&&Ul()),o=()=>window.setTimeout(()=>typeof requestIdleCallback=="function"?requestIdleCallback(e,{timeout:4e3}):e(),1e3);document.readyState==="complete"?o():window.addEventListener("load",o,{once:!0})}function Ul(){return typeof window>"u"?null:(jo===void 0&&(jo=$u()),jo)}const Wu=["TopLeft","TopRight","BottomRight","BottomLeft"];function Ni(t,e,o){const r=t.borderRadius;if(r&&!r.includes("%")&&!r.includes(" ")&&!r.includes("/"))return Math.min(parseFloat(r)||0,e/2,o/2);const s=t.borderTopLeftRadius;return!s.includes("%")&&!s.includes(" ")&&s===t.borderTopRightRadius&&s===t.borderBottomRightRadius&&s===t.borderBottomLeftRadius?Math.min(parseFloat(s)||0,e/2,o/2):Wu.map(u=>{const[c="0",h=c]=t[`border${u}Radius`].split(" ");return{x:Math.max(0,Go(c,e)),y:Math.max(0,Go(h,o))}})}const zl=t=>typeof t=="number"?t>0:t.some(e=>e.x>0&&e.y>0),qu=(t,e)=>typeof t=="number"?Math.max(0,t-e):t.map(o=>({x:Math.max(0,o.x-e),y:Math.max(0,o.y-e)})),xa=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function to(t,e){const o=[];let r=0,s=0;for(let u=0;u<t.length;u++){const c=t[u];c==="("?r++:c===")"?r--:c===e&&r===0&&(o.push(t.slice(s,u)),s=u+1)}return o.push(t.slice(s)),o.map(u=>u.trim()).filter(Boolean)}const Go=(t,e)=>t.endsWith("%")?e*parseFloat(t)/100:parseFloat(t)||0;function da(t,e){if(!t)return e/2;const o=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(t);return o?e*Number(o[1])/100+(o[2]==="-"?-1:1)*Number(o[3]):/^-?[\d.]/.test(t)?Go(t,e):t==="left"||t==="top"?0:t==="right"||t==="bottom"?e:e/2}function Fs(t,e,o){let[r,s,u,c]=to(t," ");return c?[r==="right"?e-da(s,e):da(s,e),u==="bottom"?o-da(c,o):da(c,o)]:((r==="top"||r==="bottom"||s==="left"||s==="right")&&([r,s]=[s,r]),[da(r,e),da(s,o)])}const Ui=new WeakMap;let Wa=null;function ma(t,e=""){const o=t instanceof HTMLCanvasElement;if(o&&Dr)return Dr(t);const r=o?void 0:Ui.get(t);if(r&&r.key===e)return r.ok;let s=!1;try{Wa??(Wa=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d",{willReadFrequently:!0})),Wa&&(Wa.drawImage(t,0,0,1,1),Wa.getImageData(0,0,1,1),s=!0)}catch{Wa=null}return o||Ui.set(t,{key:e,ok:s}),s}const ns=new WeakMap;function As(t,e){if(t.complete)return t.naturalWidth>0;if(!e)return!1;let o=ns.get(t);if(!o){const r=o=new Set;ns.set(t,r),t.addEventListener("load",()=>{ns.delete(t),r.forEach(s=>s())},{once:!0})}return o.add(e),!1}const ju=t=>{try{const e=new URL(t,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},kr=new Map;function _l(t){let e=kr.get(t);return e||(kr.size>200&&kr.clear(),e=new Image,ju(t)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=t,kr.set(t,e)),e}function zi(t,e,o,r,s,u,c){const h=c.objectFit;let g=s.w,m=s.h;if(h!=="fill"){const y=Math.min(s.w/o,s.h/r),S=h==="cover"?Math.max(s.w/o,s.h/r):h==="none"?1:h==="scale-down"?Math.min(1,y):y;g=o*S,m=r*S}const[x,v]=Fs(c.objectPosition,s.w-g,s.h-m),R=zl(u)||g>s.w+.5||m>s.h+.5;R&&(t.save(),t.beginPath(),t.roundRect(s.x,s.y,s.w,s.h,u),t.clip()),t.drawImage(e,s.x+x,s.y+v,g,m),R&&t.restore()}const _i=new WeakMap;let Ii=!1;function Hu(t,e,o,r,s,u){if(Ii)return;const c=`${o}|${u}|${Math.round(r.w)}x${Math.round(r.h)}`;let h=_i.get(e);if(!h||h.key!==c){const g=e.cloneNode(!0),m=[e,...e.querySelectorAll("*")],x=[g,...g.querySelectorAll("*")];m.forEach((R,y)=>{const S=getComputedStyle(R),M=x[y];M.removeAttribute("class"),M.style.fill=S.fill,M.style.stroke=S.stroke,M.style.animation="none"}),g.setAttribute("xmlns","http://www.w3.org/2000/svg"),g.setAttribute("width",String(r.w)),g.setAttribute("height",String(r.h)),g.style.color=o;const v=new Image;v.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(g))}`,h={key:c,image:v},_i.set(e,h),e.querySelector(":not(g, path, circle, ellipse, rect, line, polyline, polygon, title)")||$l.add(v)}As(h.image,s)&&(ma(h.image)?t.drawImage(h.image,r.x,r.y,r.w,r.h):Ii=!0)}function Xi(t,e){const o=[];for(const r of t){const s=to(r," "),u=[];for(;s.length&&/^-?[\d.]+(%|px)$/.test(s[s.length-1]);)u.unshift(s.pop());if(!s.length)continue;const c=s.join(" ").replace(/currentcolor/gi,e);u.length||o.push({color:c,at:null,px:!1});for(const h of u)o.push({color:c,at:parseFloat(h),px:h.endsWith("px")})}return o.length>1?o:null}function Il(t,e){var S;const o=/^url\((['"]?)(.*)\1\)$/.exec(t);if(o)return{kind:"url",src:o[2]};const r=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(t);if(!r)return null;const s=!!r[1],u=to(r[3],","),c=u[0]??"",h=c.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),g=h===""&&c!=="";if(r[2]==="linear"){let M=Math.PI,O="",$=g;if(/^to\s/.test(h)){const Q=/top/.test(h)?"t":/bottom/.test(h)?"b":"",I=/left/.test(h)?"l":/right/.test(h)?"r":"";Q&&I?O=Q+I:M={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[Q||I]??Math.PI,$=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(h)){const Q=parseFloat(h);M=h.endsWith("turn")?Q*Math.PI*2:h.endsWith("grad")?Q*Math.PI/200:h.endsWith("rad")?Q:Q*Math.PI/180,$=!0}const G=Xi($?u.slice(1):u,e);return G&&{kind:"linear",repeating:s,stops:G,angle:M,corner:O}}const m=g||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(h),[x="",v="center"]=m?h.split(/\s*\bat\s+/):[],R=x.match(/-?[\d.]+(px|%)/g)??[],y=Xi(m?u.slice(1):u,e);return y&&{kind:"radial",repeating:s,stops:y,circle:/circle/.test(x)||R.length===1,extent:((S=/(closest|farthest)-(side|corner)/.exec(x))==null?void 0:S[0])??"farthest-corner",size:R,at:v}}const Tr=new Map;function Gu(t){const e=t.backgroundImage,o=/currentcolor/i.test(e)?`${e}|${t.color}`:e;let r=Tr.get(o);return r||(Tr.size>300&&Tr.clear(),r=to(e,",").map(s=>Il(s,t.color)),Tr.set(o,r)),r}function $i(t){const e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(t);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;const o=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(t);return o?`${o[1]} / 0)`:t}function Wi(t,e,o,r=1){const s=t.map(x=>x.at===null?null:x.px?x.at/Math.max(e,1e-6):x.at/100);s[0]===null&&(s[0]=0),s[s.length-1]===null&&(s[s.length-1]=1);for(let x=1;x<s.length;x++){if(s[x]===null){let v=x;for(;s[v]===null;)v++;const R=s[x-1],y=Math.max(s[v],R);for(let S=x;S<v;S++)s[S]=R+(y-R)*(S-x+1)/(v-x+1)}s[x]=Math.max(s[x],s[x-1])}let u=[];t.forEach((x,v)=>{const R=s[v],y=t[v-1],S=t[v+1],M=!xa(x.color),O=M&&!!y&&xa(y.color),$=M&&!!S&&xa(S.color);O&&u.push([R,$i(y.color)]),$&&u.push([R,$i(S.color)]),!O&&!$&&u.push([R,x.color])});let c=u[0][0],h=u[u.length-1][0];const g=h-c;if(o&&g>1e-4){const x=Math.floor(-c/g),v=Math.ceil((r-c)/g)-x;if(v>200)return null;const R=u;u=[];for(let y=x;y<x+v;y++)for(const[S,M]of R)u.push([S+y*g,M]);c+=x*g,h=c+v*g}const m=Math.max(h-c,.02/Math.max(e,1e-6));return{from:c,to:c+m,stops:u.map(([x,v])=>[Math.min(1,Math.max(0,(x-c)/m)),v])}}const qi=(t,e)=>{for(const[o,r]of e)no(o),no(r),t.addColorStop(o,r)};function Xl(t,e,o,r){if(e.kind==="linear"){let S=e.angle;if(e.corner){const k=Math.atan2(r,o);S={tr:k,br:Math.PI-k,bl:Math.PI+k,tl:-k}[e.corner]??k}const M=Math.sin(S),O=Math.cos(S),$=Math.abs(o*M)+Math.abs(r*O),G=Wi(e.stops,$,e.repeating);if(!G)return;const Q=k=>o/2+M*$*(k-.5),I=k=>r/2-O*$*(k-.5),oe=t.createLinearGradient(Q(G.from),I(G.from),Q(G.to),I(G.to));qi(oe,G.stops),t.fillStyle=oe,t.fillRect(0,0,o,r);return}const[s,u]=Fs(e.at,o,r),c=[Math.abs(s),Math.abs(o-s)],h=[Math.abs(u),Math.abs(r-u)],g=e.extent.startsWith("closest")?Math.min:Math.max;let m=g(...c),x=g(...h);if(e.size.length?(m=Go(e.size[0],o),x=e.size[1]?Go(e.size[1],r):m):e.circle?m=x=e.extent.endsWith("corner")?Math.hypot(m,x):g(m,x):e.extent.endsWith("corner")&&(m*=Math.SQRT2,x*=Math.SQRT2),m<.01||x<.01)return;const v=Wi(e.stops,m,e.repeating,Math.hypot(Math.max(...c)/m,Math.max(...h)/x));if(!v)return;const R=Math.max(0,m*v.from),y=t.createRadialGradient(0,0,R,0,0,Math.max(m*v.to,R+.001));qi(y,v.stops),t.save(),t.translate(s,u),t.scale(1,x/m),t.fillStyle=y,t.fillRect(-s,-u*m/x,o,r*m/x),t.restore()}function Yu(t,e,o,r,s){const u=Gu(e),c=to(e.backgroundSize,","),h=to(e.backgroundPosition,","),g=to(e.backgroundRepeat,",");for(let m=u.length-1;m>=0;m--){const x=u[m];if(!x)continue;let v=null,R=o.w,y=o.h;if(x.kind==="url"){if(v=_l(x.src),!As(v,s)||!ma(v))continue;R=v.naturalWidth,y=v.naturalHeight}const S=c[m%c.length]??"auto";if(S==="cover"||S==="contain"){const be=(S==="cover"?Math.max:Math.min)(o.w/R,o.h/y);R*=be,y*=be}else{const[be="auto",Be="auto"]=to(S," "),B=R/y;be!=="auto"&&(R=Go(be,o.w)),Be!=="auto"&&(y=Go(Be,o.h)),v&&be!=="auto"&&Be==="auto"&&(y=R/B),v&&be==="auto"&&Be!=="auto"&&(R=y*B)}if(!(R>=.5&&y>=.5))continue;const[M,O]=Fs(h[m%h.length]??"0% 0%",o.w-R,o.h-y),$=g[m%g.length]??"repeat",[G,Q=G]=$.split(" "),I=$!=="repeat-y"&&G!=="no-repeat",oe=$!=="repeat-x"&&Q!=="no-repeat",k=o.x+M,_=o.y+O,N=I?Math.floor((r.x-k)/R):0,J=I?Math.floor((r.x+r.w-k-.01)/R):0,ne=oe?Math.floor((r.y-_)/y):0,He=oe?Math.floor((r.y+r.h-_-.01)/y):0;if(!((J-N+1)*(He-ne+1)>400))try{for(let be=ne;be<=He;be++)for(let Be=N;Be<=J;Be++)t.save(),t.translate(k+Be*R,_+be*y),v?t.drawImage(v,0,0,R,y):Xl(t,x,R,y),t.restore()}catch{t.restore()}}}let wo;const ys=t=>{t.restore(),wo=void 0};function Ku(t,e,o,r,s,u,c,h){const g=e.textContent??"";let m=g.replace(/\s+/g," ").trim();if(!m)return;h.selectNodeContents(e);const x=[...h.getClientRects()].filter(I=>I.width>.5);if(!x.some(c))return;const v=o.textTransform;v==="uppercase"?m=m.toLocaleUpperCase(u):v==="lowercase"?m=m.toLocaleLowerCase(u):v==="capitalize"&&(m=m.replace(/(^|\s)(\S)/g,(I,oe,k)=>oe+k.toUpperCase()));const R=o.direction==="rtl";t.direction=R?"rtl":"ltr",t.textAlign="left",t.fillStyle=o.color,t.textBaseline="alphabetic";const y=`${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`,S=o.letterSpacing;if((wo==null?void 0:wo.font)!==y||wo.spacing!==S){t.font=y,"letterSpacing"in t&&(t.letterSpacing=S==="normal"?"0px":S);const I=t.measureText("Hgİş");wo={font:y,spacing:S,ascent:I.fontBoundingBoxAscent,descent:I.fontBoundingBoxDescent,space:t.measureText(" ").width}}const{ascent:M,descent:O,space:$}=wo,G=m.split(" ");let Q=0;return x.forEach((I,oe)=>{let k="";if(oe===x.length-1)k=G.slice(Q).join(" ");else for(;Q<G.length;){const J=k?`${k} ${G[Q]}`:G[Q];if(k&&t.measureText(J).width>I.width+1)break;k=J,Q++}if(!k||!c(I))return;const _=oe===0&&!R&&/^\s/.test(g)&&I.width-t.measureText(k).width>$*.5?$:0,N=I.top-s+(I.height-(M+O))/2+M;t.fillText(k,I.left-r+_,N)}),x}let eo;function Vu(t,e,o,r){const s=t.getTransform(),u=s.a,c=s.d,h=Math.max(0,Math.floor(e.x*u+s.e)),g=Math.max(0,Math.floor(e.y*c+s.f)),m=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*u+s.e))-h,x=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*c+s.f))-g;if(m<1||x<1)return;const v=Math.ceil(r*u*3);eo??(eo=document.createElement("canvas")),eo.width=m+2*v,eo.height=x+2*v;const R=eo.getContext("2d");R&&(R.imageSmoothingEnabled=!1,R.drawImage(t.canvas,h,g,m,x,v,v,m,x),R.drawImage(eo,v,v,1,x,0,v,v,x),R.drawImage(eo,v+m-1,v,1,x,v+m,v,v,x),R.drawImage(eo,0,v,m+2*v,1,0,0,m+2*v,v),R.drawImage(eo,0,v+x-1,m+2*v,1,0,v+x,m+2*v,v),t.save(),t.beginPath(),t.roundRect(e.x,e.y,e.w,e.h,o),t.clip(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.clearRect(h,g,m,x),t.filter=`blur(${r*u}px)`,t.drawImage(eo,h-v,g-v),t.restore())}function Ju(t,e){const o=t.maskImage||t.webkitMaskImage;if(!o||o==="none"||!o.includes("gradient(")||to(o,",").length!==1)return null;const r=t.maskSize||"auto",s=t.maskPosition||"0% 0%";if(r!=="auto"&&r!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(s))return null;const c=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(o)?e.w:e.h,h=o.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(m,x,v,R)=>`${c*Number(x)/100+(v==="-"?-1:1)*Number(R)}px`);if(h.includes("calc("))return null;const g=Il(h,t.color);return g&&g.kind!=="url"?g:null}const os=[];let qa=0;function Qu(t,e,o,r){const s=t.getTransform(),u=Math.max(0,Math.floor(e.x*s.a+s.e)),c=Math.max(0,Math.floor(e.y*s.d+s.f)),h=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*s.a+s.e))-u,g=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*s.d+s.f))-c;if(h<1||g<1)return;const m=os[qa]??(os[qa]=[document.createElement("canvas"),document.createElement("canvas")]),x=m.map(y=>(y.width=h,y.height=g,y.getContext("2d"))),[v,R]=x;if(!v||!R)return void r();v.drawImage(t.canvas,u,c,h,g,0,0,h,g),t.save(),t.beginPath(),t.rect(e.x,e.y,e.w,e.h),t.clip(),qa++;try{r()}finally{qa--,ys(t)}R.drawImage(t.canvas,u,c,h,g,0,0,h,g);try{for(const[y,S]of[[v,"destination-out"],[R,"destination-in"]])y.globalCompositeOperation=S,y.setTransform(s.a,0,0,s.d,s.e-u+e.x*s.a,s.f-c+e.y*s.d),Xl(y,o,e.w,e.h),y.setTransform(1,0,0,1,0,0),y.globalCompositeOperation="source-over"}catch{return}t.save(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.filter="none",t.clearRect(u,c,h,g),t.drawImage(m[0],u,c),t.globalCompositeOperation="lighter",t.drawImage(m[1],u,c),t.restore()}let xn,va=0,Ls=!1;const no=t=>{xn&&(xn[va]!==t&&(xn[va]=t,Ls=!1),va++)},$l=new WeakSet,ji=t=>typeof t!="object"||t===null||$l.has(t)?t:Array.isArray(t)?JSON.stringify(t):t instanceof CanvasGradient?"gradient":t.shows??NaN;let Cr,Zu;function ef(){const t={};for(const[e,{value:o,get:r,set:s}]of Object.entries(Object.getOwnPropertyDescriptors(CanvasRenderingContext2D.prototype)))typeof o=="function"?t[e]=(...u)=>{no(e);for(const c of u)no(ji(c));return o.apply(Cr,u)}:r&&Object.defineProperty(t,e,{get:()=>r.call(Cr),set:u=>{no(e),no(ji(u)),s==null||s.call(Cr,u)}});return t}function tf(t,e){var o;return xn&&(xn.length=0),Cr=t,xn=e,va=0,Ls=!0,no(document.documentElement.lang),(o=document.fonts)==null||o.forEach(r=>{no(r),no(r.status)}),Zu??(Zu=ef())}function nf(){const t=Ls&&(xn==null?void 0:xn.length)===va;return xn&&(xn.length=va),xn=void 0,t}function of(t,e,o){const r=e!=="static",s=(r||o)&&t.zIndex!=="auto"&&parseInt(t.zIndex,10)||0;return s?[s<0?0:3,s]:[r||t.opacity!=="1"||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||(t.backdropFilter||"none")!=="none"?2:1,0]}function af(t,e){if(!t||t==="none")return null;const o=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(t);if(o){const M=new Path2D;return M.addPath(new Path2D(o[1]),new DOMMatrix().translate(e.x,e.y)),M}const r=/^inset\((.*)\)$/s.exec(t);if(!r)return null;const[s,u=""]=r[1].split(/\s+round\s+/),c=(M,O)=>M.endsWith("%")?parseFloat(M)/100*O:parseFloat(M)||0,h=s.trim().split(/\s+/),g=c(h[0],e.h),m=c(h[1]??h[0],e.w),x=c(h[2]??h[0],e.h),v=c(h[3]??h[1]??h[0],e.w),R=Math.max(0,e.w-v-m),y=Math.max(0,e.h-g-x),S=new Path2D;return S.roundRect(e.x+v,e.y+g,R,y,Math.min(u?c(u.trim().split(/\s+/)[0],Math.min(R,y)):0,R/2,y/2)),S}const rf=["Top","Right","Bottom","Left"],ha=(t,e)=>[2*t[0]-e[0],2*t[1]-e[1]],Hi=t=>t.width<=0||t.height<=0||t.width<=1&&t.height<=1;let ja;function sf(t){if((ja==null?void 0:ja.of)===t)return ja.is;let e;try{e=Intl.getCanonicalLocales(t)[0]}catch{}return ja={of:t,is:e},e}const Gi=4;function Wl(t,e,o){const{origin:r,region:s,pinnedIn:u,skip:c,onStale:h,cacheKey:g=document.documentElement.className,found:m,seen:x}=o,v=r.left,R=r.top,y=[],S=k=>!s||k.right>s.left&&k.left<s.right&&k.bottom>s.top&&k.top<s.bottom,M=sf(document.documentElement.lang),O=document.createRange();wo=void 0;const $=k=>{const _=x==null?void 0:x.get(k);if(_)return _.rect;const N=k.getBoundingClientRect();return x==null||x.set(k,{rect:N}),N},G=k=>{const _=x==null?void 0:x.get(k);return _?_.style??(_.style=getComputedStyle(k)):getComputedStyle(k)},Q=(k,_,N=!1,J=G(k),ne="",He)=>{if(c!=null&&c(k))return;const be=J.display;if(be==="none"||J.visibility==="hidden")return;const Be=_*Number(J.opacity);if(Be<.01)return;if(ne==="fixed"||ne==="sticky"){y.push({element:k,opacity:_}),m==null||m.pinned.push(k);return}const B=()=>{const Z=[];if(J.contentVisibility==="hidden")return;const Ie=k instanceof HTMLDetailsElement&&!k.open?k.querySelector(":scope > summary"):void 0;for(const ye of k.childNodes){if(Ie!==void 0&&ye!==Ie)continue;if(!(ye instanceof Element)){ye.nodeType===Node.TEXT_NODE&&/\S/.test(ye.nodeValue??"")&&Z.push({node:ye,childStyle:null,position:"",layer:1,z:0});continue}const j=$(ye),Ge=Hi(j)||!S(j),Ye=j.width>0||j.height>0;if(Ge&&Ye&&!m)continue;const Te=G(ye),Xe=Te.position;Ge&&Xe!=="fixed"&&Xe!=="sticky"&&(Ye||Te.display!=="contents")||Z.push({node:ye,childStyle:Te,position:Xe,rect:j,layer:1,z:0})}if(Z.length>1){const ye=/flex|grid/.test(be);for(const j of Z)j.childStyle&&([j.layer,j.z]=of(j.childStyle,j.position,ye));Z.sort((j,Ge)=>j.layer-Ge.layer||j.z-Ge.z)}for(const{node:ye,childStyle:j,position:Ge,rect:Ye}of Z)if(j)Q(ye,Be,!1,j,Ge,Ye);else{t.globalAlpha=Be;const Te=Ku(t,ye,J,v,R,M,S,O),Xe=m==null?void 0:m.within;Xe&&!m.text&&Te&&xa(J.color)&&(m.text=Te.some(tt=>Math.min(tt.right,Xe.right)-Math.max(tt.left,Xe.left)>Gi&&Math.min(tt.bottom,Xe.bottom)-Math.max(tt.top,Xe.top)>Gi))}};if(be==="contents"){B();return}const q=He??$(k);if(Hi(q)||!S(q))return;const se=J.backgroundImage;if(m){if(N)m.touched=!0;else if(!m.loose){const Z=k.style;m.loose=J.animationName!=="none"||se!=="none"&&J.backgroundAttachment.includes("fixed")||!!Z&&!!(Z.transform||Z.translate||Z.rotate||Z.scale)}}const ue={x:q.left-v,y:q.top-R,w:q.width,h:q.height},ae=af(J.clipPath,ue);ae&&(t.save(),t.clip(ae));try{const Z=Ju(J,ue);Z?Qu(t,ue,Z,()=>oe(k,J,se,q,ue,Be,B,be==="inline")):oe(k,J,se,q,ue,Be,B,be==="inline")}finally{ae&&ys(t)}},I=(k,_,N,J)=>{const ne=k.backgroundColor,He=xa(ne),be=_!=="none",Be=(He||be)&&k.backgroundClip!=="text";if(Be&&He&&(t.beginPath(),t.roundRect(N.x,N.y,N.w,N.h,J()),t.fillStyle=ne,t.fill()),Be&&be){const B={...N};s&&(B.x=Math.max(N.x,s.left-v),B.y=Math.max(N.y,s.top-R),B.w=Math.min(N.x+N.w,s.right-v)-B.x,B.h=Math.min(N.y+N.h,s.bottom-R)-B.y);const q=k.backgroundAttachment.includes("fixed")?{x:-v,y:-R,w:innerWidth,h:innerHeight}:N;t.save(),t.beginPath(),t.roundRect(N.x,N.y,N.w,N.h,J()),t.clip(),Yu(t,k,q,B,h),t.restore()}if(k.borderWidth!=="0px"){const B=rf.map(j=>({width:parseFloat(k[`border${j}Width`])||0,line:k[`border${j}Style`],color:k[`border${j}Color`]})),[q,se,ue,ae]=B.map(j=>j.width),Z=B.every(j=>j.width===q&&j.line===B[0].line&&j.color===B[0].color),Ie=[[N.x,N.y],[N.x+N.w,N.y],[N.x+N.w,N.y+N.h],[N.x,N.y+N.h]],ye=[[N.x+ae,N.y+q],[N.x+N.w-se,N.y+q],[N.x+N.w-se,N.y+N.h-ue],[N.x+ae,N.y+N.h-ue]];B.forEach(({width:j,line:Ge,color:Ye},Te)=>{if(!(!(j>0)||Ge==="none"||!xa(Ye)||Z&&Te>0)){if(t.save(),t.beginPath(),Z)t.roundRect(N.x+j/2,N.y+j/2,N.w-j,N.h-j,qu(J(),j/2));else{const[Xe,tt,vn,Gn]=[Ie[Te],Ie[(Te+1)%4],ye[(Te+1)%4],ye[Te]];zl(J())&&(t.roundRect(N.x,N.y,N.w,N.h,J()),t.clip(),t.beginPath());for(const[me,Se]of[ha(Xe,Gn),ha(tt,vn),ha(vn,tt),ha(Gn,Xe)])t.lineTo(me,Se);t.clip(),t.beginPath();const Ce=[(Xe[0]+Gn[0])/2,(Xe[1]+Gn[1])/2],W=[(tt[0]+vn[0])/2,(tt[1]+vn[1])/2];t.moveTo(...ha(Ce,W)),t.lineTo(...ha(W,Ce))}t.lineWidth=j,t.strokeStyle=Ye,t.setLineDash(Ge==="dashed"?[4,3]:[]),t.stroke(),t.restore()}})}},oe=(k,_,N,J,ne,He,be,Be)=>{var Z;let B;const q=()=>B??(B=Ni(_,J.width,J.height)),se=/blur\(([\d.]+)px\)/.exec(_.backdropFilter);se&&Vu(t,ne,q(),Number(se[1])),t.globalAlpha=He;const ue=Be?k.getClientRects():void 0;if(ue&&ue.length>1){const Ie=(_.boxDecorationBreak||_.getPropertyValue("-webkit-box-decoration-break"))==="clone",ye=_.direction==="rtl";let j=0;for(const Ye of ue)j+=Ye.width;let Ge=0;for(const Ye of ue){const Te={x:Ye.left-v,y:Ye.top-R,w:Ye.width,h:Ye.height};t.save(),t.beginPath(),t.rect(Te.x,Te.y,Te.w,Te.h),t.clip(),Ie||(Te.x-=ye?j-Ge-Ye.width:Ge,Te.w=j),Ge+=Ye.width;let Xe;I(_,N,Te,()=>Xe??(Xe=Ni(_,Te.w,Te.h))),t.restore()}}else I(_,N,ne,q);if(k instanceof SVGSVGElement){Hu(t,k,_.color,ne,h,g);return}if(k instanceof HTMLCanvasElement){(Z=k.settle)==null||Z.call(k),k.width&&k.height&&ma(k)&&t.drawImage(k,ne.x,ne.y,ne.w,ne.h);return}if(k instanceof HTMLImageElement){const Ie=k.currentSrc||k.src;if(!Ie)return;const ye=k.complete&&k.naturalWidth&&ma(k,Ie)?k:_l(Ie);As(ye,h)&&ma(ye,Ie)&&zi(t,ye,ye.naturalWidth,ye.naturalHeight,ne,q(),_);return}if(k instanceof HTMLVideoElement){k.readyState>=2&&k.videoWidth&&ma(k,k.currentSrc)&&zi(t,k,k.videoWidth,k.videoHeight,ne,q(),_);return}if(!k.firstChild)return;const ae=k!==e&&_.overflow!=="visible"&&k!==document.body&&k!==document.documentElement;ae&&(t.save(),t.beginPath(),t.roundRect(ne.x,ne.y,ne.w,ne.h,q()),t.clip()),be(),ae&&ys(t)};Q(e,1);for(let k=0;k<y.length;k++){if(u){const _=$(y[k].element);if(!(_.right>u.left&&_.left<u.right&&_.bottom>u.top&&_.top<u.bottom))continue}Q(y[k].element,y[k].opacity,!0)}t.globalAlpha=1}function lf(t,e,o,r,s){Wl(t,e,{...s,origin:o,region:{left:o.left-r,top:o.top-r,right:o.left+o.width+r,bottom:o.top+o.height+r}})}const Ha={frosted:.29,clear:.55,hold:.35,fade:.5},as={dim:.35,busy:.25,frost:3},Yi={text:1.5,light:.5},rs={reading:.03,dim:.06,frost:1},pa=16,Ki=384,ar=(t,e,o)=>{const r=Math.min(1,Math.max(0,(o-t)/(e-t)));return r*r*(3-2*r)},ql=t=>ar(.1,.4,t.detail);let Kt;function cf(t,e,o,r){Kt===void 0&&(Kt=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}));const s=Math.max(2,Math.min(Ki,Math.round(e.w/o))),u=Math.max(2,Math.min(Ki,Math.round(e.h/o)));if(!Kt)return null;(Kt.canvas.width<s||Kt.canvas.height<u)&&(Kt.canvas.width=Math.max(Kt.canvas.width,s),Kt.canvas.height=Math.max(Kt.canvas.height,u)),Kt.fillStyle=r,Kt.fillRect(0,0,s,u),Kt.drawImage(t,e.x,e.y,e.w,e.h,0,0,s,u);let c;try{c=Kt.getImageData(0,0,s,u).data}catch{return Kt=void 0,null}const h=(M,O)=>{const $=(Math.min(u-1,O)*s+Math.min(s-1,M))*4;return(.2126*c[$]+.7152*c[$+1]+.0722*c[$+2])/255};let g=0,m=0,x=0,v=0;for(let M=0;M<pa;M++)for(let O=0;O<pa;O++){const $=Math.abs(Math.sin(O*12.9898+M*78.233)*43758.5453)%1,G=Math.abs(Math.sin(O*39.3468+M*11.135)*43758.5453)%1,Q=Math.floor((O+$)/pa*s),I=Math.floor((M+G)/pa*u),oe=h(Q,I);v+=Math.abs((h(Q+1,I)+h(Q+2,I))/2-oe)+Math.abs((h(Q,I+1)+h(Q,I+2))/2-oe),g+=oe,m+=oe*oe,x+=oe>=.6?1:0}const R=pa*pa,y=Math.min(2,Math.max(1,1/o)),S=g/R;return{luma:S,contrast:Math.min(1,2*Math.sqrt(Math.max(0,m/R-S*S))),bright:x/R,detail:Math.min(1,2*v*y/R)}}const ss=t=>{const e=ql(t);return{dim:as.dim*ar(.3,.75,Math.max(t.luma,2*t.bright))+as.busy*e*ar(.03,.2,t.bright),frost:as.frost*e}},is=(t,e)=>e==="light"?t.luma<.6||t.contrast>.32?"dark":"light":t.luma>.7&&t.contrast<.22?"light":"dark";function uf(t,e){let o=null,r=null,s=e?"dark":"light",u=e?1:0,c=0;const h=g=>{if(!o)return!0;if(!t)return Object.keys(g).some(v=>Math.abs(g[v]-o[v])>rs.reading);const[m,x]=[ss(o),ss(g)];return is(g,s)!==is(o,s)||Math.abs(x.dim-m.dim)>=rs.dim||Math.abs(x.frost-m.frost)>=rs.frost};return{read:g=>h(g)?(o=g,!0):!1,step:(g,m)=>{if(!o)return!1;const x=!r;let v=!1;if(!r||m)r=o;else if(r!==o){const R=1-Math.exp(-Math.min(g,.1)/(t?Ha.clear:Ha.frosted)),y={...r};for(const S of Object.keys(y))y[S]+=(o[S]-y[S])*R;v=Object.keys(y).some(S=>Math.abs(y[S]-o[S])>.004),r=v?y:o}if(t){const R=is(o,s);c=R===s?0:c+g,R!==s&&(x||m||c>=Ha.hold)&&(s=R,c=0);const y=s==="dark"?1:0;u=x||m?y:u<y?Math.min(y,u+g/Ha.fade):Math.max(y,u-g/Ha.fade),v||(v=u!==y||c>0)}return v},tone:()=>t&&o?s:null,apply:(g,m=null)=>{if(!r)return;const x=ql(r);if(t){const y=ss(r);g.frost=Math.max(g.frost??0,Math.round(y.frost/1.5)*1.5);const S=m?m==="light"?1:0:u;g.dim=y.dim*S*S*(3-2*S);return}const v=Math.round(x*12)/64;g.lift=g.lift*(1-v)+((m?m==="light":e)?0:v),g.gain*=1-v,g.curve*=1-v,g.saturation*=1-v;const R=r.luma*(1-x)*(1-ar(.1,.4,r.contrast));g.shadow={...g.shadow,alpha:Math.min(1,g.shadow.alpha*(1+Yi.text*x)*(1-Yi.light*ar(.6,.95,R)))}}}}const jl="hybrid",ff=te.createContext(null);function Bs(t,e="liquid"){const o=te.useContext(ff);return t??o??e}const To={frost:10,light:{gamma:1.4,lift:128/255,gain:.55,curve:.06,saturation:1.2,shine:.198,sheen:.099,hairline:.38,hairlineCap:.3},dark:{gamma:.8,lift:30/255,gain:.83,curve:.405,saturation:1.3,shine:.275,sheen:.0825,hairline:.46,hairlineCap:0},shadow:{control:{y:7,sigma:2.2,alpha:.012},panel:{y:8,sigma:12,alpha:.06},floating:{y:8,sigma:24,alpha:.12},floatingDark:{y:8,sigma:24,alpha:.18}}},Ga={bezel:.36,pull:1.3,split:.22,light:{shine:.165,sheen:.099,hairline:.34,hairlineCap:.3},dark:{shine:.22,sheen:.0825,hairline:.34,hairlineCap:0}};function Vi(t,e){if(e<.45)return null;const o=.2126*t[0]+.7152*t[1]+.0722*t[2];return o<.52?"light":o>.78?"dark":null}function df(t,e=1){const{shine:o,sheen:r,hairline:s,hairlineCap:u}=t?To.dark:To.light;return{shine:o,sheen:r,hairline:s,hairlineCap:u,body:e}}const ls={follow:1,shine:1.5,dark:{gain:.62,curve:.34}},Ji={controls:{color:"#333333",rgb:[.2,.2,.2],tint:.7},liquid:{color:"#000000",rgb:[0,0,0],tint:.6}};function Wf(){return Bs(void 0,jl)==="liquid"?Ji.liquid:Ji.controls}function hf(t,e,o,r,s=!1,u=.5){const c=r?To.dark:To.light,h=Math.max(1,Math.min(e,o)),g=V((h-64)/96),{control:m,panel:x,floating:v,floatingDark:R}=To.shadow,y=t==="hybrid",S=t==="clear",M=t==="frosted"?V(u)-.5:0,O=1-(r?.3:.5)*M;return{...M?{...c,lift:r?c.lift:V(c.lift*(1+.5*M)),gain:c.gain*O,curve:c.curve*O,saturation:c.saturation*(1-.4*M)}:c,...M?{frost:To.frost*(1+.8*M)}:void 0,...S?{frost:0,lift:0,gain:1,curve:0,saturation:1,split:Ga.split}:void 0,...y&&r?ls.dark:void 0,shine:c.shine*(y?ls.shine:1),...S?r?Ga.dark:Ga.light:void 0,dark:r,follow:y&&!r?ls.follow:void 0,...y&&r?{kitLight:.6,hairline:0}:void 0,bezel:Math.min(20,h*(S?Ga.bezel:.25)),pull:Math.min(S?Ga.pull:1,120/h),shadow:s?r?R:v:{y:at(m.y,x.y,g),sigma:at(m.sigma,x.sigma,g),alpha:at(m.alpha,x.alpha,g)}}}const Qi=1.08,pf=1.04,Zi=.08,mf=6,gf=.25,el=new WeakMap,tl=new WeakMap,Ya={tint:.85,blur:3,in:14,out:7,after:500},xf=200,nl=.16,ol=.15,Sr={x:24,y:20},Ka={amount:.5,in:30,out:5,even:4,back:12},Fr={after:120,apart:50};let al=0,Hl=0;function vf(t,e){const o=()=>{const r=Math.max(al,Hl+Fr.after)-performance.now();if(r>0)return t(window.setTimeout(o,r));al=performance.now()+Fr.apart,t(0),e()};t(window.setTimeout(o,Fr.after))}const cs=24,us=128,bf=`
${Nu}
/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */
@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}
/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */
/* No grey flash on a tap: the glass answers the press itself. */
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
/* Focus as an outline: the reset above clears box-shadow, focus rings included, and forced colors draws no shadows. Unlayered, so it beats a host's outline-none. */
[data-glass-host]:focus-visible{outline:2px solid #3291FF;outline-offset:2px}
@keyframes glass-marquee{to{transform:translateX(-50%)}}
[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}
/* Swapped labels and icons rise from a soft blur; a check draws itself in. */
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-draw{from{stroke-dashoffset:25}}
[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}
@keyframes glass-spin{to{transform:rotate(1turn)}}
[data-glass-spin]{animation:glass-spin .8s linear infinite}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}
/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */
[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}
/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */
@keyframes glass-fade{from{opacity:0}}
@keyframes glass-breathe{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}
`;function ws(t,e){if(Object.is(t,e))return!0;if(Array.isArray(t)&&Array.isArray(e))return t.length===e.length&&t.every((s,u)=>ws(s,e[u]));if(!te.isValidElement(t)||!te.isValidElement(e)||t.type!==e.type||t.key!==e.key)return!1;const o=t.props,r=e.props;for(const s of new Set([...Object.keys(o),...Object.keys(r)])){const u=o[s],c=r[s];if(s==="children"){if(!ws(u,c))return!1}else if((s==="icon"||(u===null||typeof u!="object")&&typeof u!="function"||(c===null||typeof c!="object")&&typeof c!="function")&&!Object.is(u,c)&&!(typeof u=="function"&&typeof c=="function"))return!1}return!0}function Ar({children:t}){const[e,o]=te.useState({look:t,turn:0}),r=Array.isArray(t);if(!r&&!ws(e.look,t)&&o({look:t,turn:e.turn+1}),r)return _e.jsx(_e.Fragment,{children:t.map((s,u)=>_e.jsx(Ar,{children:s},u))});if(e.turn===0||t===null||t===void 0||typeof t=="boolean")return _e.jsx(_e.Fragment,{children:t});if(typeof t=="string"||typeof t=="number"){const s=String(t);return _e.jsxs(_e.Fragment,{children:[_e.jsx("span",{"aria-hidden":!0,children:Array.from(s,(u,c)=>_e.jsx("span",{"data-glass-letter":"",style:{"--glass-c":c},children:u},c))},e.turn),_e.jsx("span",{className:"sr-only",children:s})]})}return _e.jsx("span",{"data-glass-in":"",style:{display:"inline-flex"},children:t},e.turn)}function yf(){return _e.jsx("style",{href:"liquid-glass",precedence:"default",children:bf})}function wf({material:t="clear",droplet:e="none",tint:o,blur:r,backdrop:s,live:u=!1,slack:c=0,except:h,trigger:g,disabled:m=!1,swell:x=!0,flash:v=0,pulse:R,pulseHold:y,pull:S=!0,restHeight:M,optics:O,surface:$,darkSurface:G,look:Q,floating:I=!1}){var Gn;const oe=Bs($==="clear"?void 0:$),k=$==="clear"?$:oe,_=t==="clear"&&k!=="liquid"?k:null,N=_&&(G??_),J=_==="frosted"||_==="clear"?Q:void 0,ne=(J==null?void 0:J.amount)??.5,He=(J==null?void 0:J.color)??"",be=!!(J!=null&&J.adaptive),Be=!!J,B=o??.6,q=r??0,se=!_&&o===void 0&&r===void 0&&((Gn=O==null?void 0:O.dark)==null?void 0:Gn.tint)===void 0,ue=te.useRef(null),ae=te.useRef(e);ae.current=e;const Z=Math.max(0,typeof c=="number"?c:c.x??0),Ie=Math.max(0,typeof c=="number"?c:c.y??0),ye=typeof c=="object"&&!!c.fixedWidth,j=te.useRef({tint:B,blur:q,covers:se,optics:O,restHeight:M,surfaced:_,surfacedDark:N,floating:I,amount:ne,dye:He,adaptive:be,squircle:Be});j.current={tint:B,blur:q,covers:se,optics:O,restHeight:M,surfaced:_,surfacedDark:N,floating:I,amount:ne,dye:He,adaptive:be,squircle:Be};const Ge=te.useRef(null);te.useEffect(()=>{var Ce;return(Ce=Ge.current)==null?void 0:Ce.call(Ge)},[e,B,q,se,O,M,_,N,I,ne,He,be,Be]);const Ye=te.useRef(null),Te=te.useRef(y);Te.current=y;const Xe=te.useRef(null),tt=te.useRef(e);te.useEffect(()=>{var W;const Ce=tt.current;tt.current=e,Ce!==e&&Ce!=="none"&&e!=="none"&&((W=Xe.current)==null||W.call(Xe))},[e]);const vn=te.useRef(R);return te.useEffect(()=>{var Ce;Object.is(vn.current,R)||(vn.current=R,(Ce=Ye.current)==null||Ce.call(Ye))},[R]),te.useEffect(()=>{const Ce=ue.current,W=Ce==null?void 0:Ce.parentElement,me=Ce==null?void 0:Ce.getContext("2d"),Se=m?null:Ul();if(!Ce||!W||!me||!Se)return;const pe=t==="clear";let he=0,ie=0,Bt=!1,Bn=null,Yo=null,Pt=[1,1,1],an=[[1,1,1],[1,1,1]],ct=null,ya=1,Pn=null,Vt=!1,$t,Ot=1,bn=!1,On=!1,oo=!1,Yn=!1,Kn=!1;const F={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",notes:[],taken:0,others:0,changes:0,size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},ao={x:0,v:0},Wt={x:0,v:0},rn={x:0,v:0},sn={x:1,v:0},ut={x:0,v:0};let Fe=[];const ro=[],ir=(X,we,re,ge)=>{const xt=`${we.toFixed(1)}|${re.toFixed(3)}|${ge.toFixed(3)}`;if(ro[X]===xt)return;ro[X]=xt;const $e=Fe[X].el.style;$e.setProperty("--glass-drop-x",`${we.toFixed(1)}px`),$e.setProperty("--glass-drop-size",re.toFixed(3)),$e.setProperty("--glass-drop-out",ge.toFixed(3))};let Co=0,Dn=0,Vn=0,Ko=0;const Fo=[];let so=0,ln=0,io=0,lo=!1;const wa=()=>{lo=!1,Yn?(Wt.v+=Sr.x,rn.v+=Sr.y):io=nl};let Dt=0,Nn=0,lr="",Ma="",Ao="",Lo=0;const Ea=X=>{lr!==X&&(lr=X,X?W.style.setProperty("--glass-bend",X):W.style.removeProperty("--glass-bend"))},yn=()=>1+2*mf/Math.max(he,1);let cn=0,wn=null,Mn=0;const ka=X=>{X||wn===null?(clearTimeout(Mn),Mn=0,wn===null&&(cn=X?1:0),wn!==(X?1:0)&&(X||wn!==null)&&(fe.dirty=!0),wn=X?1:0,X&&Se.wake()):wn&&!Mn&&(Mn=window.setTimeout(()=>{Mn=0,wn=0,Se.wake()},Ya.after))};let ve=null,co="",Bo=0,Jn=0,Vo=null,Ta="",Sa=!1;const Po=X=>{clearTimeout(Jn);const we=performance.now(),re=Bo+xf-we;if(re>0){Jn=window.setTimeout(()=>Po(X),re);return}Bo=we;const ge=`${F.changes}|${X.x}|${X.y}|${he}|${ie}|${X.a}|${X.d}|${F.fill}`;ve&&ge!==Ta&&(Ta=ge,Vo=cf(F.canvas,{x:X.x,y:X.y,w:he*X.a,h:ie*X.d},X.a,F.fill)),!(!Vo||!(ve!=null&&ve.read(Vo)))&&(Sa=!0,fe.dirty=!0,Se.wake())},Jo=()=>{const X=$t&&Vi($t.color,$t.alpha),we=X?X==="light"?"dark":"light":(ve==null?void 0:ve.tone())??(Vt?"dark":"light");W.dataset.glassTone!==we&&(W.dataset.glassTone=we)},fe={canvas:Ce,ctx:me,dirty:!0,visible:!1,button:x,flash:v,pull:S&&x,grow:1,step:(X,we)=>{const re=wn??0,ge=cn!==re;ge&&(cn+=(re-cn)*Math.min(1,X*(re?Ya.in:Ya.out)),(we||Math.abs(re-cn)<.004)&&(cn=re,fe.dirty=!0));const xt=!!(ve!=null&&ve.step(X,we));if(ve&&(xt||Sa)&&(Jo(),fe.dirty=!0),Sa=xt,we){ao.x=Wt.x=rn.x=ao.v=Wt.v=rn.v=0,ut.x=Bt&&ae.current==="apart"?1:0,ut.v=0;for(const We of Fo)We.x=ut.x,We.v=0;return so=ut.x?0:1,Nn=Yn?1:0,ln=io=Dt=0,lo=!1,Ea(""),sn.x=1,fe.grow=1,Ot!==1&&(fe.dirty=!0),Ot=1,!1}const $e=ln>0;ln=Math.max(0,ln-X);const dt=io>0;io=Math.max(0,io-X);const ht=Yn||$e||dt?1:0,fn=oo||x&&fe.held===!0||$e,Ut=fn?Math.min(Qi,yn()):ht?Math.min(pf,yn()):1,Un=An(ao,fn?1:0,qn.press,X),dn=An(Wt,ht,qn.hoverX,X),hn=An(rn,ht,qn.hoverY,X),Qo=An(sn,Ut,qn.press,X),pn=ae.current==="apart"&&fe.visible&&!oo,fo=Fe.length>0;let Jt=Bt?An(ut,pn?1:0,fo?pn?qn.budBody:qn.budIn:pn?qn.dropletOut:qn.dropletIn,X):!1;Ko=fo&&pn?Ko+X:0;for(let We=0;We<Fe.length;We++){const le=pn&&Ko>=jn.wait+(We?jn.lead+(We-1)*jn.stagger:0);(An(Fo[We]??(Fo[We]={x:0,v:0}),le?1:0,le?qn.budOut:qn.budIn,X)||pn&&!le)&&(Jt=!0)}so=V(so+(pn?-1:1)*X*12),lo&&(pn||ut.x<ol)&&wa(),Dt=V(Dt+(($e?1:0)-Dt)*Math.min(1,X*($e?Ka.in:Ka.out))),!$e&&Dt<.004&&(Dt=0),Nn=V(Nn+(ht-Nn)*Math.min(1,X*(ht>Nn?Ka.even:Ka.back)));const jt=Dt*Ka.amount*2*Zi;Ea(Dt?`${(1+jt*(Wt.x-Nn)*ie/Math.max(he,1)).toFixed(4)} ${(1+jt*(rn.x-Nn)).toFixed(4)}`:""),fe.grow=sn.x;const Qn=1-Ot>.004;return Ot=Qn?Ot+(1-Ot)*Math.min(1,X*14):1,Un||dn||hn||Qo||Jt||$e||dt||lo||Dt>0||Qn||ge||xt||pe&&u&&fe.visible},lens:X=>{var Oa,Da,xr,vr;if(X){he=W.offsetWidth,ie=W.offsetHeight;const Me=getComputedStyle(W),en=ee=>ee.endsWith("%")?Math.min(he,ie)*parseFloat(ee)/100:parseFloat(ee)||0,st=en(Me.borderTopLeftRadius);Bn=st>=Math.min(he,ie)/2-.5?null:st;const yt=[st,en(Me.borderTopRightRadius),en(Me.borderBottomRightRadius),en(Me.borderBottomLeftRadius)];Yo=Bn!==null&&yt.some(ee=>Math.abs(ee-st)>.01)?yt:null;const tn=Bt,kn=ae.current==="none"?[]:[...W.children].filter(ee=>ee.hasAttribute("data-glass-drop"));Bt=kn.length>0;const zt=kn.length===1?kn[0].dataset.glassDrop:"",it=zt==="above"||zt==="beside";Fe=kn.length>1||it?kn.map(ee=>({x:ee.offsetLeft+W.clientLeft+ee.offsetWidth/2-he/2,y:ee.offsetTop+W.clientTop+ee.offsetHeight/2-ie/2,r:ee.offsetWidth/2,el:ee})).sort((ee,Tn)=>ee.x-Tn.x).slice(0,4):[],ro.length=0,Co=Fe.length>1?Math.max(0,he/2-(Fe[0].x-Fe[0].r-Math.max(0,Fe[1].x-Fe[1].r-Fe[0].x-Fe[0].r))):0,Dn=zt==="above"?Math.max(0,-ie/2-(Fe[0].y-Fe[0].r)):0,Vn=zt!=="beside"?0:Fe[0].x<0?-Math.max(0,-he/2-(Fe[0].x-Fe[0].r)):Math.max(0,Fe[0].x+Fe[0].r-he/2),Bt!==tn&&Se.wake();const wt=Se.resolveColor(Oi(W.parentElement));if(Pt=[wt[0],wt[1],wt[2]],pe){const ee=j.current.optics,Tn=.2126*Pt[0]+.7152*Pt[1]+.0722*Pt[2],Mt=(ee==null?void 0:ee.tintColor)||getComputedStyle(W).getPropertyValue("--glass-tint").trim()||(Tn>.5?"":((Oa=ee==null?void 0:ee.dark)==null?void 0:Oa.tintColor)??""),Pe=Mt?Se.resolveColor(Mt):null,Ft=Pe?[Pe[0],Pe[1],Pe[2]]:Tn>.5?[1,1,1]:[0,0,0];Vt=(.2126*Ft[0]+.7152*Ft[1]+.0722*Ft[2]>.5?"light":"dark")==="dark";const{dye:zn,adaptive:Gt,surfaced:vt}=j.current,Ee=zn?Se.resolveColor(zn):null;$t=Ee?{color:[Ee[0],Ee[1],Ee[2]],alpha:Ee[3]}:void 0;const nn=Gt?`${vt}:${Vt}`:"";nn!==co&&(co=nn,ve=nn?uf(vt==="clear",Vt):null,nn&&(F.stale=!0),Bo=0),Jo(),an=[Ft,Ft];const Oe=Vt?{...ee,...ee==null?void 0:ee.dark}:ee,Et=Oe!=null&&Oe.borderColor&&(Oe.borderAlpha??0)>0?Se.resolveColor(Oe.borderColor):null;ct=Et?[[Et[0],Et[1],Et[2]],[Et[0],Et[1],Et[2]]]:null,ya=Et?V(((Oe==null?void 0:Oe.borderAlpha)??0)*Et[3]):1;const on=((Oe==null?void 0:Oe.outlineAlpha)??0)>0?Se.resolveColor((Oe==null?void 0:Oe.outlineColor)||"#000000"):null;Pn=on?{color:[on[0],on[1],on[2]],alpha:V(((Oe==null?void 0:Oe.outlineAlpha)??0)*on[3])}:null,Ot=1,On=!0}else{const ee="glassReady"in W.dataset,Tn=W.style.transition;W.style.transition="none",ee&&delete W.dataset.glassReady;const Mt=getComputedStyle(W),Pe=Se.resolveColor(Mt.backgroundColor),Ft=Mt.borderTopStyle==="solid"&&parseFloat(Mt.borderTopWidth)||0,_t=Se.resolveColor(Mt.borderTopColor),zn=Mt.backgroundImage!=="none"||Mt.borderTopStyle!=="solid"&&Mt.borderTopStyle!=="none";ee&&(W.dataset.glassReady="",getComputedStyle(W).backgroundColor),W.style.transition=Tn;const Gt=fa(Pt,[Pe[0],Pe[1],Pe[2]],Pe[3]),vt=Ft>0&&_t[3]>.02?fa(Gt,[_t[0],_t[1],_t[2]],_t[3]):null;bn=zn||Pe[3]<.02&&!vt;const Ee=On?fa(an[0],an[1],Ot):Gt,nn=On&&ct?fa(ct[0],ct[1],Ot):vt??Gt,Oe=On&&(Ee.some((Et,on)=>Math.abs(Et-Gt[on])>.004)||!!ct!=!!vt);an=[Ee,Gt],ct=vt?[nn,vt]:null,Ot=Oe?0:1,On=!0,Oe&&Se.wake()}}if(he<2||ie<2)return null;if(bn)return Kn&&(Kn=!1,delete W.dataset.glassReady),null;const we=V(ao.x,-.12,1.15),re=Math.max(.5,sn.x),ge=at(1,Math.min(Qi,yn()),we)/re,xt=ie*Zi/re,$e=Fe.length>0,dt=Bt?V(ut.x,0,$e?1.2:1.06):0,ht=$e?Co*dt:ie*(1+gf)*dt,fn=Dn*(1-dt),Ut=Math.abs(Vn)*(1-dt),Un=Math.sign(Vn),dn=Math.max(1,j.current.restHeight??ie),hn=ie/2*ge+xt*rn.x,Qo=(he/2-ie/2)*ge+xt*at(Wt.x-rn.x,Wt.x*.5,Hn(0,.15,dt)),pn=$e?Math.ceil((Fe[Fe.length-1].x-(he/2-Co))*jn.overshoot)+2:0,fo=Math.max(he/2*ge+xt*Wt.x,!$e&&dt>.001?Qo+hn:0),Jt=((Da=fe.pulled)==null?void 0:Da.sx)??1,jt=((xr=fe.pulled)==null?void 0:xr.sy)??1,Qn=Lo>0?Lo:Jt===1&&jt===1?0:Math.max(he,ie)<=Qe.smallUntil?Qe.smallStretchMax:Qe.stretchMax,We=x?Math.ceil(Nl(ie)/4)+3:0,le=j.current.optics,ho=((le==null?void 0:le.shadow)??1)>0,fr=(x?34:34*.6)*Math.max(.05,(le==null?void 0:le.shadowSoftness)??1)*1.5,Zo=((x?22:22*.5)*Math.max(0,(le==null?void 0:le.shadowOffset)??1)*1.6+fr)/Qa,Ca=ho&&((le==null?void 0:le.shadowSoftness)??1)>1?Math.ceil(dn*fr/Qa)+8:0,Re=(le==null?void 0:le.bendMode)!=="bezel"?0:le.bendDepth===void 0?Math.min(.3*Math.min(he,ie),36):V(le.bendDepth)*Math.min(he,ie)/2,Le=Re>0?{depth:Re,bend:((le==null?void 0:le.refraction)??2)*.5*Re,zoom:le==null?void 0:le.zoom,split:.2*Math.max(0,(le==null?void 0:le.dispersion)??.6),shine:le==null?void 0:le.rimShine}:void 0,Ct=Le&&Le.bend<0?Math.ceil(-Le.bend)+2:0,Do=Vt?j.current.surfacedDark:j.current.surfaced,de=Do&&Do!=="liquid"?hf(Do,he,dn,Vt,j.current.floating,j.current.amount):void 0;de&&j.current.squircle&&(de.squircle=!0,de.tint=$t,ve==null||ve.apply(de,$t&&Vi($t.color,$t.alpha)));const ea=de?Math.ceil(2.5*Math.max(To.frost,de.frost??0,de.shadow.sigma))+2:0,Fa=!de&&(le!=null&&le.frame)?df(Vt):void 0,dr=Fa?ye?14:26:0,hr=Me=>Math.max(8,ea,dr,Math.ceil(fo*(1+Me)-he/2+2),We,pn,Ca,Ct,Vn?Math.ceil(Math.abs(Vn))+10:0),pr=Me=>Math.max(10,ea,dr,Math.ceil(hn*(1+Me)-ie/2+2),We,Math.ceil(Ca/3),Ct,Dn?Math.ceil(Dn)+10:0),Ze=hr(Qn),Ht=pr(Qn),Qt=Math.max(de?ea+de.shadow.y:ho?Math.round(dn*Math.max(.8,Zo+.08)+4)+(Ca?8:0):Ht,Ct),pt=Ht+(Z>0||Ie>0?(cs-(Math.ceil(ie)+Ht+Qt)%cs)%cs:0),Ir=Qn?{x:Ze-hr(0),top:Ht-pr(0)}:void 0,ta=Z>0&&!ye?(us-(Math.ceil(he)+2*Ze)%us)%us:0,Zt=`${Ze+he/2}px ${pt+ie/2}px`,na=Jt===1&&jt===1?"":`${(1/Jt).toFixed(6)} ${(1/jt).toFixed(6)}`;(na!==Ma||na&&Zt!==Ao)&&(Ce.style.transformOrigin=Ao=Zt,Ce.style.scale=Ma=na);const po=W.getBoundingClientRect(),mo=V(ao.x),mr=dn/Qa,No=at(Qa*.42,62,mo),Aa=Bn===null?999:Bn*(hn/(ie/2)),oa=Yo?Yo.map(Me=>Me*(hn/(ie/2))):void 0,{optics:D,covers:Xr}=j.current,En=Xr||(de==null?void 0:de.kitLight)!==void 0?cn:0,aa=En?at(j.current.tint,Math.max(j.current.tint,Ya.tint),En):j.current.tint,$r=En?at(j.current.blur,Math.max(j.current.blur,Ya.blur),En):j.current.blur,La=V(Vt?((vr=D==null?void 0:D.dark)==null?void 0:vr.tint)??aa:aa);(de==null?void 0:de.kitLight)!==void 0&&(de.kitLight=La);const Ba=Math.max(V((D==null?void 0:D.light)??1,0,3),1e-4),mn=ie*.34*jt*Hn(0,.15,dt)*(1-Hn(.8,1,dt)),Pa=Math.hypot(hn*jt,ht*ge*Jt/2)-hn*jt,ra=$e?Fe.flatMap((Me,en)=>{var zt;const st=Math.min(((zt=Fo[en])==null?void 0:zt.x)??0,1+jn.overshoot),yt=at(jn.seed,1,Hn(0,Math.min(1,jn.grown+en*jn.grownStep),st)),tn=at(at(Fe[0].x,Me.x,V(jn.from)),Me.x,st);if(ir(en,tn-Me.x,yt,V(st)),st<=.001)return[];const kn=dn*jn.softness*Hn(0,.15,st)*(1-Hn(.8,1,st));return[{x:tn,y:Me.y+fn/2,r:Me.r*yt,k:kn*(1-.6*so)}]}):void 0,gr=X?new Map:void 0;return{left:-Ze-W.clientLeft,top:-pt-W.clientTop,width:he+2*Ze+ta,height:ie+pt+Qt,room:Ir,unit:mr,cx:Ze+he/2,cy:pt+ie/2-fn/2,hx:((he/2-ht/2)*ge+xt*Wt.x)*Jt+Ut/2,hy:hn*jt+fn/2,radius:Aa,corners:oa,bodyX:-ht/2*ge*Jt+Un*Ut/2,droplets:ra,droplet:!$e&&dt>.001?{x:Qo*Jt,r:hn*jt,k:at(mn,Math.min(mn,4*Pa),so)}:void 0,bevel:(Bn===null?No:Math.min(No,Aa/mr*1.2))*Math.max(.05,(D==null?void 0:D.bevel)??1),band:Bn===null||Bt?void 0:No*.35*Math.max(.05,(D==null?void 0:D.bendDepth)??1),face:de,frame:Fa,shadow:.12*at(.55,1,mo)*Math.max(0,(D==null?void 0:D.shadow)??1)/Ba,shadowSoftness:34*at(.6,1,mo)*Math.max(.05,(D==null?void 0:D.shadowSoftness)??1),shadowOffset:22*at(.5,1,mo)*Math.max(0,(D==null?void 0:D.shadowOffset)??1),shadowFlush:D==null?void 0:D.shadowFlush,strength:Ba,tune:D&&{rim:D.rim,rimWidth:D.rimWidth,fresnel:D.fresnel,inner:D.inner,reflection:D.reflection,caustic:D.caustic,mirror:D.mirror,bendCurve:D.bendCurve,bendDepth:D.bendDepth,saturation:D.saturation,frostEdge:D.frostEdge},color:fa(an[0],an[1],Ot),border:ct?fa(ct[0],ct[1],Ot):void 0,borderAlpha:pe?ya:void 0,borderWidth:pe?D==null?void 0:D.borderWidth:void 0,outline:pe&&Pn?{...Pn,width:Math.max(0,(D==null?void 0:D.outlineWidth)??1)}:void 0,surface:Pt,edgeClear:.2,cursorLight:(D==null?void 0:D.cursorLight)??!0,pointerLight:(D==null?void 0:D.pointerLight)??!0,reflection:pe?{height:dn,live:u,paint:(Me,en)=>{const st=W.getBoundingClientRect(),yt={left:st.left+(st.width-he)/2-Ze,top:st.top+(st.height-ie)/2-pt,width:he+2*Ze+ta,height:ie+pt+Qt};lf(Me,(s?W.closest(s):null)??document.body,yt,en,{skip:tn=>tn===W||tn.hasAttribute("data-glass-skip")||!!h&&tn.matches(h),onStale:qt,seen:gr})}}:void 0,refraction:pe?{front:!1,paint:(Me,en,st)=>{Me.translate(Ze,pt);const yt=Uu(Pt),tn=yt!==F.fill;F.fill=yt;const kn=(s?W.closest(s):null)??document.body,zt=W.getBoundingClientRect(),it=zt.left+(zt.width-he)/2,wt=zt.top+(zt.height-ie)/2,ee=Me.canvas,Tn=`${ee.width}:${ee.height}:${Math.round(it*2)}:${Math.round(wt*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,Mt=performance.now();F.ctx||(F.ctx=F.canvas.getContext("2d"));const Pe={left:it-Ze,top:wt-pt,right:it+he+Ze,bottom:wt+ie+Qt},Ft=it-F.lx+scrollX-F.sx,_t=wt-F.ly+scrollY-F.sy,zn=F.pinned.filter(mt=>{const It=mt.getBoundingClientRect();return It.width>0&&It.height>0&&It.right>Pe.left&&It.left<Pe.right&&It.bottom>Pe.top&&It.top<Pe.bottom}),Gt=scrollX===F.sx&&scrollY===F.sy?zn.every(mt=>F.painted.includes(mt)):F.rigid&&!zn.length&&!F.pins.some(mt=>mt.right>Ft-Ze&&mt.left<Ft+he+Ze&&mt.bottom>_t-pt&&mt.top<_t+ie+Qt),vt=!u&&Gt&&F.size===`${ee.width}:${ee.height}`&&Math.abs(Ft)<.05&&Math.abs(_t)<.05,Ee=Me.getTransform(),nn=Tn!==F.key,Oe=!u&&F.ex+F.ey>0&&Gt&&Ee.a===F.a&&Ee.d===F.d&&Ft-Ze>F.box.left-.05&&_t-pt>F.box.top-.05&&Ft+he+Ze<F.box.right+.05&&_t+ie+Qt<F.box.bottom+.05,Et=F.scrolled;F.scrolled=!1,F.near!==fe.near&&(F.near=fe.near,F.stale=!0);const on=Mt-F.at>(u?12:120),Sn=vt&&Et;let _n=!1;const sa=!!F.ctx&&(F.stale||(Oe?tn:nn&&!vt||on&&!Sn));if(clearTimeout(F.timer),F.timer=0,F.ctx&&sa){F.stale=!1,F.key=Tn,F.at=Mt,F.size=`${ee.width}:${ee.height}`,F.lx=it,F.ly=wt,F.sx=scrollX,F.sy=scrollY;const mt=u?0:Z,It=u?0:Ie,go=Math.round(mt*Ee.a),xo=Math.round(It*Ee.d);F.ex=go,F.ey=xo,F.a=Ee.a,F.d=Ee.d,F.e=Ee.e,F.f=Ee.f,F.box={left:-Ze-mt,top:-pt-It,right:he+Ze+mt,bottom:ie+Qt+It};const br={left:Pe.left-mt,top:Pe.top-It,right:Pe.right+mt,bottom:Pe.bottom+It};(F.canvas.width!==ee.width+2*go||F.canvas.height!==ee.height+2*xo)&&(F.canvas.width=ee.width+2*go,F.canvas.height=ee.height+2*xo);const zo=F.others<4||F.taken%24<2;F.taken++,zo||(F.notes.length=0);const _o=zo?tf(F.ctx,F.notes):F.ctx;_o.setTransform(1,0,0,1,0,0),_o.clearRect(0,0,F.canvas.width,F.canvas.height),_o.setTransform(Ee.a,Ee.b,Ee.c,Ee.d,Ee.e+go,Ee.f+xo);const In={pinned:[],touched:!1,loose:!1,text:!1,within:{left:it,top:wt,right:it+he,bottom:wt+ie}};Wl(_o,kn,{origin:{left:it,top:wt},region:br,pinnedIn:Pe,skip:Xn=>{var Lt;return Xn===W||Xn.hasAttribute("data-glass-skip")||!!((Lt=fe.near)!=null&&Lt.includes(Xn))||!!h&&Xn.matches(h)},onStale:()=>{F.stale=!0,fe.dirty=!0,Se.wake()},found:In,seen:gr}),_n=zo&&nf(),zo&&(F.others=_n?0:F.others+1),_n||F.changes++,(j.current.covers||j.current.surfaced==="hybrid")&&ka(In.text),ve&&Po({x:Ee.e+go,y:Ee.f+xo,a:Ee.a,d:Ee.d}),F.pinned=In.pinned,F.rigid=!In.loose,F.painted=[],F.pins=[];for(const Xn of In.touched?In.pinned:[]){const Lt=Xn.getBoundingClientRect();Lt.width>0&&Lt.height>0&&Lt.right>Pe.left&&Lt.left<Pe.right&&Lt.bottom>Pe.top&&Lt.top<Pe.bottom&&(F.painted.push(Xn),F.pins.push({left:Lt.left-it,top:Lt.top-wt,right:Lt.right-it,bottom:Lt.bottom-wt}))}}const ke=Oe&&!sa,Uo=ke?-Math.round(F.ex+F.a*Ft+F.e-Ee.e):-F.ex,Na=ke?-Math.round(F.ey+F.d*_t+F.f-Ee.f):-F.ey,At=`${ee.width}:${ee.height}:${Uo}:${Na}`,Ua=At!==F.read;F.read=At;const za=tn||Ua||sa&&!_n;return(za||!st)&&(Me.fillStyle=yt,Me.fillRect(-Ze,-pt,he+2*Ze+ta,ie+pt+Qt),Me.save(),Me.setTransform(1,0,0,1,0,0),Me.drawImage(F.canvas,Uo,Na),Me.restore()),(ke?!vt||!Et&&Mt-F.at>Fr.after:Sn&&on&&!sa)&&vf(mt=>F.timer=mt,()=>{F.stale=!0,fe.repaint=!0,Se.wake()}),ke&&Ua&&(Hl=Mt),za||_n&&"same"},refract:at(44,37,mo)*Math.max(0,(D==null?void 0:D.refraction)??1),magnify:Math.max(0,(D==null?void 0:D.magnify)??0),dispersion:Math.max(0,(D==null?void 0:D.dispersion)??.12),blurCenter:Math.max(0,(D==null?void 0:D.clearBlur)??.35),blurEdge:Math.max(0,(D==null?void 0:D.clearBlurEdge)??2.2),frost:de?0:La,blur:de?de.frost??To.frost:$r,blurMix:D==null?void 0:D.frostMix,radial:(D==null?void 0:D.bendMode)==="radial"?.065*Math.max(0,(D==null?void 0:D.refraction)??1):void 0,bezel:Le}:void 0,screenX:po.left+po.width/2,screenY:po.top+po.height/2,scale:po.width/Math.max(he*Jt,.001)}},drawn:()=>{Kn||(Kn=!0,W.dataset.glassReady="")},lost:()=>{delete W.dataset.glassReady,Kn||delete W.dataset.glassTone,fe.grow=1}},Ra=()=>W.matches(":disabled, [aria-disabled='true']"),qt=()=>{fe.dirty=!0,Se.wake()};Ge.current=qt,Xe.current=()=>{!x||W.matches(":disabled")||(Bt&&ae.current==="merged"&&ut.x>=ol?lo=!0:wa(),qt())},Ye.current=()=>{!x||W.matches(":disabled")||(Yn&&(Wt.v+=Sr.x,rn.v+=Sr.y),ln=Math.max(0,Te.current??nl),Se.light(fe),qt())},el.set(W,()=>{Se.light(fe),qt()}),tl.set(W,(X,we,re)=>{Lo!==re&&(fe.dirty=!0),Lo=re,fe.pulled={x:0,y:0,sx:X,sy:we},fe.repaint=!0,Se.wake()});const _r=()=>{el.delete(W),tl.delete(W)},cr=()=>{!x||Ra()||(oo=!0,Se.wake())},ft=()=>{oo=!1,Se.wake()},un=X=>{!x||X.pointerType!=="mouse"||Ra()||(Yn=!0,qt())},uo=()=>{oo=!1,Yn=!1,qt()},C=(g?W.closest(g):null)??W;C!==W&&(fe.pressArea=C),C.addEventListener("pointerdown",cr),C.addEventListener("pointerup",ft),C.addEventListener("pointercancel",ft),C.addEventListener("pointerenter",un),C.addEventListener("pointerleave",uo);const ur=new IntersectionObserver(X=>{const we=X[X.length-1];fe.visible=we.isIntersecting;const{width:re,height:ge}=we.boundingClientRect;pe&&fe.parts&&!fe.parts.includes("pass")&&re*ge*Math.min(window.devicePixelRatio||1,2)**2>=12e4&&Se.prepare(fe.parts=[...fe.parts,"pass"]),qt()});ur.observe(W);const Oo=new ResizeObserver(qt);Oo.observe(W),W.addEventListener("glass-measure",qt);const gt=new MutationObserver(qt);gt.observe(W,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});const Nt=X=>{const we=X.target instanceof Element?X.target:null;if(!we)F.scrolled=!0;else if(we.contains(W))F.stale=!0;else{const re=we.getBoundingClientRect(),ge=Ce.getBoundingClientRect();if(!(re.right>ge.left&&re.left<ge.right&&re.bottom>ge.top&&re.top<ge.bottom))return}fe.repaint=!0,Se.wake()};pe&&addEventListener("scroll",Nt,{passive:!0,capture:!0});const Rt=[];if(pe){const{surfaced:X,surfacedDark:we,optics:re,squircle:ge,restHeight:xt}=j.current;let $e=!1;if(X==="hybrid"){const[fn,Ut,Un]=Se.resolveColor(Oi(W.parentElement));$e=.2126*fn+.7152*Ut+.0722*Un<=.5}const dt=$e?we:X,ht=!!dt&&dt!=="liquid";ht?Rt.push("face"):re!=null&&re.frame&&Rt.push("frame"),ht&&$e&&Rt.push("lit"),!ht&&(re!=null&&re.bendMode)&&re.bendMode!=="edge"&&Rt.push("bend"),(ge||re!=null&&re.frame||re!=null&&re.bendMode||xt!==void 0)&&Rt.push("pass")}const rt=ae.current==="merged"&&!!W.querySelector(':scope > :is([data-glass-drop="beside"], [data-glass-drop="above"])');return fe.parts=ae.current==="apart"||rt?[...Rt,"drops"]:Rt,Se.add(fe),ae.current==="merged"&&!rt&&Se.prepare([...Rt,"drops"],!0),()=>{Se.remove(fe),clearTimeout(F.timer),clearTimeout(Mn),clearTimeout(Jn),me.clearRect(0,0,Ce.width,Ce.height),ur.disconnect(),Oo.disconnect(),W.removeEventListener("glass-measure",qt),gt.disconnect(),removeEventListener("scroll",Nt,{capture:!0}),C.removeEventListener("pointerdown",cr),C.removeEventListener("pointerup",ft),C.removeEventListener("pointercancel",ft),C.removeEventListener("pointerenter",un),C.removeEventListener("pointerleave",uo),delete W.dataset.glassReady,delete W.dataset.glassTone,W.style.removeProperty("--glass-bend");for(const X of Fe)for(const we of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])X.el.style.removeProperty(we);Ce.style.scale="",Ge.current=null,Ye.current=null,Xe.current=null,_r()}},[t,s,u,Z,Ie,ye,h,g,m,x,v,S]),_e.jsxs(_e.Fragment,{children:[_e.jsx(yf,{}),_e.jsx("canvas",{ref:ue,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}const Mf={sm:"h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",md:"h-10 gap-2 px-5 text-sm [&_svg]:size-4",lg:"h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",xl:"h-16 gap-2.5 px-8 text-lg [&_svg]:size-5"},Ef={clear:"border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""};function rl({children:t,material:e="clear",surface:o,size:r="md",icon:s,iconPosition:u="end",tint:c,pull:h=!0,asChild:g=!1,tempo:m,className:x="",type:v="button",...R}){const y=g?`${te.Children.only(t).props.className??""} ${x}`:x,M=`inline-flex shrink-0 cursor-pointer items-center justify-center ${/(^|\s)!?rounded-/.test(y)?"":"rounded-full"} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${Mf[r]} ${Ef[e]}`,O=Bs(o,c===void 0&&!y.includes("--glass-tint")?jl:"liquid"),$=G=>_e.jsxs(_e.Fragment,{children:[_e.jsx(wf,{material:e,surface:O,tint:c,pull:h}),s&&u==="start"&&_e.jsx(Ar,{children:s}),_e.jsx(Ar,{children:G}),s&&u==="end"&&_e.jsx(Ar,{children:s})]});if(g){const G=te.Children.only(t);return te.cloneElement(G,{...R,"data-glass-host":"","data-glass-tempo":m,className:`${M} ${G.props.className??""} ${x}`},$(G.props.children))}return _e.jsx(Ou,{"data-glass-host":"","data-glass-tempo":m,type:v,className:`${M} ${x}`,...R,children:$(t)})}const qf=Object.freeze(Object.defineProperty({__proto__:null,GlassButton:rl,default:rl},Symbol.toStringTag,{value:"Module"}));export{Pu as A,vu as B,Fl as C,zf as D,_f as E,Xf as F,If as G,Bu as H,vs as I,Ol as J,Bs as K,wf as L,$f as M,Wf as N,rl as O,qf as P,Bf as a,uu as b,Ff as c,Af as d,Pf as e,Sc as f,Nf as g,wc as h,Cc as i,fu as j,Uf as k,Sf as l,Tf as m,ul as n,Rc as o,Rf as p,ic as q,Df as r,Lf as s,lu as t,sc as u,au as v,Ec as w,Of as x,eu as y,Cf as z};
