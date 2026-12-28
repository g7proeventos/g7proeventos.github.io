/* G7PRO - contador de visitas anônimo v0.1 (sem nome, sem IP) */
(function(){try{
if(location.protocol==="file:"||navigator.webdriver)return;
var C=window.G7PRO_CONFIG||{},url=String(C.URL_API_VISITAS||C.URL_API_CADASTRO||C.URL_API||"").split("#")[0].trim();
if(url.indexOf("script.google.com")===-1)return;
var p=location.pathname.split("/").filter(function(x){return x&&!/\.html?$/i.test(x);});
if(p.length&&/\.github\.io$/i.test(location.hostname))p.shift();
var pagina=(p.join("/")||"inicio").toLowerCase();
var q=new URLSearchParams(location.search),u=(q.get("utm_source")||"").toLowerCase(),r=(document.referrer||"").toLowerCase(),o="DIRETO";
if(q.get("qr")!==null||/qr/.test(u))o="QRCODE";
else if(/instagram/.test(r+u))o="INSTAGRAM";
else if(/whatsapp|wa\.me|whats/.test(r+u))o="WHATSAPP";
else if(/facebook|fb\.com/.test(r))o="FACEBOOK";
else if(/google\./.test(r))o="GOOGLE";
else if(r)o=r.indexOf(location.hostname)===-1?"OUTRO":"INTERNO";
var hoje=new Date().toISOString().substring(0,10),novo=false;
try{if(localStorage.getItem("g7pro_visita")!==hoje){localStorage.setItem("g7pro_visita",hoje);novo=true;}}catch(e){}
var c=JSON.stringify({acao:"visita",pagina:pagina,origem:o,novo:novo});
if(!(navigator.sendBeacon&&navigator.sendBeacon(url,new Blob([c],{type:"text/plain;charset=UTF-8"}))))fetch(url,{method:"POST",body:c,mode:"no-cors",keepalive:true}).catch(function(){});
}catch(e){}})();
