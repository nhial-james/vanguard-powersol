/* (c) 2026 Nhial James. Shows the preview to visitors. Copying this work, or using it with AI tools, is not permitted without written permission. */
(async()=>{const b=document.body,s=document.getElementById("s"),root=new URL(b.dataset.r||"./",location.href).href,u=x=>Uint8Array.from(atob(x),c=>c.charCodeAt(0));
const bot=navigator.webdriver||/bot|crawl|spider|scrap|headless|GPT|Claude|anthropic|Perplexity|python|curl|wget/i.test(navigator.userAgent.replace(/cubot/gi,""));
if(bot){s.textContent="Automated tools are not allowed to open or copy this preview.";return}
if(!("DecompressionStream" in window)){s.textContent="Please update your browser, or open this link in Chrome.";return}
const get=async(q,n=3)=>{try{const x=await fetch(q);if(!x.ok)throw 0;return new Uint8Array(await x.arrayBuffer())}catch(e){if(n<1)throw e;await new Promise(z=>setTimeout(z,700));return get(q,n-1)}};
const m=u("7QJaQmbGHHFMt/QNOo3pIpVxVIzG6bO9+stOhcH3uVU="),x=u("yrnKoKYgkUsTxLQ3uIIHyzE43bZ0bHeJYxkCnUF7lY4="),key=crypto.subtle.importKey("raw",x.map((v,i)=>v^m[i]),"AES-GCM",false,["decrypt"]);
const dec=async d=>crypto.subtle.decrypt({name:"AES-GCM",iv:d.slice(0,12)},await key,d.slice(12));
const txt=async d=>new Response(new Blob([await dec(d)]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
let ids;const C={},kind=k=>k.endsWith("png")?"image/png":k.endsWith("avif")?"image/avif":"image/webp";
const pic=v=>{const k=new URL(v,location.href).href.slice(root.length).split("?")[0];return C[k]||(C[k]=ids.then(I=>I[k]?get(root+"i/"+I[k]+".bin"):Promise.reject()).then(dec).then(d=>URL.createObjectURL(new Blob([d],{type:kind(k)}))).catch(e=>{delete C[k];throw e}))};
const parts=t=>t.split(",").map(q=>q.trim().split(/\s+/)),pick=(set,sizes)=>{let w=innerWidth;for(const z of(sizes||"100vw").split(",")){const k=z.trim().match(/^(\([^)]*\)(?: and \([^)]*\))*)?\s*([\d.]+)(vw|px|rem)$/);if(k&&(!k[1]||matchMedia(k[1]).matches)){w=k[3]=="vw"?innerWidth*k[2]/100:k[3]=="rem"?k[2]*16:+k[2];break}}w*=Math.min(devicePixelRatio||1,2);const L=parts(set);return(L.find(q=>parseFloat(q[1]||1e9)>=w*.9)||L[L.length-1])[0]};
const D=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,"src"),set=(i,v)=>D.set.call(i,v);
Object.defineProperty(HTMLImageElement.prototype,"src",{configurable:true,enumerable:true,get(){return D.get.call(this)},set(v){v=String(v);if(/^(data|blob):/.test(v)||!/\.(webp|png|avif)$/.test(v))return set(this,v);pic(v).then(q=>set(this,q),()=>this.dispatchEvent(new Event("error")))}});
const list=i=>{const L=[],p=i.parentElement;if(p&&p.tagName=="PICTURE")for(const o of p.querySelectorAll("source"))if(!o.media||matchMedia(o.media).matches)L.push(pick(o.dataset.qs,o.sizes));L.push(i.dataset.qs?pick(i.dataset.qs,i.dataset.qz):i.dataset.q);return L};
const show=i=>{if(i._q)return;i._q=1;const L=list(i),go=(n,t)=>{if(n>=L.length)return;pic(L[n]).then(v=>{i.onerror=()=>{i.onerror=null;go(n+1,0)};set(i,v);i.dataset.on=1}).catch(()=>t<2?setTimeout(()=>go(n,t+1),2000):go(n+1,0))};go(0,0)};
try{const J=b.dataset.b.split(" ").map(f=>get(root+f).then(txt).then(JSON.parse));ids=J[0].then(a=>a.ids);const h=await txt(u(b.dataset.p)),A=Object.assign({},...await Promise.all(J));
const out=h.replace(/<!--(css|js):([\w-]+)-->/g,(q,t,n)=>t=="css"?"<style>"+A[n].replaceAll("__R__",b.dataset.r)+"</style>":"<script>"+A[n]+"\n<\/script>");
document.open();document.write(out);document.close();
const io=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);show(e.target);let p=e.target.parentElement;for(let k=0;p&&k<6;k++,p=p.parentElement)if(p.scrollWidth>p.clientWidth+40&&p.clientWidth){p.querySelectorAll("img[data-q]").forEach(show);break}}}),{rootMargin:"700px 500px"});
const scan=n=>{if(n.nodeType!=1)return;const L=[...n.querySelectorAll("img[data-q]")];if(n.matches("img[data-q]"))L.push(n);for(const i of L)i.hasAttribute("fetchpriority")||i.loading!="lazy"?show(i):io.observe(i)};
scan(document.documentElement);new MutationObserver(M=>M.forEach(q=>q.addedNodes.forEach(scan))).observe(document.documentElement,{childList:true,subtree:true});
if(location.hash.length>1&&!location.hash.startsWith("#/")){const t=document.getElementById(location.hash.slice(1));if(t)t.scrollIntoView()}
}catch(e){if(s.isConnected)s.textContent="The connection was interrupted. Please reload the page."}})();
