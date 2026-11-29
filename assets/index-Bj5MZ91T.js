(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();function _f(){try{return globalThis.localStorage??null}catch{return null}}function xf(n,t){try{return n?.getItem(t)??null}catch{return null}}function th(n,t,e){try{return n?(n.setItem(t,e),!0):!1}catch{return!1}}async function yf(){try{const n=globalThis.navigator?.storage;return n?.persist?await n.persisted()?!0:await n.persist():!1}catch{return!1}}const La=8,eh="sixthsky.save",qu="sixthsky-save";function $u(n=new Date){const t=n.toISOString();return{version:La,createdAt:t,updatedAt:t,pilot:{callsign:"Rookie",level:1,xp:0},unlocks:["warden"],settings:{assist:"assisted",invertPitch:!1,sensitivity:1,quality:"medium",reducedMotion:!1,sound:!0,gyro:!1,touchLayout:"standard",mouseAim:!1,hudMode:"full",difficulty:"rookie",jet:"warden"},stats:{flights:0,flightSeconds:0,lastExportAt:null,duelsWon:0,duelsLost:0,skirmishesWon:0,skirmishesLost:0},academy:[],campaign:[]}}const Mf={1:n=>{const t=n.stats&&typeof n.stats=="object"?n.stats:{};t.duelsWon=typeof t.duelsWon=="number"?t.duelsWon:0,t.duelsLost=typeof t.duelsLost=="number"?t.duelsLost:0,n.stats=t},2:n=>{const t=n.settings&&typeof n.settings=="object"?n.settings:{};typeof t.sound!="boolean"&&(t.sound=!0),typeof t.gyro!="boolean"&&(t.gyro=!1),t.touchLayout!=="standard"&&t.touchLayout!=="mirrored"&&(t.touchLayout="standard"),n.settings=t},3:n=>{const t=n.settings&&typeof n.settings=="object"?n.settings:{};typeof t.mouseAim!="boolean"&&(t.mouseAim=!1),["full","combat","minimal"].includes(t.hudMode)||(t.hudMode="full"),["trainee","rookie","veteran","ace"].includes(t.difficulty)||(t.difficulty="rookie"),n.settings=t},4:n=>{const t={"f-47":"warden","fa-xx":"warden-n","f/a-xx":"warden-n","j-36":"monolith","j-50":"ronin","su-x":"harrow"};Array.isArray(n.unlocks)&&(n.unlocks=[...new Set(n.unlocks.map(e=>typeof e=="string"?t[e]??e:e))])},5:n=>{Array.isArray(n.academy)||(n.academy=[]);const t=n.stats&&typeof n.stats=="object"?n.stats:{};typeof t.skirmishesWon!="number"&&(t.skirmishesWon=0),typeof t.skirmishesLost!="number"&&(t.skirmishesLost=0),n.stats=t},6:n=>{const t=n.settings&&typeof n.settings=="object"?n.settings:{};["warden","monolith","harrow"].includes(t.jet)||(t.jet="warden"),n.settings=t},7:n=>{Array.isArray(n.campaign)||(n.campaign=[])}},Jr=(n,t)=>typeof n=="boolean"?n:t,Fn=(n,t,e=-1/0,i=1/0)=>typeof n=="number"&&Number.isFinite(n)?Math.min(i,Math.max(e,n)):t,Sf=(n,t)=>typeof n=="string"&&n.length<=40?n:t,nr=(n,t,e)=>t.includes(n)?n:e,oo=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:{};function Ef(n){const t=$u(),e=oo(n.pilot),i=oo(n.settings),r=oo(n.stats);return{version:La,createdAt:typeof n.createdAt=="string"?n.createdAt:t.createdAt,updatedAt:typeof n.updatedAt=="string"?n.updatedAt:t.updatedAt,pilot:{callsign:Sf(e.callsign,t.pilot.callsign),level:Math.floor(Fn(e.level,t.pilot.level,1,999)),xp:Math.floor(Fn(e.xp,t.pilot.xp,0))},unlocks:Array.isArray(n.unlocks)?n.unlocks.filter(s=>typeof s=="string"):t.unlocks,settings:{assist:nr(i.assist,["assisted","standard","manual"],t.settings.assist),invertPitch:Jr(i.invertPitch,t.settings.invertPitch),sensitivity:Fn(Number(i.sensitivity),t.settings.sensitivity,.5,2),quality:nr(i.quality,["low","medium","high"],t.settings.quality),reducedMotion:Jr(i.reducedMotion,t.settings.reducedMotion),sound:Jr(i.sound,t.settings.sound),gyro:Jr(i.gyro,t.settings.gyro),touchLayout:nr(i.touchLayout,["standard","mirrored"],t.settings.touchLayout),mouseAim:Jr(i.mouseAim,t.settings.mouseAim),hudMode:nr(i.hudMode,["full","combat","minimal"],t.settings.hudMode),difficulty:nr(i.difficulty,["trainee","rookie","veteran","ace"],t.settings.difficulty),jet:nr(i.jet,["warden","monolith","harrow"],t.settings.jet)},stats:{flights:Math.floor(Fn(r.flights,0,0)),flightSeconds:Math.floor(Fn(r.flightSeconds,0,0)),lastExportAt:typeof r.lastExportAt=="string"?r.lastExportAt:null,duelsWon:Math.floor(Fn(r.duelsWon,0,0)),duelsLost:Math.floor(Fn(r.duelsLost,0,0)),skirmishesWon:Math.floor(Fn(r.skirmishesWon,0,0)),skirmishesLost:Math.floor(Fn(r.skirmishesLost,0,0))},academy:Array.isArray(n.academy)?[...new Set(n.academy.filter(s=>typeof s=="string"&&s.length<=40))]:[],campaign:Array.isArray(n.campaign)?[...new Set(n.campaign.filter(s=>typeof s=="string"&&s.length<=40))]:[]}}function Yu(n){return JSON.stringify(n)}function dc(n){if(!n)return{ok:!1,reason:"empty"};let t;try{t=JSON.parse(n)}catch{return{ok:!1,reason:"corrupt"}}if(!t||typeof t!="object"||Array.isArray(t))return{ok:!1,reason:"corrupt"};const e=t;let i=typeof e.version=="number"?e.version:0;if(i>La)return{ok:!1,reason:"future"};for(;i<La;){const r=Mf[i];r&&r(e),i+=1,e.version=i}return{ok:!0,save:Ef(e)}}function wf(n,t=new Date){return JSON.stringify({tag:qu,exportedAt:t.toISOString(),save:n},null,2)}function bf(n){let t;try{t=JSON.parse(n)}catch{return{ok:!1,reason:"corrupt"}}const e=t;return!e||e.tag!==qu||typeof e.save!="object"?{ok:!1,reason:"not-a-save"}:dc(JSON.stringify(e.save))}const Tf="sixthsky.save.backup";class Af{constructor(t=_f()){this.store=t}problem=null;load(){const t=xf(this.store,eh),e=dc(t);return e.ok?(this.problem=null,e.save):(e.reason==="future"?this.problem="future":e.reason==="corrupt"?(this.problem="corrupt",t&&th(this.store,Tf,t)):this.problem=null,$u())}write(t,e=new Date){return this.problem==="future"?!1:(t.updatedAt=e.toISOString(),th(this.store,eh,Yu(t)))}replace(t,e=new Date){return this.problem=null,this.write(t,e)}}const Rf=864e5;function Cf(n,t=new Date){if(n.stats.flights<3)return!1;const e=n.stats.lastExportAt?Date.parse(n.stats.lastExportAt):Date.parse(n.createdAt);return t.getTime()-e>14*Rf}const Pf=n=>{let t="";for(const e of n)t+=String.fromCharCode(e);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")},Lf=n=>{const t=atob(n.replace(/-/g,"+").replace(/_/g,"/")+"===".slice((n.length+3)%4));return Uint8Array.from(t,e=>e.charCodeAt(0))};async function Ku(n,t){const e=new Response(new Blob([n]).stream().pipeThrough(t));return new Uint8Array(await e.arrayBuffer())}async function ju(n,t){const e=new TextEncoder().encode(t),i=typeof CompressionStream<"u";return n+(i?"z":"r")+Pf(i?await Ku(e,new CompressionStream("deflate-raw")):e)}async function Ju(n,t){try{const e=t.replace(/\s+/g,"");if(!e.startsWith(n))return null;const i=e[n.length];if(i!=="z"&&i!=="r")return null;const r=Lf(e.slice(n.length+1));return new TextDecoder("utf-8",{fatal:!0}).decode(i==="z"?await Ku(r,new DecompressionStream("deflate-raw")):r)}catch{return null}}const fc="SX",nl="save=",Df=n=>ju(fc,Yu(n));async function Zu(n){const t=await Ju(fc,n);return t===null?{ok:!1,reason:"not-a-save"}:dc(t)}const If=(n,t)=>`${n.split("#")[0]}#${nl}${t}`;function Qu(n){const t=n.trim(),e=t.indexOf(`#${nl}`),i=e>=0?t.slice(e+nl.length+1):t;return i.startsWith(fc)?i:null}const Uf="0.15.0",us="202611291601";async function Nf(n=(e,i)=>fetch(e,i),t=us){try{const e=await n(`./version.json?t=${Date.now()}`,{cache:"no-store"});if(!e.ok)return{available:!1,latest:null};const i=await e.json();return typeof i.version!="string"||typeof i.build!="string"?{available:!1,latest:null}:{available:i.build!==t,latest:i.version}}catch{return{available:!1,latest:null}}}function Of(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var lo={exports:{}},nh;function Ff(){return nh||(nh=1,(function(n,t){var e=(function(){var i=function(D,R){var E=236,C=17,x=D,g=s[R],y=null,w=0,I=null,U=[],N={},H=function(W,Y){w=x*4+17,y=(function(G){for(var J=new Array(G),O=0;O<G;O+=1){J[O]=new Array(G);for(var q=0;q<G;q+=1)J[O][q]=null}return J})(w),$(0,0),$(w-7,0),$(0,w-7),ht(),ot(),Ft(W,Y),x>=7&&xt(W),I==null&&(I=ft(x,g,U)),Xt(I,Y)},$=function(W,Y){for(var G=-1;G<=7;G+=1)if(!(W+G<=-1||w<=W+G))for(var J=-1;J<=7;J+=1)Y+J<=-1||w<=Y+J||(0<=G&&G<=6&&(J==0||J==6)||0<=J&&J<=6&&(G==0||G==6)||2<=G&&G<=4&&2<=J&&J<=4?y[W+G][Y+J]=!0:y[W+G][Y+J]=!1)},V=function(){for(var W=0,Y=0,G=0;G<8;G+=1){H(!0,G);var J=o.getLostPoint(N);(G==0||W>J)&&(W=J,Y=G)}return Y},ot=function(){for(var W=8;W<w-8;W+=1)y[W][6]==null&&(y[W][6]=W%2==0);for(var Y=8;Y<w-8;Y+=1)y[6][Y]==null&&(y[6][Y]=Y%2==0)},ht=function(){for(var W=o.getPatternPosition(x),Y=0;Y<W.length;Y+=1)for(var G=0;G<W.length;G+=1){var J=W[Y],O=W[G];if(y[J][O]==null)for(var q=-2;q<=2;q+=1)for(var P=-2;P<=2;P+=1)q==-2||q==2||P==-2||P==2||q==0&&P==0?y[J+q][O+P]=!0:y[J+q][O+P]=!1}},xt=function(W){for(var Y=o.getBCHTypeNumber(x),G=0;G<18;G+=1){var J=!W&&(Y>>G&1)==1;y[Math.floor(G/3)][G%3+w-8-3]=J}for(var G=0;G<18;G+=1){var J=!W&&(Y>>G&1)==1;y[G%3+w-8-3][Math.floor(G/3)]=J}},Ft=function(W,Y){for(var G=g<<3|Y,J=o.getBCHTypeInfo(G),O=0;O<15;O+=1){var q=!W&&(J>>O&1)==1;O<6?y[O][8]=q:O<8?y[O+1][8]=q:y[w-15+O][8]=q}for(var O=0;O<15;O+=1){var q=!W&&(J>>O&1)==1;O<8?y[8][w-O-1]=q:O<9?y[8][15-O-1+1]=q:y[8][15-O-1]=q}y[w-8][8]=!W},Xt=function(W,Y){for(var G=-1,J=w-1,O=7,q=0,P=o.getMaskFunction(Y),at=w-1;at>0;at-=2)for(at==6&&(at-=1);;){for(var rt=0;rt<2;rt+=1)if(y[J][at-rt]==null){var pt=!1;q<W.length&&(pt=(W[q]>>>O&1)==1);var tt=P(J,at-rt);tt&&(pt=!pt),y[J][at-rt]=pt,O-=1,O==-1&&(q+=1,O=7)}if(J+=G,J<0||w<=J){J-=G,G=-G;break}}},et=function(W,Y){for(var G=0,J=0,O=0,q=new Array(Y.length),P=new Array(Y.length),at=0;at<Y.length;at+=1){var rt=Y[at].dataCount,pt=Y[at].totalCount-rt;J=Math.max(J,rt),O=Math.max(O,pt),q[at]=new Array(rt);for(var tt=0;tt<q[at].length;tt+=1)q[at][tt]=255&W.getBuffer()[tt+G];G+=rt;var Lt=o.getErrorCorrectPolynomial(pt),_t=c(q[at],Lt.getLength()-1),L=_t.mod(Lt);P[at]=new Array(Lt.getLength()-1);for(var tt=0;tt<P[at].length;tt+=1){var S=tt+L.getLength()-P[at].length;P[at][tt]=S>=0?L.getAt(S):0}}for(var X=0,tt=0;tt<Y.length;tt+=1)X+=Y[tt].totalCount;for(var nt=new Array(X),lt=0,tt=0;tt<J;tt+=1)for(var at=0;at<Y.length;at+=1)tt<q[at].length&&(nt[lt]=q[at][tt],lt+=1);for(var tt=0;tt<O;tt+=1)for(var at=0;at<Y.length;at+=1)tt<P[at].length&&(nt[lt]=P[at][tt],lt+=1);return nt},ft=function(W,Y,G){for(var J=h.getRSBlocks(W,Y),O=u(),q=0;q<G.length;q+=1){var P=G[q];O.put(P.getMode(),4),O.put(P.getLength(),o.getLengthInBits(P.getMode(),W)),P.write(O)}for(var at=0,q=0;q<J.length;q+=1)at+=J[q].dataCount;if(O.getLengthInBits()>at*8)throw"code length overflow. ("+O.getLengthInBits()+">"+at*8+")";for(O.getLengthInBits()+4<=at*8&&O.put(0,4);O.getLengthInBits()%8!=0;)O.putBit(!1);for(;!(O.getLengthInBits()>=at*8||(O.put(E,8),O.getLengthInBits()>=at*8));)O.put(C,8);return et(O,J)};N.addData=function(W,Y){Y=Y||"Byte";var G=null;switch(Y){case"Numeric":G=d(W);break;case"Alphanumeric":G=f(W);break;case"Byte":G=v(W);break;case"Kanji":G=_(W);break;default:throw"mode:"+Y}U.push(G),I=null},N.isDark=function(W,Y){if(W<0||w<=W||Y<0||w<=Y)throw W+","+Y;return y[W][Y]},N.getModuleCount=function(){return w},N.make=function(){if(x<1){for(var W=1;W<40;W++){for(var Y=h.getRSBlocks(W,g),G=u(),J=0;J<U.length;J++){var O=U[J];G.put(O.getMode(),4),G.put(O.getLength(),o.getLengthInBits(O.getMode(),W)),O.write(G)}for(var q=0,J=0;J<Y.length;J++)q+=Y[J].dataCount;if(G.getLengthInBits()<=q*8)break}x=W}H(!1,V())},N.createTableTag=function(W,Y){W=W||2,Y=typeof Y>"u"?W*4:Y;var G="";G+='<table style="',G+=" border-width: 0px; border-style: none;",G+=" border-collapse: collapse;",G+=" padding: 0px; margin: "+Y+"px;",G+='">',G+="<tbody>";for(var J=0;J<N.getModuleCount();J+=1){G+="<tr>";for(var O=0;O<N.getModuleCount();O+=1)G+='<td style="',G+=" border-width: 0px; border-style: none;",G+=" border-collapse: collapse;",G+=" padding: 0px; margin: 0px;",G+=" width: "+W+"px;",G+=" height: "+W+"px;",G+=" background-color: ",G+=N.isDark(J,O)?"#000000":"#ffffff",G+=";",G+='"/>';G+="</tr>"}return G+="</tbody>",G+="</table>",G},N.createSvgTag=function(W,Y,G,J){var O={};typeof arguments[0]=="object"&&(O=arguments[0],W=O.cellSize,Y=O.margin,G=O.alt,J=O.title),W=W||2,Y=typeof Y>"u"?W*4:Y,G=typeof G=="string"?{text:G}:G||{},G.text=G.text||null,G.id=G.text?G.id||"qrcode-description":null,J=typeof J=="string"?{text:J}:J||{},J.text=J.text||null,J.id=J.text?J.id||"qrcode-title":null;var q=N.getModuleCount()*W+Y*2,P,at,rt,pt,tt="",Lt;for(Lt="l"+W+",0 0,"+W+" -"+W+",0 0,-"+W+"z ",tt+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',tt+=O.scalable?"":' width="'+q+'px" height="'+q+'px"',tt+=' viewBox="0 0 '+q+" "+q+'" ',tt+=' preserveAspectRatio="xMinYMin meet"',tt+=J.text||G.text?' role="img" aria-labelledby="'+At([J.id,G.id].join(" ").trim())+'"':"",tt+=">",tt+=J.text?'<title id="'+At(J.id)+'">'+At(J.text)+"</title>":"",tt+=G.text?'<description id="'+At(G.id)+'">'+At(G.text)+"</description>":"",tt+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',tt+='<path d="',rt=0;rt<N.getModuleCount();rt+=1)for(pt=rt*W+Y,P=0;P<N.getModuleCount();P+=1)N.isDark(rt,P)&&(at=P*W+Y,tt+="M"+at+","+pt+Lt);return tt+='" stroke="transparent" fill="black"/>',tt+="</svg>",tt},N.createDataURL=function(W,Y){W=W||2,Y=typeof Y>"u"?W*4:Y;var G=N.getModuleCount()*W+Y*2,J=Y,O=G-Y;return M(G,G,function(q,P){if(J<=q&&q<O&&J<=P&&P<O){var at=Math.floor((q-J)/W),rt=Math.floor((P-J)/W);return N.isDark(rt,at)?0:1}else return 1})},N.createImgTag=function(W,Y,G){W=W||2,Y=typeof Y>"u"?W*4:Y;var J=N.getModuleCount()*W+Y*2,O="";return O+="<img",O+=' src="',O+=N.createDataURL(W,Y),O+='"',O+=' width="',O+=J,O+='"',O+=' height="',O+=J,O+='"',G&&(O+=' alt="',O+=At(G),O+='"'),O+="/>",O};var At=function(W){for(var Y="",G=0;G<W.length;G+=1){var J=W.charAt(G);switch(J){case"<":Y+="&lt;";break;case">":Y+="&gt;";break;case"&":Y+="&amp;";break;case'"':Y+="&quot;";break;default:Y+=J;break}}return Y},gt=function(W){var Y=1;W=typeof W>"u"?Y*2:W;var G=N.getModuleCount()*Y+W*2,J=W,O=G-W,q,P,at,rt,pt,tt={"██":"█","█ ":"▀"," █":"▄","  ":" "},Lt={"██":"▀","█ ":"▀"," █":" ","  ":" "},_t="";for(q=0;q<G;q+=2){for(at=Math.floor((q-J)/Y),rt=Math.floor((q+1-J)/Y),P=0;P<G;P+=1)pt="█",J<=P&&P<O&&J<=q&&q<O&&N.isDark(at,Math.floor((P-J)/Y))&&(pt=" "),J<=P&&P<O&&J<=q+1&&q+1<O&&N.isDark(rt,Math.floor((P-J)/Y))?pt+=" ":pt+="█",_t+=W<1&&q+1>=O?Lt[pt]:tt[pt];_t+=`
`}return G%2&&W>0?_t.substring(0,_t.length-G-1)+Array(G+1).join("▀"):_t.substring(0,_t.length-1)};return N.createASCII=function(W,Y){if(W=W||1,W<2)return gt(Y);W-=1,Y=typeof Y>"u"?W*2:Y;var G=N.getModuleCount()*W+Y*2,J=Y,O=G-Y,q,P,at,rt,pt=Array(W+1).join("██"),tt=Array(W+1).join("  "),Lt="",_t="";for(q=0;q<G;q+=1){for(at=Math.floor((q-J)/W),_t="",P=0;P<G;P+=1)rt=1,J<=P&&P<O&&J<=q&&q<O&&N.isDark(at,Math.floor((P-J)/W))&&(rt=0),_t+=rt?pt:tt;for(at=0;at<W;at+=1)Lt+=_t+`
`}return Lt.substring(0,Lt.length-1)},N.renderTo2dContext=function(W,Y){Y=Y||2;for(var G=N.getModuleCount(),J=0;J<G;J++)for(var O=0;O<G;O++)W.fillStyle=N.isDark(J,O)?"black":"white",W.fillRect(J*Y,O*Y,Y,Y)},N};i.stringToBytesFuncs={default:function(D){for(var R=[],E=0;E<D.length;E+=1){var C=D.charCodeAt(E);R.push(C&255)}return R}},i.stringToBytes=i.stringToBytesFuncs.default,i.createStringToBytes=function(D,R){var E=(function(){for(var x=A(D),g=function(){var ot=x.read();if(ot==-1)throw"eof";return ot},y=0,w={};;){var I=x.read();if(I==-1)break;var U=g(),N=g(),H=g(),$=String.fromCharCode(I<<8|U),V=N<<8|H;w[$]=V,y+=1}if(y!=R)throw y+" != "+R;return w})(),C=63;return function(x){for(var g=[],y=0;y<x.length;y+=1){var w=x.charCodeAt(y);if(w<128)g.push(w);else{var I=E[x.charAt(y)];typeof I=="number"?(I&255)==I?g.push(I):(g.push(I>>>8),g.push(I&255)):g.push(C)}}return g}};var r={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},s={L:1,M:0,Q:3,H:2},a={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},o=(function(){var D=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],R=1335,E=7973,C=21522,x={},g=function(y){for(var w=0;y!=0;)w+=1,y>>>=1;return w};return x.getBCHTypeInfo=function(y){for(var w=y<<10;g(w)-g(R)>=0;)w^=R<<g(w)-g(R);return(y<<10|w)^C},x.getBCHTypeNumber=function(y){for(var w=y<<12;g(w)-g(E)>=0;)w^=E<<g(w)-g(E);return y<<12|w},x.getPatternPosition=function(y){return D[y-1]},x.getMaskFunction=function(y){switch(y){case a.PATTERN000:return function(w,I){return(w+I)%2==0};case a.PATTERN001:return function(w,I){return w%2==0};case a.PATTERN010:return function(w,I){return I%3==0};case a.PATTERN011:return function(w,I){return(w+I)%3==0};case a.PATTERN100:return function(w,I){return(Math.floor(w/2)+Math.floor(I/3))%2==0};case a.PATTERN101:return function(w,I){return w*I%2+w*I%3==0};case a.PATTERN110:return function(w,I){return(w*I%2+w*I%3)%2==0};case a.PATTERN111:return function(w,I){return(w*I%3+(w+I)%2)%2==0};default:throw"bad maskPattern:"+y}},x.getErrorCorrectPolynomial=function(y){for(var w=c([1],0),I=0;I<y;I+=1)w=w.multiply(c([1,l.gexp(I)],0));return w},x.getLengthInBits=function(y,w){if(1<=w&&w<10)switch(y){case r.MODE_NUMBER:return 10;case r.MODE_ALPHA_NUM:return 9;case r.MODE_8BIT_BYTE:return 8;case r.MODE_KANJI:return 8;default:throw"mode:"+y}else if(w<27)switch(y){case r.MODE_NUMBER:return 12;case r.MODE_ALPHA_NUM:return 11;case r.MODE_8BIT_BYTE:return 16;case r.MODE_KANJI:return 10;default:throw"mode:"+y}else if(w<41)switch(y){case r.MODE_NUMBER:return 14;case r.MODE_ALPHA_NUM:return 13;case r.MODE_8BIT_BYTE:return 16;case r.MODE_KANJI:return 12;default:throw"mode:"+y}else throw"type:"+w},x.getLostPoint=function(y){for(var w=y.getModuleCount(),I=0,U=0;U<w;U+=1)for(var N=0;N<w;N+=1){for(var H=0,$=y.isDark(U,N),V=-1;V<=1;V+=1)if(!(U+V<0||w<=U+V))for(var ot=-1;ot<=1;ot+=1)N+ot<0||w<=N+ot||V==0&&ot==0||$==y.isDark(U+V,N+ot)&&(H+=1);H>5&&(I+=3+H-5)}for(var U=0;U<w-1;U+=1)for(var N=0;N<w-1;N+=1){var ht=0;y.isDark(U,N)&&(ht+=1),y.isDark(U+1,N)&&(ht+=1),y.isDark(U,N+1)&&(ht+=1),y.isDark(U+1,N+1)&&(ht+=1),(ht==0||ht==4)&&(I+=3)}for(var U=0;U<w;U+=1)for(var N=0;N<w-6;N+=1)y.isDark(U,N)&&!y.isDark(U,N+1)&&y.isDark(U,N+2)&&y.isDark(U,N+3)&&y.isDark(U,N+4)&&!y.isDark(U,N+5)&&y.isDark(U,N+6)&&(I+=40);for(var N=0;N<w;N+=1)for(var U=0;U<w-6;U+=1)y.isDark(U,N)&&!y.isDark(U+1,N)&&y.isDark(U+2,N)&&y.isDark(U+3,N)&&y.isDark(U+4,N)&&!y.isDark(U+5,N)&&y.isDark(U+6,N)&&(I+=40);for(var xt=0,N=0;N<w;N+=1)for(var U=0;U<w;U+=1)y.isDark(U,N)&&(xt+=1);var Ft=Math.abs(100*xt/w/w-50)/5;return I+=Ft*10,I},x})(),l=(function(){for(var D=new Array(256),R=new Array(256),E=0;E<8;E+=1)D[E]=1<<E;for(var E=8;E<256;E+=1)D[E]=D[E-4]^D[E-5]^D[E-6]^D[E-8];for(var E=0;E<255;E+=1)R[D[E]]=E;var C={};return C.glog=function(x){if(x<1)throw"glog("+x+")";return R[x]},C.gexp=function(x){for(;x<0;)x+=255;for(;x>=256;)x-=255;return D[x]},C})();function c(D,R){if(typeof D.length>"u")throw D.length+"/"+R;var E=(function(){for(var x=0;x<D.length&&D[x]==0;)x+=1;for(var g=new Array(D.length-x+R),y=0;y<D.length-x;y+=1)g[y]=D[y+x];return g})(),C={};return C.getAt=function(x){return E[x]},C.getLength=function(){return E.length},C.multiply=function(x){for(var g=new Array(C.getLength()+x.getLength()-1),y=0;y<C.getLength();y+=1)for(var w=0;w<x.getLength();w+=1)g[y+w]^=l.gexp(l.glog(C.getAt(y))+l.glog(x.getAt(w)));return c(g,0)},C.mod=function(x){if(C.getLength()-x.getLength()<0)return C;for(var g=l.glog(C.getAt(0))-l.glog(x.getAt(0)),y=new Array(C.getLength()),w=0;w<C.getLength();w+=1)y[w]=C.getAt(w);for(var w=0;w<x.getLength();w+=1)y[w]^=l.gexp(l.glog(x.getAt(w))+g);return c(y,0).mod(x)},C}var h=(function(){var D=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],R=function(x,g){var y={};return y.totalCount=x,y.dataCount=g,y},E={},C=function(x,g){switch(g){case s.L:return D[(x-1)*4+0];case s.M:return D[(x-1)*4+1];case s.Q:return D[(x-1)*4+2];case s.H:return D[(x-1)*4+3];default:return}};return E.getRSBlocks=function(x,g){var y=C(x,g);if(typeof y>"u")throw"bad rs block @ typeNumber:"+x+"/errorCorrectionLevel:"+g;for(var w=y.length/3,I=[],U=0;U<w;U+=1)for(var N=y[U*3+0],H=y[U*3+1],$=y[U*3+2],V=0;V<N;V+=1)I.push(R(H,$));return I},E})(),u=function(){var D=[],R=0,E={};return E.getBuffer=function(){return D},E.getAt=function(C){var x=Math.floor(C/8);return(D[x]>>>7-C%8&1)==1},E.put=function(C,x){for(var g=0;g<x;g+=1)E.putBit((C>>>x-g-1&1)==1)},E.getLengthInBits=function(){return R},E.putBit=function(C){var x=Math.floor(R/8);D.length<=x&&D.push(0),C&&(D[x]|=128>>>R%8),R+=1},E},d=function(D){var R=r.MODE_NUMBER,E=D,C={};C.getMode=function(){return R},C.getLength=function(y){return E.length},C.write=function(y){for(var w=E,I=0;I+2<w.length;)y.put(x(w.substring(I,I+3)),10),I+=3;I<w.length&&(w.length-I==1?y.put(x(w.substring(I,I+1)),4):w.length-I==2&&y.put(x(w.substring(I,I+2)),7))};var x=function(y){for(var w=0,I=0;I<y.length;I+=1)w=w*10+g(y.charAt(I));return w},g=function(y){if("0"<=y&&y<="9")return y.charCodeAt(0)-48;throw"illegal char :"+y};return C},f=function(D){var R=r.MODE_ALPHA_NUM,E=D,C={};C.getMode=function(){return R},C.getLength=function(g){return E.length},C.write=function(g){for(var y=E,w=0;w+1<y.length;)g.put(x(y.charAt(w))*45+x(y.charAt(w+1)),11),w+=2;w<y.length&&g.put(x(y.charAt(w)),6)};var x=function(g){if("0"<=g&&g<="9")return g.charCodeAt(0)-48;if("A"<=g&&g<="Z")return g.charCodeAt(0)-65+10;switch(g){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+g}};return C},v=function(D){var R=r.MODE_8BIT_BYTE,E=i.stringToBytes(D),C={};return C.getMode=function(){return R},C.getLength=function(x){return E.length},C.write=function(x){for(var g=0;g<E.length;g+=1)x.put(E[g],8)},C},_=function(D){var R=r.MODE_KANJI,E=i.stringToBytesFuncs.SJIS;if(!E)throw"sjis not supported.";(function(g,y){var w=E(g);if(w.length!=2||(w[0]<<8|w[1])!=y)throw"sjis not supported."})("友",38726);var C=E(D),x={};return x.getMode=function(){return R},x.getLength=function(g){return~~(C.length/2)},x.write=function(g){for(var y=C,w=0;w+1<y.length;){var I=(255&y[w])<<8|255&y[w+1];if(33088<=I&&I<=40956)I-=33088;else if(57408<=I&&I<=60351)I-=49472;else throw"illegal char at "+(w+1)+"/"+I;I=(I>>>8&255)*192+(I&255),g.put(I,13),w+=2}if(w<y.length)throw"illegal char at "+(w+1)},x},m=function(){var D=[],R={};return R.writeByte=function(E){D.push(E&255)},R.writeShort=function(E){R.writeByte(E),R.writeByte(E>>>8)},R.writeBytes=function(E,C,x){C=C||0,x=x||E.length;for(var g=0;g<x;g+=1)R.writeByte(E[g+C])},R.writeString=function(E){for(var C=0;C<E.length;C+=1)R.writeByte(E.charCodeAt(C))},R.toByteArray=function(){return D},R.toString=function(){var E="";E+="[";for(var C=0;C<D.length;C+=1)C>0&&(E+=","),E+=D[C];return E+="]",E},R},p=function(){var D=0,R=0,E=0,C="",x={},g=function(w){C+=String.fromCharCode(y(w&63))},y=function(w){if(!(w<0)){if(w<26)return 65+w;if(w<52)return 97+(w-26);if(w<62)return 48+(w-52);if(w==62)return 43;if(w==63)return 47}throw"n:"+w};return x.writeByte=function(w){for(D=D<<8|w&255,R+=8,E+=1;R>=6;)g(D>>>R-6),R-=6},x.flush=function(){if(R>0&&(g(D<<6-R),D=0,R=0),E%3!=0)for(var w=3-E%3,I=0;I<w;I+=1)C+="="},x.toString=function(){return C},x},A=function(D){var R=D,E=0,C=0,x=0,g={};g.read=function(){for(;x<8;){if(E>=R.length){if(x==0)return-1;throw"unexpected end of file./"+x}var w=R.charAt(E);if(E+=1,w=="=")return x=0,-1;if(w.match(/^\s$/))continue;C=C<<6|y(w.charCodeAt(0)),x+=6}var I=C>>>x-8&255;return x-=8,I};var y=function(w){if(65<=w&&w<=90)return w-65;if(97<=w&&w<=122)return w-97+26;if(48<=w&&w<=57)return w-48+52;if(w==43)return 62;if(w==47)return 63;throw"c:"+w};return g},b=function(D,R){var E=D,C=R,x=new Array(D*R),g={};g.setPixel=function(U,N,H){x[N*E+U]=H},g.write=function(U){U.writeString("GIF87a"),U.writeShort(E),U.writeShort(C),U.writeByte(128),U.writeByte(0),U.writeByte(0),U.writeByte(0),U.writeByte(0),U.writeByte(0),U.writeByte(255),U.writeByte(255),U.writeByte(255),U.writeString(","),U.writeShort(0),U.writeShort(0),U.writeShort(E),U.writeShort(C),U.writeByte(0);var N=2,H=w(N);U.writeByte(N);for(var $=0;H.length-$>255;)U.writeByte(255),U.writeBytes(H,$,255),$+=255;U.writeByte(H.length-$),U.writeBytes(H,$,H.length-$),U.writeByte(0),U.writeString(";")};var y=function(U){var N=U,H=0,$=0,V={};return V.write=function(ot,ht){if(ot>>>ht)throw"length over";for(;H+ht>=8;)N.writeByte(255&(ot<<H|$)),ht-=8-H,ot>>>=8-H,$=0,H=0;$=ot<<H|$,H=H+ht},V.flush=function(){H>0&&N.writeByte($)},V},w=function(U){for(var N=1<<U,H=(1<<U)+1,$=U+1,V=I(),ot=0;ot<N;ot+=1)V.add(String.fromCharCode(ot));V.add(String.fromCharCode(N)),V.add(String.fromCharCode(H));var ht=m(),xt=y(ht);xt.write(N,$);var Ft=0,Xt=String.fromCharCode(x[Ft]);for(Ft+=1;Ft<x.length;){var et=String.fromCharCode(x[Ft]);Ft+=1,V.contains(Xt+et)?Xt=Xt+et:(xt.write(V.indexOf(Xt),$),V.size()<4095&&(V.size()==1<<$&&($+=1),V.add(Xt+et)),Xt=et)}return xt.write(V.indexOf(Xt),$),xt.write(H,$),xt.flush(),ht.toByteArray()},I=function(){var U={},N=0,H={};return H.add=function($){if(H.contains($))throw"dup key:"+$;U[$]=N,N+=1},H.size=function(){return N},H.indexOf=function($){return U[$]},H.contains=function($){return typeof U[$]<"u"},H};return g},M=function(D,R,E){for(var C=b(D,R),x=0;x<R;x+=1)for(var g=0;g<D;g+=1)C.setPixel(g,x,E(g,x));var y=m();C.write(y);for(var w=p(),I=y.toByteArray(),U=0;U<I.length;U+=1)w.writeByte(I[U]);return w.flush(),"data:image/gif;base64,"+w};return i})();(function(){e.stringToBytesFuncs["UTF-8"]=function(i){function r(s){for(var a=[],o=0;o<s.length;o++){var l=s.charCodeAt(o);l<128?a.push(l):l<2048?a.push(192|l>>6,128|l&63):l<55296||l>=57344?a.push(224|l>>12,128|l>>6&63,128|l&63):(o++,l=65536+((l&1023)<<10|s.charCodeAt(o)&1023),a.push(240|l>>18,128|l>>12&63,128|l>>6&63,128|l&63))}return a}return r(i)}})(),(function(i){n.exports=i()})(function(){return e})})(lo)),lo.exports}var kf=Ff();const Bf=Of(kf),_n=9.81,un={maxRollRate:3,maxG:9,minG:-3,cornerSpeed:230,minSpeed:60,maxSpeed:650,thrustAccel:24,parasiteDrag:9e-5,inducedDrag:.09,alphaStall:.44,alphaProtect:.9,alphaMax:.62,thrustVectoring:0},Rs={...un,maxRollRate:3.4,cornerSpeed:205,thrustAccel:26,alphaMax:1.45,thrustVectoring:1},Dn=(n,t,e)=>({x:n,y:t,z:e}),Da=(n,t)=>n.x*t.x+n.y*t.y+n.z*t.z,Cs=(n,t)=>Dn(n.y*t.z-n.z*t.y,n.z*t.x-n.x*t.z,n.x*t.y-n.y*t.x),Xe=(n,t)=>Dn(n.x*t,n.y*t,n.z*t),Or=(n,t)=>Dn(n.x+t.x,n.y+t.y,n.z+t.z),pc=(n,t)=>Dn(n.x-t.x,n.y-t.y,n.z-t.z),mc=n=>Math.hypot(n.x,n.y,n.z),il=n=>Xe(n,1/(mc(n)||1)),xn=(n,t,e)=>Math.min(e,Math.max(t,n)),co=Math.PI*2,zf=n=>(n%co+co)%co,gc=n=>Dn(n.fx,n.fy,n.fz),vc=n=>Dn(n.ux,n.uy,n.uz);function ih(n,t,e){const i=Math.cos(e),r=Math.sin(e);return Or(Or(Xe(n,i),Xe(Cs(t,n),r)),Xe(t,Da(t,n)*(1-i)))}const Gf={...un,maxRollRate:2.2,maxG:7,cornerSpeed:255,maxSpeed:680,thrustAccel:23,parasiteDrag:85e-6,inducedDrag:.12},Hf={...un,maxRollRate:3.5,cornerSpeed:200,thrustAccel:27,alphaMax:1.3,thrustVectoring:.85},Vf={...un,maxRollRate:2.6,maxG:8,thrustAccel:22};function $a(n,t=un){return Math.max(.001,t.maxG*(n/t.cornerSpeed)**2)}function Wf(n,t=un){return xn(t.alphaStall*1/$a(n,t),0,t.alphaStall)}function ji(n={}){const t=n.heading??0,e=n.pitch??0,i=n.roll??0,r=n.speed??250,s=Dn(Math.sin(t)*Math.cos(e),Math.sin(e),-Math.cos(t)*Math.cos(e)),a=Dn(-Math.sin(e)*Math.sin(t),Math.cos(e),Math.sin(e)*Math.cos(t)),o=Cs(s,a),l=Or(Xe(a,Math.cos(i)),Xe(o,Math.sin(i)));return{x:n.x??0,y:n.y??3e3,z:n.z??0,fx:s.x,fy:s.y,fz:s.z,ux:l.x,uy:l.y,uz:l.z,speed:r,alpha:n.alpha??Wf(r),gLoad:1,stalled:!1,crashed:!1}}function td(){return ji()}function ed(n,t){const e=zf(Math.atan2(n.x,-n.z)),i=Math.asin(xn(n.y,-1,1)),r=pc(Dn(0,1,0),Xe(n,n.y));if(mc(r)<1e-6)return{heading:e,pitch:i,roll:0};const s=il(r),a=Math.atan2(Da(t,Cs(n,s)),Da(t,s));return{heading:e,pitch:i,roll:a}}function xi(n){const t=gc(n),e=vc(n),i=Math.cos(n.alpha),r=Math.sin(n.alpha);return{forward:Or(Xe(t,i),Xe(e,r)),up:pc(Xe(e,i),Xe(t,r)),right:Cs(t,e)}}function Xf(n){const t=xi(n);return ed(t.forward,t.up)}function Ms(n){return ed(gc(n),vc(n))}function qf(n,t=un){return xn($a(n,t),1,t.maxG)}function $f(n,t,e=un,i=1,r=qf(t,e)){const s=xn(n,-1,1);return s>=0?i+s*(Math.max(r,i)-i):i+s*(i-e.minG)}function Yf(n,t){const e=Math.sqrt(Math.max(0,1-n.y*n.y));if(e<.05)return 0;const i=t.y/e,r=xn(i/.5,0,1),s=r*r*(3-2*r);return s*(e/Math.max(i,.5))+(1-s)*1}const Kf=.12,jf=10,Jf=.35,Zf=.3,Qf=20;function Ma(n,t,e,i=un){if(n.crashed)return n;const r=t.assist??"standard",s=r!=="manual",a=i.thrustVectoring,o=i.alphaStall,l=xn(t.throttle,0,1),c=n.speed;let h=gc(n),u=vc(n);const d=Math.max(0,Math.abs(n.alpha)-o),f=1-.6*(1-a)*Math.min(1,d/(.3*o));u=ih(u,h,xn(t.roll,-1,1)*i.maxRollRate*f*e);const v=r==="assisted"?Yf(h,u):1,_=$a(c,i),m=s?Math.min(i.maxG,_*i.alphaProtect):i.maxG,p=$f(t.pitch,c,i,v,m),A=s?o*i.alphaProtect:i.alphaMax,b=xn(o*p/_,-A,A),M=Math.max(0,Math.abs(n.alpha)-o),D=(1-a)*jf*M*Math.sign(n.alpha),R=xn(n.alpha+((b-n.alpha)/Kf-D)*e,-i.alphaMax,i.alphaMax),E=Math.abs(R),C=Math.max(0,E-o),x=C===0?E/o:Math.max(Zf,1-C/(Jf*o)),g=_*x*Math.sign(R),y=a*i.thrustAccel*l*Math.sin(R)/_n,w=xn(g+y,i.minG,i.maxG),I=Dn(_n*h.y*h.x,-_n+_n*h.y*h.y,_n*h.y*h.z),U=Or(Xe(u,w*_n),I),N=il(Or(h,Xe(U,e/c))),H=Cs(h,N),$=mc(H);$>1e-12&&(u=ih(u,Xe(H,1/$),Math.asin(Math.min(1,$)))),h=N,u=il(pc(u,Xe(h,Da(u,h))));const V=i.parasiteDrag*c*c+i.inducedDrag*w*w+Qf*(C/o),ot=xn(c+(l*i.thrustAccel*Math.cos(R)-V-_n*h.y)*e,i.minSpeed,i.maxSpeed),ht=n.y+h.y*ot*e;return{x:n.x+h.x*ot*e,y:Math.max(0,ht),z:n.z+h.z*ot*e,fx:h.x,fy:h.y,fz:h.z,ux:u.x,uy:u.y,uz:u.z,speed:ot,alpha:R,gLoad:w,stalled:E>o,crashed:ht<=0}}const tp={yaw:2.2,pitchUp:1,pitchDown:.85},ep=8,np=6,ip=3,_c=()=>({yaw:0,pitch:0}),rl=(n,t,e)=>Math.min(e,Math.max(t,n));function rp(n,t){const e=xi(n);return{x:t.x*e.right.x+t.y*e.right.y+t.z*e.right.z,y:t.x*e.up.x+t.y*e.up.y+t.z*e.up.z,z:t.x*e.forward.x+t.y*e.forward.y+t.z*e.forward.z}}function sp(n){return{yaw:Math.atan2(n.x,n.z),pitch:Math.atan2(n.y,Math.hypot(n.x,n.z))}}function ap(n,t){const e=xi(n),i=Math.cos(t.pitch),r=i*Math.cos(t.yaw),s=i*Math.sin(t.yaw),a=Math.sin(t.pitch);return{x:e.forward.x*r+e.right.x*s+e.up.x*a,y:e.forward.y*r+e.right.y*s+e.up.y*a,z:e.forward.z*r+e.right.z*s+e.up.z*a}}const op=(n,t)=>Math.abs(n.yaw)<=t.yaw&&n.pitch<=t.pitchUp&&n.pitch>=-t.pitchDown,rh=(n,t)=>({yaw:rl(n.yaw,-t.yaw,t.yaw),pitch:rl(n.pitch,-t.pitchDown,t.pitchUp)});function lp(n,t,e,i=tp){if(t.padlock){const s=rh(t.padlock,i),a=np*e,o=(l,c)=>l+rl((c-l)*Math.min(1,ep*e),-a,a);return{head:{yaw:o(n.yaw,s.yaw),pitch:o(n.pitch,s.pitch)},padlockInLimits:op(t.padlock,i)}}if(t.looking||t.look.yaw!==0||t.look.pitch!==0)return{head:rh({yaw:n.yaw+t.look.yaw,pitch:n.pitch+t.look.pitch},i),padlockInLimits:!0};const r=Math.min(1,ip*e);return{head:{yaw:n.yaw-n.yaw*r,pitch:n.pitch-n.pitch*r},padlockInLimits:!0}}const Ke={tolerance:5,fatigueTolerance:1,buildPerG:1/16,drainAt1G:.25,glocTime:3,recoveryTime:1.5,strainAfterGloc:.55,redOnset:1.5,redBuildPerG:1/6,redDrain:.5,fatiguePerG:.004,fatigueDrain:.002},cp=()=>({strain:0,redStrain:0,fatigue:0,gloc:0,recovery:0}),vi=n=>Math.min(1,Math.max(0,n)),hp=n=>Ke.tolerance-Ke.fatigueTolerance*n.fatigue,nd=n=>n.gloc<=0;function sh(n,t,e){const i=hp(n);let r=n.strain,s=Math.max(0,n.gloc-e),a=n.gloc>0&&s===0?Ke.recoveryTime:Math.max(0,n.recovery-e);t>i?r+=(t-i)*Ke.buildPerG*e:r-=Ke.drainAt1G*vi((i-t)/(i-1))*e+.02*e,r=vi(r),r>=1&&s===0&&n.gloc===0&&(s=Ke.glocTime,a=0),s>0&&(r=Math.min(r,1)),n.gloc>0&&s===0&&(r=Math.min(r,Ke.strainAfterGloc));const o=vi(t<-1.5?n.redStrain+(-t-Ke.redOnset)*Ke.redBuildPerG*e:n.redStrain-Ke.redDrain*e),l=vi(n.fatigue+(Math.max(0,t-6)*Ke.fatiguePerG-Ke.fatigueDrain)*e);return{strain:r,redStrain:o,fatigue:l,gloc:s,recovery:a}}function sl(n){const t=vi((n.strain-.25)/.45),e=vi((n.strain-.45)/.45),i=n.gloc>0?1:n.recovery>0?n.recovery/Ke.recoveryTime:vi((n.strain-.9)/.1)*.85;return{grey:t,tunnel:e,black:i,red:vi(n.redStrain/.8),warning:n.strain>.7&&n.gloc<=0}}const Gt=(n,t,e)=>({x:n,y:t,z:e}),re=(n,t)=>Gt(n.x+t.x,n.y+t.y,n.z+t.z),Yt=(n,t)=>Gt(n.x-t.x,n.y-t.y,n.z-t.z),ee=(n,t)=>Gt(n.x*t,n.y*t,n.z*t),Sa=(n,t)=>n.x*t.x+n.y*t.y+n.z*t.z,_e=n=>Math.hypot(n.x,n.y,n.z),le=n=>ee(n,1/(_e(n)||1)),bn=(n,t)=>Math.acos(Math.min(1,Math.max(-1,Sa(n,t)))),Jt=n=>Gt(n.x,n.y,n.z),je=n=>Gt(n.fx*n.speed,n.fy*n.speed,n.fz*n.speed),ei=n=>xi(n).forward;function Ia(n,t){const e=xi(n);return Gt(Sa(t,e.right),Sa(t,e.up),Sa(t,e.forward))}const Ln={range:1200,bulletSpeed:1e3,roundsPerSecond:50,damage:4,ammo:500,dispersion:.004,targetRadius:7};function Ps(n,t){const e=Yt(Jt(t),Jt(n)),i=_e(e),r=i/Ln.bulletSpeed,s=Yt(je(t),je(n)),a=le(re(e,ee(s,r)));return{range:i,leadDir:a,error:bn(ei(n),a),timeOfFlight:r}}function up(n,t){if(n>Ln.range||n<1)return 0;const e=Ln.dispersion+Math.atan(Ln.targetRadius/n);return t>3*e?0:Math.exp(-((t/e)**2))}function id(n,t){const e=Ps(n,t),i=le(Yt(Jt(t),Jt(n)));return le(re(ei(n),Yt(i,e.leadDir)))}const Cn={perJet:2,minRange:300,maxRange:4500,lockCone:.35,offBoresight:1.05,lockTime:.8,cooldown:1.5,launchKick:40,boostTime:2.5,boostAccel:250,drag:14e-5,turnDrag:.006,navGain:4,maxG:25,seekerGimbal:1,fuze:15,maxTime:12,minSpeed:280,damage:70},Je={perJet:2,minRange:1500,maxRange:25e3,cooldown:2,launchKick:40,boostTime:4,boostAccel:220,drag:4e-5,turnDrag:.004,navGain:4,maxG:30,seekerGimbal:1,seekerRange:7e3,fuze:18,maxTime:45,minSpeed:250,damage:70,notchRadial:60,notchChance:.3};function Ua(n,t,e){const i=Yt(t,Jt(n)),r=_e(i),s=r>1?ee(i,1/r):ei(n),a=-(e.x*s.x+e.y*s.y+e.z*s.z),o=(n.speed-250)*20,l=16e3+a*(a>0?110:24)+o,c=Math.max(Je.minRange,Math.min(Je.maxRange,l*.95)),h=Math.max(Je.minRange,Math.min(c*.85,(1e4+Math.max(0,a)*34+o)*.85));return{rmax:c,nez:h,range:r}}const Ya=n=>Gt(n.x,n.y,n.z),xc=n=>Gt(n.vx,n.vy,n.vz);function dp(n,t,e){const i=Yt(Jt(t),Jt(n)),r=_e(i);if(r<Cn.minRange||r>Cn.maxRange)return!1;const s=le(i),a=ei(n);return bn(a,s)>Cn.offBoresight?!1:bn(e??a,s)<Cn.lockCone}function al(n,t,e,i,r="ir",s){const a=ei(i),o=re(je(i),ee(a,(r==="ir"?Cn:Je).launchKick)),l=re(Jt(i),re(ee(a,8),Gt(0,-2,0))),c=s??{pos:re(l,ee(a,1e4)),vel:Gt(0,0,0)};return{id:n,kind:r,active:r==="ir",chaffSeen:0,notchRolled:!1,gx:c.pos.x,gy:c.pos.y,gz:c.pos.z,gvx:c.vel.x,gvy:c.vel.y,gvz:c.vel.z,owner:t,target:e,x:l.x,y:l.y,z:l.z,vx:o.x,vy:o.y,vz:o.z,age:0,guided:!0,done:!1,flaresSeen:0}}function fp(n,t,e){n.gx=t.x,n.gy=t.y,n.gz=t.z,n.gvx=e.x,n.gvy=e.y,n.gvz=e.z}function yc(n,t){const e=le(Yt(Jt(t),Ya(n)));return Math.abs(e.x*t.fx+e.y*t.fy+e.z*t.fz)*t.speed<Je.notchRadial}const ah=(n,t)=>Gt(n.y*t.z-n.z*t.y,n.z*t.x-n.x*t.z,n.x*t.y-n.y*t.x);function oh(n,t,e){if(n.done)return!1;const i=n.kind==="radar"?Je:Cn,r=Ya(n);let s=xc(n);const a=Jt(t),o=je(t);n.kind==="radar"&&!n.active&&(n.gx+=n.gvx*e,n.gy+=n.gvy*e,n.gz+=n.gvz*e,_e(Yt(Gt(n.gx,n.gy,n.gz),r))<Je.seekerRange&&(n.active=!0));const l=n.active?a:Gt(n.gx,n.gy,n.gz),c=n.active?o:Gt(n.gvx,n.gvy,n.gvz),h=Yt(l,r),u=_e(h)||1,d=_e(s)||1,f=ee(s,1/d);n.guided&&n.active&&bn(f,ee(h,1/u))>i.seekerGimbal&&(n.guided=!1);let v=Gt(0,0,0);if(n.guided&&!t.crashed){const E=ee(ah(h,Yt(c,s)),1/(u*u));v=ee(ah(E,s),i.navGain);const C=_e(v),x=i.maxG*_n;C>x&&(v=ee(v,x/C))}const _=n.age<i.boostTime?i.boostAccel:0,m=i.drag*d*d+i.turnDrag*_e(v);s=re(s,ee(re(re(v,ee(f,_-m)),Gt(0,-_n,0)),e));const p=Yt(r,a),A=Yt(s,o),b=A.x*A.x+A.y*A.y+A.z*A.z,M=b>0?Math.min(e,Math.max(0,-(p.x*A.x+p.y*A.y+p.z*A.z)/b)):0,D=_e(re(p,ee(A,M))),R=n.age>.4;return n.x+=s.x*e,n.y+=s.y*e,n.z+=s.z*e,n.vx=s.x,n.vy=s.y,n.vz=s.z,n.age+=e,R&&D<i.fuze&&!t.crashed?(n.done=!0,!0):((n.age>i.maxTime||n.y<=0||n.age>i.boostTime&&_e(s)<i.minSpeed)&&(n.done=!0),!1)}const _i={perJet:24,cooldown:.4,burnTime:3,baseDecoy:.25,farBonus:.1,rejection:.5,beamBonus:.15,ejectSpeed:25};function pp(n){const t=je(n);return{x:n.x,y:n.y-2,z:n.z,vx:t.x*.6,vy:t.y*.6-_i.ejectSpeed,vz:t.z*.6,age:0}}function mp(n,t){const e=Math.exp(-1.5*t);return n.vx*=e,n.vz*=e,n.vy=n.vy*e-9.81*t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.age+=t,n.age<_i.burnTime&&n.y>0}function gp(n,t){const e=Yt(Jt(t),Ya(n)),i=_e(e),r=bn(le(je(t)),le(e)),s=Math.min(1,r/(Math.PI/2));let a=_i.baseDecoy+_i.beamBonus*s+(i>1500?_i.farBonus:0);return bn(le(xc(n)),le(e))>Math.PI/2&&(a=0),Math.min(.75,a)*_i.rejection**n.flaresSeen}const Ea={perJet:24,base:.05,notchBonus:.2,rejection:.5};function vp(n,t,e){return n.kind!=="radar"||!n.active?0:(Ea.base+(e?Ea.notchBonus:0))*Ea.rejection**n.chaffSeen}const Ka={rcsFront:.01,rcsSide:.05,rcsRear:.03,radarRange:6e4,radarCone:1.05,irstRange:18e3,irstCone:1.2},Ls={rcsFront:.02,rcsSide:.1,rcsRear:.05,radarRange:4e4,radarCone:1.05,irstRange:12e3,irstCone:1.2},_p={rcsFront:.015,rcsSide:.08,rcsRear:.04,radarRange:72e3,radarCone:1.05,irstRange:21e3,irstCone:1.2},xp={rcsFront:.05,rcsSide:.2,rcsRear:.1,radarRange:45e3,radarCone:1.05,irstRange:14e3,irstCone:1.2,jamming:.4},yp={rcsFront:.03,rcsSide:.08,rcsRear:.05,radarRange:35e3,radarCone:1.05,irstRange:1e4,irstCone:1.2},We={suspected:.2,tracked:.5,weapons:.85,visualRange:5e3,decay:.12,passiveCap:.45,irstCap:.9},Na=()=>({quality:0,pos:Gt(0,0,0),vel:Gt(0,0,0),err:Gt(0,0,0),errAge:99,by:{radar:!1,irst:!1,visual:!1,passive:!1}});function Mp(n,t,e){const i=le(Yt(e,Jt(n))),r=i.x*n.fx+i.y*n.fy+i.z*n.fz;return r>=0?t.rcsFront*r+t.rcsSide*(1-r):t.rcsRear*-r+t.rcsSide*(1+r)}function Sp(n,t,e){const i=le(Yt(e,Jt(n))),r=i.x*n.fx+i.y*n.fy+i.z*n.fz;return(r>0?1-.4*r:1-.5*r)*(t>.95?2:1)}const Ep=(n,t)=>n.radarRange*Math.pow(Math.max(t,1e-6),.25);function rd(n){if(!n.enemyRadarOn)return!1;const t=Yt(Jt(n.me),Jt(n.enemy));return _e(t)<n.enemyProfile.radarRange*1.5&&bn(ei(n.enemy),le(t))<n.enemyProfile.radarCone}function wp(n,t,e,i){const r=Jt(t.me),s=Yt(Jt(t.enemy),r),a=_e(s),o=le(s),l=bn(ei(t.me),o),c=M=>Math.max(0,Math.min(1,(M-a)/(.3*M))),h=t.enemyRadarOn?t.enemyProfile.jamming??0:0,u=t.myRadarOn&&l<t.mine.radarCone?c(Ep(t.mine,Mp(t.enemy,t.enemyProfile,r))*(1-h)):0,d=l<t.mine.irstCone?c(t.mine.irstRange*Sp(t.enemy,t.enemyThrottle,r)):0,f=a<We.visualRange?1:0,v=rd(t);let _=n.quality;const m=.6*u+.45*d+2*f+(v?.3:0);if(m>0){const M=f||u>0?1:d>0?We.irstCap:We.passiveCap;_=_<M?Math.min(M,_+m*e):Math.max(M,_-We.decay*e)}else _=Math.max(0,_-We.decay*e);let p=n.err,A=n.errAge+e;if(A>=1){A=0;const M=a*.25*(1-_)*(1-_);u===0&&d===0&&!f&&v?p=ee(o,(i.next()-.5)*a*.6):p=Gt((i.next()-.5)*2*M,(i.next()-.5)*.5*M,(i.next()-.5)*2*M)}const b=m>0;return{quality:_,pos:b?re(Jt(t.enemy),p):n.pos,vel:b&&_>=We.tracked?je(t.enemy):b?Gt(0,0,0):n.vel,err:p,errAge:A,by:{radar:u>0,irst:d>0,visual:f>0,passive:v}}}const Yi=n=>n.quality>=We.weapons?"weapons":n.quality>=We.tracked?"tracked":n.quality>=We.suspected?"suspected":"none",ol=(n,t)=>Math.max(50,t*.25*(1-n.quality)*(1-n.quality));function ni(n,t,e=Ka){return{state:n,airframe:t,health:100,ammo:Ln.ammo,gunPhase:0,missiles:Cn.perJet,missileCooldown:0,lockTime:0,flares:_i.perJet,chaff:Ea.perJet,flareCooldown:0,radarMissiles:Je.perJet,mrmCooldown:0,body:cp(),sensors:e,radarOn:!0,track:Na(),targetId:"",tracks:{},throttle:.6}}const Ss=n=>n.health>0&&!n.state.crashed,Ds=n=>n.lockTime>=Cn.lockTime,bp={incoming:[],ownMissilesInFlight:0};class sd{state;constructor(t){this.state=t>>>0}next(){this.state=this.state+1831565813>>>0;let t=this.state;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+(e-t)*this.next()}}const ad={reaction:.35,aimNoise:.003,fireCone:.03,pullGain:3,assist:"standard"},Tp={reaction:.8,aimNoise:.012,fireCone:.05,pullGain:2,assist:"assisted",maxPull:.8},Ap={reaction:1.4,aimNoise:.045,fireCone:.06,pullGain:1.5,assist:"assisted",missiles:!1,flares:!1,maxPull:.5},Rp={reaction:.2,aimNoise:.0015,fireCone:.025,pullGain:3.5,assist:"standard"},lh={trainee:Ap,rookie:Tp,veteran:ad,ace:Rp},zs=650,Cp=6,ch=1800,Oa=(n,t,e)=>Math.min(e,Math.max(t,n));class ll{constructor(t,e=ad){this.skill=e,this.rng=new sd(t),this.memory={mode:"pursue",nextDecision:0,noise:Gt(0,0,0),lastAimDir:null,rngState:this.rng.state}}memory;rng;decide(t,e,i,r=bp){const s=t.state,a=this.memory,o=t.track,l=Yi(o);if(l==="none")return this.search(t,r);const c=Pp(e.state,o);if(a.nextDecision-=i,a.nextDecision<=0){a.mode=hh(s,c,a.mode,r.incoming),l==="suspected"&&a.mode!=="recover"&&a.mode!=="evade"&&(a.mode="pursue"),a.nextDecision=this.skill.reaction*this.rng.range(.8,1.2);const g=this.rng.range(0,Math.PI*2),y=this.skill.aimNoise*this.rng.next();a.noise=Gt(Math.cos(g)*y,Math.sin(g)*y,0)}const h=uh(a.mode,s,c,r.incoming),u=le(Yt(h,Jt(s))),d=Ia(s,u),f=le(Gt(d.x+a.noise.x,d.y+a.noise.y,d.z)),v=a.lastAimDir?bn(a.lastAimDir,u)/i:0;a.lastAimDir=u;const _=a.mode==="evade"?hl(s,r.incoming)?.breakNow?"evade":"pursue":a.mode,m=ul(s,t.airframe,f,v,this.skill,_);a.mode!=="recover"&&(m.pitch=Math.min(m.pitch,this.skill.maxPull??1));const p=a.mode==="recover"?.93:.8;t.body.strain>p?m.pitch=Math.min(m.pitch,.3):t.body.strain>p-.2&&a.mode!=="recover"&&(m.pitch=Math.min(m.pitch,.55));const A=Ps(s,c);if(a.mode==="lead"||a.mode==="pursue"){const g=-cl(Yt(Jt(c),Jt(s)),Yt(je(c),je(s)))/(A.range||1),y=Oa((A.range-450)*.12,-20,200);m.throttle=Oa(.6+(y-g)*.03,0,1)}const b=a.mode==="lead"&&t.ammo>0&&A.range<Ln.range&&A.error<this.skill.fireCone,M=cl(je(c),Yt(Jt(s),Jt(c)))<0,D=(this.skill.missiles??!0)&&(a.mode==="lead"||a.mode==="pursue")&&M&&Ds(t)&&t.missiles>0&&r.ownMissilesInFlight===0&&A.range>900&&A.range<3600,E=r.incoming.length>0&&a.mode==="evade"&&(this.skill.flares??!0)&&r.incoming.some(g=>_e(Yt(g.pos,Jt(s)))<(g.kind==="radar"?6e3:3e3)),C=(this.skill.missiles??!0)&&(a.mode==="pursue"||a.mode==="lead")&&t.radarOn&&l==="weapons"&&t.radarMissiles>0&&r.ownMissilesInFlight===0&&A.range>4e3&&A.range<Je.maxRange*.7;a.rngState=this.rng.state;const x=r.ownMissilesInFlight>0||!(l==="weapons"&&A.range<8e3&&(o.by.irst||o.by.visual));return{input:m,fire:b&&l!=="suspected",fireMissile:D&&l!=="suspected",fireRadarMissile:C,dropFlare:E,radar:x}}search(t,e){const i=t.state,r=this.memory,s=_e(t.track.pos)>0,a=hl(i,e.incoming);let o=a?"evade":"pursue";hh(i,i,r.mode)==="recover"&&(o="recover"),r.mode=o;const l=le(Gt(i.fx,0,i.fz)),c=o==="recover"?uh("recover",i,i):a?a.aim:s?t.track.pos:re(Jt(i),ee(l,2e4)),h=le(Yt(c,Jt(i))),u=ul(i,t.airframe,Ia(i,h),0,this.skill,o==="evade"&&a?.breakNow?"evade":o);u.throttle=o==="recover"?u.throttle:.85,o!=="recover"&&(u.pitch=Math.min(u.pitch,this.skill.maxPull??1)),t.body.strain>(o==="recover"?.93:.8)&&(u.pitch=Math.min(u.pitch,.3));const d=!!a&&(this.skill.flares??!0);return{input:u,fire:!1,fireMissile:!1,dropFlare:d,radar:!0}}}function Pp(n,t){return{...n,x:t.pos.x,y:t.pos.y,z:t.pos.z,speed:Math.max(1,_e(t.vel))}}function hh(n,t,e="pursue",i=[]){const r=n.y+n.fy*n.speed*Cp;if(n.y<zs*.6||r<zs||n.y<od(n)+zs||e==="recover"&&(n.fy<.1||n.y<zs))return"recover";if(ld(n,i))return"evade";const s=Yt(Jt(t),Jt(n)),a=_e(s),o=le(s),l=bn(ei(n),o);if(bn(ei(t),ee(o,-1))<.5&&a<2500&&l>1.2)return"defend";if(a>ch*1.5)return"pursue";const h=-cl(s,Yt(je(t),je(n)))/(a||1);return a<1500&&h>120&&l>.45?"lag":a<ch?"lead":"pursue"}function od(n){return n.fy>=0?0:1.3*(n.speed*n.speed/(_n*(Ke.tolerance-1)))*(1-Math.sqrt(1-n.fy*n.fy))}const cl=(n,t)=>n.x*t.x+n.y*t.y+n.z*t.z,Lp=5e3,Dp=12e3,Ip=1.3;function ld(n,t){let e=null,i=1/0;for(const r of t){const s=_e(Yt(r.pos,Jt(n)));s<(r.kind==="radar"?Dp:Lp)&&s<i&&(i=s,e=r)}return e}function hl(n,t){const e=ld(n,t);if(!e)return null;const i=Jt(n),r=Yt(e.pos,i),s=_e(r),a=-((r.x*(e.vel.x-n.fx*n.speed)+r.y*(e.vel.y-n.fy*n.speed)+r.z*(e.vel.z-n.fz*n.speed))/(s||1)),o=le(r);if(e.kind==="radar"){let c=le(Gt(-o.z,0,o.x));return c.x*n.fx+c.z*n.fz<0&&(c=ee(c,-1)),{aim:re(i,re(ee(c,1e3),Gt(0,-40,0))),breakNow:!1}}if(s/Math.max(50,a)>Ip)return{aim:re(i,re(ee(le(Gt(-o.x,0,-o.z)),1e3),Gt(0,-60,0))),breakNow:!1};let l=le(Gt(-o.z,0,o.x));return l.x*n.fx+l.z*n.fz<0&&(l=ee(l,-1)),{aim:re(i,re(ee(l,1e3),Gt(0,-120,0))),breakNow:!0}}function uh(n,t,e,i=[]){const r=Jt(t),s=Jt(e);switch(n){case"evade":return hl(t,i)?.aim??s;case"recover":{const a=le(Gt(t.fx,0,t.fz));return re(r,re(ee(a,1e3),Gt(0,700,0)))}case"lag":return Yt(s,ee(je(e),1.5));case"lead":{const a=Ps(t,e);return re(r,ee(a.leadDir,a.range))}default:return s}}function cd(n,t,e,i,r){const s=Ia(n,le(e)),a=ul(n,t,s,i,{pullGain:3,assist:r},"pursue");return{pitch:a.pitch,roll:a.roll}}function ul(n,t,e,i,r,s){const a=Math.atan2(e.x,e.y+.08),o=Oa(a*1.1,-1,1),l=Math.atan2(Math.hypot(e.x,e.y)*Math.max(0,Math.cos(a)),e.z),c=n.speed*i/_n+n.uy,h=Math.min(t.maxG,$a(n.speed,t)*t.alphaProtect),u=c>=1?(c-1)/Math.max(.1,h-1):(c-1)/(1-t.minG);let d=Oa(u+r.pullGain*l,-.6,1);const f=s==="defend"||s==="evade";(f||s==="recover"&&Math.abs(a)<.6)&&(d=1),!f&&Math.abs(a)>1.2&&(d=Math.min(d,.3));const v=s==="recover"&&n.fy<-.2?.2:1;return{pitch:d,roll:o,throttle:v,assist:r.assist}}const Ei={warden:{name:"Warden",role:'Long-range "quarterback": sees first, leads its drones'},wardenN:{name:"Warden-N",role:"Carrier variant of the Warden"},monolith:{name:"Monolith",role:'Heavy two-seat "mothership": big missile load, weak in a turning fight'},ronin:{name:"Ronin",role:'Agile "knife fighter" with thrust vectoring'},harrow:{name:"Harrow",role:'"Brawler": heavy jamming, forces the merge'},wisp:{name:"Wisp",role:"Loyal-wingman drone: flies your orders, shares what it sees"},shrike:{name:"Shrike",role:"The Ronin's wingman drone: fast, fragile, comes for you when the Ronin is threatened"}},Up=Ei.warden.name,dh=Ei.ronin.name,fh=Ei.wisp.name,Np=Ei.shrike.name,Op=8e3,Fp=12e3;function kp(n,t){const e=t.f.targetId,i=t.f.tracks[e],r=n[t.side].tracks[e],s=i&&(!r||i.quality>=r.quality)?i:r;return s&&s.quality>=We.suspected?{pos:s.pos,vel:s.vel}:null}function Ci(n,t,e){const i=n.f.state,r=le(Yt(t,Jt(i))),s=Ia(i,r);if(s.z>.997){const o=Ms(i).roll;return{pitch:Math.max(-.3,Math.min(.3,s.y*15)),roll:Math.max(-1,Math.min(1,-o*1.5+s.x*10)),throttle:e,assist:"assisted"}}const a=cd(i,n.f.airframe,r,0,"standard");return{pitch:a.pitch,roll:a.roll,throttle:e,assist:"standard"}}function Bp(n){return n.y<400||n.y<od(n)+500||n.y+n.fy*n.speed*6<500}function zp(n,t,e){const i=t.f.state,r=n[t.side].state,s=n.orders[t.side],a=kp(n,t),o=Jt(i),l=Jt(r),c=le(Gt(r.fx,0,r.fz)),h=Gt(-c.z,0,c.x);if(Bp(i)){const M=le(Gt(i.fx,0,i.fz));return{input:Ci(t,re(o,re(ee(M,1e3),Gt(0,800,0))),1),fire:!1,radar:!0}}const u=Hi(n,t.id).incoming;if(u.length>0){const M=u[0],D=le(Yt(M.pos,o));if(_e(Yt(M.pos,o))<8e3){const R=le(Gt(-D.z,0,D.x)),E=Gt(i.fx,0,i.fz),C=R.x*E.x+R.z*E.z>=0?1:-1;return{input:Ci(t,re(o,ee(R,3e3*C)),1),fire:!1,dropFlare:!0,radar:!0}}}let d=s.order;const f=n[t.side].health<=0||n[t.side].state.crashed;switch((t.jet||f)&&a&&s.weaponsFree&&(d="attack"),d==="screen"&&a&&_e(Yt(a.pos,l))<Op&&s.weaponsFree&&(d="attack"),d){case"attack":{if(!a)break;const M=_e(Yt(a.pos,o)),D=(Me(n,t.f.targetId)??n[t.side==="a"?"b":"a"]).state,R=Ps(i,D),E=M<1800&&t.f.track.quality>=We.tracked?re(o,ee(R.leadDir,R.range)):a.pos,C=M<700?.5:1,x=Ci(t,E,C),g=s.weaponsFree&&t.f.track.quality>=We.tracked;return{input:x,fire:g&&R.range<Ln.range&&R.error<.035,fireMissile:g&&Ds(t.f)&&t.f.missiles>0&&M>900&&M<3600,dropFlare:!1,radar:!0}}case"scout":{const M=le(Gt((a?Yt(a.pos,l):c).x,0,(a?Yt(a.pos,l):c).z)),D=(o.x-l.x)*M.x+(o.z-l.z)*M.z,R=re(l,re(ee(M,Math.min(25e3,Math.max(Fp,D+2e3))),Gt(0,300,0)));return{input:Ci(t,R,_e(Yt(R,o))>2e3?1:.7),fire:!1,radar:!0}}case"decoy":{const M=a?a.pos:re(l,ee(c,2e4));return{input:Ci(t,M,1),fire:!1,radar:!0}}case"screen":{if(!a)break;const M=le(Yt(a.pos,l)),D=t.slot%2===1?1:-1,R=re(l,re(ee(M,2500),ee(Gt(-M.z,0,M.x),700*D)));return{input:Ci(t,R,_e(Yt(R,o))>1500?1:.75),fire:!1,radar:!0}}}const v=t.slot%2===1?1:-1,_=Math.ceil(t.slot/2),m=re(l,re(ee(h,400*v*_),ee(c,-250*_))),p=re(m,ee(c,800)),A=(m.x-o.x)*c.x+(m.z-o.z)*c.z,b=Math.max(.3,Math.min(1,.7+A/600+(r.speed-i.speed)/80));return{input:Ci(t,p,b),fire:!1,radar:!1}}const ms=n=>n==="a"?"b":"a",Mc=n=>n.startsWith("a")?"a":"b";function ja(n,t,e,i={}){t.targetId="b",e.targetId="a";const r=[];for(let a=1;a<=(i.dronesA??0);a++)r.push({id:`a${a}`,side:"a",slot:a,f:dl(t.state,a,"b")});const s=i.jetsB??0;for(let a=1;a<=s;a++)r.push({id:`b${a}`,side:"b",slot:a,jet:!0,f:Gp(e.state,a,"a",!!i.jetsGunOnly)});for(let a=s+1;a<=s+(i.dronesB??0);a++)r.push({id:`b${a}`,side:"b",slot:a,f:dl(e.state,a,"a")});return{t:0,kind:i.kind??"duel",a:t,b:e,drones:r,orders:{a:{order:"screen",weaponsFree:!0},b:{order:"screen",weaponsFree:!0}},missiles:[],flares:[],nextMissileId:1,rng:new sd(n^24301),hits:{a:0,b:0},events:[],result:null,lastDamage:{a:null,b:null}}}function dl(n,t,e){const i=t%2===1?1:-1,r=Math.ceil(t/2),s={x:-n.fz,z:n.fx},a=ji({x:n.x+s.x*400*i*r-n.fx*250*r,y:n.y,z:n.z+s.z*400*i*r-n.fz*250*r,heading:Math.atan2(n.fx,-n.fz),speed:n.speed}),o=ni(a,Vf,yp);return o.health=60,o.radarMissiles=0,o.flares=12,o.chaff=12,o.targetId=e,o}function Gp(n,t,e,i){const r=dl(n,t,e),s=ni(r.state,Rs,Ls);return s.targetId=e,s.radarMissiles=0,i&&(s.missiles=0),s}function Me(n,t){if(t==="a")return n.a;if(t==="b")return n.b;const e=n.drones.find(i=>i.id===t);return e&&e.f.health>0&&!e.f.state.crashed?e.f:void 0}function Fr(n,t){const e=[ms(t)];for(const i of n.drones)i.side!==t&&Me(n,i.id)&&e.push(i.id);return e}const hd=(n,t)=>({me:n.state,mine:n.sensors,myRadarOn:n.radarOn,enemy:t.state,enemyProfile:t.sensors,enemyRadarOn:t.radarOn,enemyThrottle:t.throttle});function Hi(n,t){const e=n.missiles.filter(a=>!a.done),i=Me(n,t),r=Mc(t),s=!!i&&Fr(n,r).some(a=>{const o=Me(n,a);return!!o&&rd(hd(i,o))});return{incoming:e.filter(a=>a.target===t&&a.guided).map(a=>({pos:Ya(a),vel:xc(a),kind:a.kind})),ownMissilesInFlight:e.filter(a=>a.owner===r).length,spiked:s}}function Hp(n,t,e,i,r){if(!e||n.ammo<=0)return n.gunPhase=0,0;n.gunPhase+=Ln.roundsPerSecond*i;const s=Ps(n.state,t.state),a=up(s.range,s.error);let o=0;for(;n.gunPhase>=1&&n.ammo>0;)n.gunPhase-=1,n.ammo-=1,r.next()<a&&(o+=1,t.health=Math.max(0,t.health-Ln.damage));return o}function ho(n,t,e,i,r){const s=Mc(t),a=Me(n,e.targetId);if(e.missileCooldown=Math.max(0,e.missileCooldown-r),e.lockTime=a&&dp(e.state,a.state,i.cue)?e.lockTime+r:0,a&&i.fireMissile&&Ds(e)&&e.missiles>0&&e.missileCooldown===0&&(n.missiles.push(al(n.nextMissileId++,s,e.targetId,e.state)),e.missiles-=1,e.missileCooldown=Cn.cooldown,n.events.push({type:"launch",by:s})),e.mrmCooldown=Math.max(0,e.mrmCooldown-r),a&&i.fireRadarMissile&&e.radarOn&&Yi(e.track)==="weapons"&&e.radarMissiles>0&&e.mrmCooldown===0){const l=_e(Yt(e.track.pos,{x:e.state.x,y:e.state.y,z:e.state.z}));l>=Je.minRange&&l<=Je.maxRange&&(n.missiles.push(al(n.nextMissileId++,s,e.targetId,e.state,"radar",{pos:e.track.pos,vel:e.track.vel})),e.radarMissiles-=1,e.mrmCooldown=Je.cooldown,n.events.push({type:"launch",by:s}))}if(e.flareCooldown=Math.max(0,e.flareCooldown-r),i.dropFlare&&(e.flares>0||e.chaff>0)&&e.flareCooldown===0){e.flares>0&&(n.flares.push(pp(e.state)),e.flares-=1);const l=e.chaff>0;l&&(e.chaff-=1),e.flareCooldown=_i.cooldown,n.events.push({type:"flare",by:s});for(const c of n.missiles){if(c.done||!c.guided||c.target!==t)continue;let h=0;c.kind==="ir"?(h=gp(c,e.state),c.flaresSeen+=1):l&&c.active&&(h=vp(c,e.state,yc(c,e.state)),c.chaffSeen+=1),h>0&&n.rng.next()<h&&(c.guided=!1,n.events.push({type:"decoyed",by:s}))}}if(!a){e.gunPhase=0;return}const o=Hp(e,a,i.fire,r,n.rng);o>0&&(n.hits[s]+=o,(e.targetId==="a"||e.targetId==="b")&&(n.lastDamage[e.targetId]="gun"),n.events.push({type:"gun-hit",by:s,hits:o}))}function ph(n,t){return nd(n.body)?t:{input:{pitch:0,roll:0,throttle:t.input.throttle,assist:t.input.assist},fire:!1}}const mh=(n,t,e,i)=>{const r=Me(e,t),s=n.tracks[t]??Na();return r?wp(s,hd(n,r),i,e.rng):{...s,quality:Math.max(0,s.quality-We.decay*i)}};function Vp(n,t,e){const i=t.state,r=l=>{const c=t.tracks[l],h=Me(n,l);if(!c||!h||c.quality<We.suspected)return-1/0;const u=Math.hypot(c.pos.x-i.x,c.pos.y-i.y,c.pos.z-i.z);return c.quality*2e4-u},s=Fr(n,e);let a=t.targetId,o=Me(n,t.targetId)?r(t.targetId)+3e3:-1/0;for(const l of s){const c=r(l);c>o&&(a=l,o=c)}return Me(n,a)?a:ms(e)}function Wp(n,t,e,i){if(n.events=[],n.result)return;t=ph(n.a,t),e=ph(n.b,e);for(const[u,d]of[["a",t],["b",e]]){const f=n[u];d.radar!==void 0&&(f.radarOn=d.radar),f.throttle=d.input.throttle,d.droneOrder&&(n.orders[u].order=d.droneOrder),d.droneWeaponsFree!==void 0&&(n.orders[u].weaponsFree=d.droneWeaponsFree)}const r=n.drones.filter(u=>Me(n,u.id)),s=r.map(u=>zp(n,u));r.forEach((u,d)=>{u.f.radarOn=s[d].radar??u.f.radarOn,u.f.throttle=s[d].input.throttle});for(const u of["a","b"]){const d=n[u];for(const f of Fr(n,u))d.tracks[f]=mh(d,f,n,i);(u==="b"||n.drones.some(f=>f.side!==u))&&(d.targetId=Vp(n,d,u)),d.track=d.tracks[d.targetId]??Na()}for(const u of r){for(const f of Fr(n,u.side))u.f.tracks[f]=mh(u.f,f,n,i);const d=n[u.side].targetId;u.f.targetId=Me(n,d)?d:ms(u.side),u.f.track=u.f.tracks[u.f.targetId]??Na()}for(const u of r){const d=n[u.side],f=u.f.tracks[d.targetId];f&&f.quality*.95>d.track.quality&&(d.track={...f,quality:f.quality*.95,by:{...f.by,datalink:!0}},d.tracks[d.targetId]=d.track)}ho(n,"a",n.a,t,i),ho(n,"b",n.b,e,i),r.forEach((u,d)=>ho(n,u.id,u.f,s[d],i)),n.a.state=Ma(n.a.state,t.input,i,n.a.airframe),n.b.state=Ma(n.b.state,e.input,i,n.b.airframe),r.forEach((u,d)=>u.f.state=Ma(u.f.state,s[d].input,i,u.f.airframe)),n.a.body=sh(n.a.body,n.a.state.gLoad,i),n.b.body=sh(n.b.body,n.b.state.gLoad,i);for(const u of n.missiles){if(u.done)continue;const d=Me(n,u.target);if(!d){u.guided=!1,oh(u,n[ms(u.owner)].state,i);continue}if(u.kind==="radar"&&u.guided){const f=n[u.owner];!u.active&&f.radarOn&&f.health>0&&f.targetId===u.target&&f.track.quality>=We.tracked&&fp(u,f.track.pos,f.track.vel),u.active&&!u.notchRolled&&yc(u,d.state)&&(u.notchRolled=!0,n.rng.next()<(u.notchChance??Je.notchChance)&&(u.guided=!1,n.events.push({type:"decoyed",by:Mc(u.target)})))}oh(u,d.state,i)?(d.health=Math.max(0,d.health-(u.kind==="radar"?Je.damage:Cn.damage)),(u.target==="a"||u.target==="b")&&(n.lastDamage[u.target]="missile"),n.events.push({type:"missile-hit",by:u.owner})):u.done&&n.events.push({type:"missile-miss",by:u.owner})}n.missiles=n.missiles.filter(u=>!u.done),n.flares=n.flares.filter(u=>mp(u,i));for(const u of r)Me(n,u.id)||n.events.push({type:"drone-down",id:u.id,side:u.side});n.t+=i;const a=Ss(n.a);let o=Ss(n.b);if(n.kind==="skirmish"&&(!o&&!n.leaderDown&&(n.leaderDown=!0,n.events.push({type:"kill",by:"a",how:n.b.state.crashed&&n.b.health>0?"crash":n.lastDamage.b??"crash"})),o=o||n.drones.some(u=>u.side==="b"&&u.jet&&Me(n,u.id))),a&&o)return;const l=a?"b":"a",c=n[l].state.crashed&&n[l].health>0?"crash":n.lastDamage[l]??"crash",h=a===o?null:ms(l);h&&!(n.kind==="skirmish"&&h==="a")&&n.events.push({type:"kill",by:h,how:c}),n.result={winner:h,reason:c==="gun"?"guns":c,time:n.t,a:n.a,b:n.b,hits:n.hits}}const Xp=n=>({t:n.t,a:n.a,b:n.b,missiles:n.missiles,flares:n.flares,events:n.events,result:n.result});function qp(n,t){n.t=t.t,n.a=t.a,n.b=t.b,n.missiles=t.missiles,n.flares=t.flares,n.events=t.events,n.result=t.result}const $p=n=>JSON.stringify(n);function Yp(n){try{const t=JSON.parse(n);return t&&typeof t=="object"&&typeof t.t=="string"?t:null}catch{return null}}const ud="S6";function Kp(n){return n.split(/\r?\n/).filter(t=>t&&!/^a=(extmap|rtcp-fb|fmtp|rtpmap|ssrc|msid|ice-options:google)/.test(t)).join(`\r
`)+`\r
`}async function gh(n){return ju(ud,`${n.type}
${Kp(n.sdp)}`)}async function vh(n){const t=await Ju(ud,n);if(!t)return null;const e=t.indexOf(`
`),i=t.slice(0,e);return i!=="offer"&&i!=="answer"?null:{type:i,sdp:t.slice(e+1)}}const _h=[{urls:"stun:stun.l.google.com:19302"}],jp=3e3;class Es{constructor(t){this.pc=t,t.onconnectionstatechange=()=>{(t.connectionState==="failed"||t.connectionState==="closed"||t.connectionState==="disconnected")&&this.onState("closed")}}channel=null;onMessage=()=>{};onState=()=>{};static async host(){const t=new Es(new RTCPeerConnection({iceServers:_h}));return t.attach(t.pc.createDataChannel("duel",{ordered:!0})),await t.pc.setLocalDescription(await t.pc.createOffer()),await t.gathered(),{link:t,code:await gh(t.pc.localDescription)}}async accept(t){const e=await vh(t);return!e||e.type!=="answer"?!1:(await this.pc.setRemoteDescription(e),!0)}static async join(t){const e=await vh(t);if(!e||e.type!=="offer")return null;const i=new Es(new RTCPeerConnection({iceServers:_h}));return i.pc.ondatachannel=r=>i.attach(r.channel),await i.pc.setRemoteDescription(e),await i.pc.setLocalDescription(await i.pc.createAnswer()),await i.gathered(),{link:i,code:await gh(i.pc.localDescription)}}send(t){this.channel?.readyState==="open"&&this.channel.send($p(t))}close(){try{this.send({t:"bye"}),this.channel?.close(),this.pc.close()}catch{}this.onState("closed")}attach(t){this.channel=t,t.onopen=()=>this.onState("open"),t.onclose=()=>this.onState("closed"),t.onmessage=e=>{const i=typeof e.data=="string"?Yp(e.data):null;i&&this.onMessage(i)}}gathered(){return this.pc.iceGatheringState==="complete"?Promise.resolve():new Promise(t=>{const e=()=>{this.pc.removeEventListener("icegatheringstatechange",i),t()},i=()=>this.pc.iceGatheringState==="complete"&&e();this.pc.addEventListener("icegatheringstatechange",i),setTimeout(e,jp)})}}function Jp(n,t,e){const i=Math.hypot(n.fx,n.fz)||1,r=n.fx/i,s=n.fz/i;return t.map(a=>{const o=a.pos.x-n.x,l=a.pos.z-n.z,c=o*r+l*s;let u=(o*-s+l*r)/e,d=c/e;const f=Math.hypot(u,d),v=f>1;return v&&(u/=f,d/=f),{kind:a.kind,level:a.level,x:u,y:d,clipped:v}})}const Zp=.3048,Gs=Math.PI/180,Zr=(n=.6)=>({input:{pitch:0,roll:0,throttle:n,assist:"assisted"},fire:!1,radar:!1}),ir=(n,t,e)=>n.events.some(i=>i.type===e&&"by"in i&&i.by===t),Qp=(n,t)=>Math.abs((n-t+3*Math.PI)%(2*Math.PI)-Math.PI);function Qr(n,t,e={}){const i=e.alt??3e3,r=ji({x:0,y:i,z:0,heading:0,speed:e.speed??250}),s=ji({x:t.side??0,y:t.alt??i,z:-t.ahead,heading:t.heading,speed:t.speed});return ja(n,ni(r,un,Ka),ni(s,Rs,Ls),{dronesA:e.dronesA??0})}const Ja=[{id:"flight",title:"Flight basics",summary:"Climb, turn, pull G and level off.",setup:n=>Qr(n,{ahead:9e4,heading:0,speed:220},{alt:2e3}),enemy:()=>Zr(),steps:[{text:"Climb to 12,000 ft",how:"Pull back: S / ↓, or the stick toward you",done:n=>n.d.a.state.y>=12e3*Zp},{text:"Turn to heading 090 (east)",how:"Roll right and pull: D / →, then S / ↓",done:n=>Qp(Ms(n.d.a.state).heading,90*Gs)<8*Gs},{text:"Pull to 5 G",how:"Roll into a turn and pull hard; watch the G on the HUD",done:n=>n.d.a.state.gLoad>=5},{text:"Level off: wings level, nose on the horizon",how:"Let go of the stick, then small corrections",done:n=>{const t=Ms(n.d.a.state);return Math.abs(t.roll)<8*Gs&&Math.abs(t.pitch)<4*Gs&&Math.abs(n.d.a.state.gLoad-1)<.3}}]},{id:"guns",title:"Padlock and guns",summary:"Keep your eyes on the target and shoot it down with the gun.",setup:n=>Qr(n,{ahead:1500,side:150,heading:0,speed:200}),enemy:()=>Zr(.45),steps:[{text:"Lock your view on the target",how:"Hold Space, or tap LOCK (padlock)",done:n=>n.padlock&&Yi(n.d.a.track)!=="none"},{text:"Put the pipper on him and fire",how:"Hold F, FIRE or the trigger when the pipper (circle) covers him",done:n=>ir(n,"a","gun-hit")},{text:"Shoot him down",how:"Keep firing in short bursts",done:n=>n.d.b.health<=0}]},{id:"bvr",title:"Beyond visual range",summary:"Find him with the radar and shoot from inside the launch zone.",radarOff:!0,setup:n=>Qr(n,{ahead:32e3,side:600,alt:3300,heading:Math.PI,speed:230}),enemy:()=>Zr(),steps:[{text:"Switch the radar on",how:"V, RDR, or a long press of B in VR",done:n=>n.d.a.radarOn},{text:"Build a weapons-quality track (WPN)",how:"Keep the nose toward him (the arrow, or the cockpit map)",done:n=>Yi(n.d.a.track)==="weapons"},{text:"Fire a radar missile when the caret is inside the launch zone",how:"T, MRM, or B in VR (the bar left of the altitude)",done:n=>ir(n,"a","launch")},{text:"Keep the radar on him until it hits",how:"Radar on, nose roughly toward him (the missile listens to your radar)",done:n=>ir(n,"a","missile-hit")}],failed:n=>n.d.a.radarMissiles===0&&n.d.missiles.every(t=>t.owner!=="a")&&!ir(n,"a","missile-hit")&&n.d.b.health>=100?"Both radar missiles missed.":null},{id:"defense",title:"Missile defence",summary:"A radar missile is coming: notch it and drop chaff.",setup:n=>Qr(n,{ahead:13e3,side:300,heading:Math.PI,speed:230}),enemy:()=>Zr(),script:n=>{if(n.t<3||n.t>=3.5||n.missiles.some(e=>e.owner==="b"))return;const t=al(n.nextMissileId++,"b","a",n.b.state,"radar",{pos:Jt(n.a.state),vel:je(n.a.state)});t.active=!0,t.notchChance=.85,n.missiles.push(t)},steps:[{text:"Missile coming: turn to put it on your wing (notch)",how:"Turn 90° to the missile (the MISSILE warning; look at the cockpit map)",done:n=>n.d.missiles.some(t=>t.owner==="b"&&yc(t,n.d.a.state))},{text:"Release chaff while notching",how:"Hold C, FLR, or the left trigger / thumbstick click in VR",done:n=>ir(n,"a","flare")},{text:"Survive: let it go past",how:"Hold the notch until the warning goes away",done:n=>n.d.t>4&&n.d.missiles.every(t=>t.owner!=="b")&&n.d.a.health>0}],failed:n=>ir(n,"b","missile-hit")?"The missile hit you. Turn harder to 90° and drop chaff as it closes.":null},{id:"drones",title:"Drone command",summary:"Send your Wisps to find him, then to attack.",radarOff:!0,setup:n=>Qr(n,{ahead:36e3,side:800,heading:Math.PI,speed:220},{dronesA:2}),enemy:()=>Zr(),steps:[{text:"Order your Wisps to scout ahead",how:"Key 6, ORD → SCOUT, or Y in VR",done:n=>n.d.orders.a.order==="scout"},{text:"Get a track from their datalink (radar off)",how:"Fly on; they share what they see",done:n=>!!n.d.a.track.by.datalink&&Yi(n.d.a.track)!=="none"},{text:"Order them to attack your target",how:"Key 4, ORD → ATTACK, or Y in VR",done:n=>n.d.orders.a.order==="attack"},{text:"Bring him down (they shoot, you can help)",how:"Follow them in",done:n=>n.d.b.health<=0||n.d.b.state.crashed}]}],tm=n=>Ja.find(t=>t.id===n);class Za{constructor(t){this.lesson=t}step=0;failure=null;get complete(){return this.step>=this.lesson.steps.length}check(t){if(!(this.complete||this.failure)){for(;!this.complete&&this.lesson.steps[this.step].done(t);)this.step++;this.complete||(this.failure=this.lesson.failed?.(t)??null)}}}const Sc={warden:{airframe:un,sensors:Ka,load:{ammo:500,missiles:2,radarMissiles:2,flares:24,chaff:24},drones:2},monolith:{airframe:Gf,sensors:_p,load:{ammo:300,missiles:2,radarMissiles:4,flares:24,chaff:24},drones:3},harrow:{airframe:Hf,sensors:xp,load:{ammo:500,missiles:4,radarMissiles:2,flares:32,chaff:32},drones:2}},fl=Object.keys(Sc);function pl(n,t){const e=Sc[n],i=ni(t,e.airframe,e.sensors);return Object.assign(i,e.load),i}const Pi=n=>n.d.b.health<=0||n.d.b.state.crashed,xh=n=>n.d.result?.winner==="a";function ai(n,t,e={}){const i=e.alt??4e3,r=pl(e.playerJet??"warden",ji({y:i,heading:0,speed:250})),s=ji({x:t.side??600,y:t.alt??i+300,z:-t.ahead,heading:t.heading??Math.PI,speed:250}),a=t.jet?pl(t.jet,s):ni(s,Rs,Ls);if(e.noMissiles)for(const o of[r,a])o.missiles=o.radarMissiles=0;return e.noIR&&(r.missiles=0),ja(n,r,a,e)}const oi="Overwatch",li="Lantern 2",Is=[{id:"m1-first-watch",title:"First Watch",summary:"Intercept: a lone Ronin is probing the Veil Islands.",briefing:"Spring 2038. The Varn Directorate has been flying closer to the Veil Islands every week. Tonight one of their Ronins crossed the line. Lantern flight: find it and bring it down before it reaches the coast.",skill:"rookie",setup:n=>ai(n,{ahead:26e3},{dronesA:2}),steps:[{text:"Find the intruder",how:"Radar on (V) or let your Wisps scout; get a track",done:n=>n.d.a.track.quality>=.5},{text:"Shoot it down",how:"Missiles from range, the gun if it comes to a merge",done:Pi}],radio:[{at:1,from:oi,text:"Lantern 1, Overwatch. One bandit, bearing north, 26 kilometres. You are cleared to engage."},{step:1,from:oi,text:"Good track, Lantern. He has not seen you yet."},{at:90,from:li,text:"Lantern 1, he is a knife fighter. Do not turn with him if you can help it."}]},{id:"m2-quiet-hunter",title:"Quiet Hunter",summary:"Down a Ronin with a radar missile before it gets close.",briefing:"The Directorate sent a better pilot to find out what happened to the first one. Command wants him stopped at range: you are carrying radar missiles and the gun only. Use the launch zone.",skill:"rookie",setup:n=>ai(n,{ahead:34e3,side:900},{noIR:!0}),steps:[{text:"Build a weapons-quality track (WPN)",how:"Radar on, nose toward him",done:n=>n.d.a.track.quality>=.85},{text:"Down him with a radar missile",how:"Fire inside the launch zone, keep the radar on him",done:n=>Pi(n)&&n.d.lastDamage.b==="missile"}],failed:n=>Pi(n)&&n.d.lastDamage.b!=="missile"?"He went down, but not to a radar missile.":null,radio:[{at:1,from:oi,text:"Lantern 1, single contact, 34 kilometres, high. Radar missiles and the gun only today."},{step:1,from:li,text:"You have him. Wait for the caret to drop into the zone."}]},{id:"m3-shepherd",title:"Shepherd",summary:"Escort: bring both Wisps home while the enemy hunts them.",briefing:"Our two Wisps are carrying sensor pods with everything they saw over Directorate waters. A Ronin and its Shrike are coming for them. Lose neither drone.",skill:"rookie",setup:n=>ai(n,{ahead:22e3},{dronesA:2,dronesB:1}),steps:[{text:"Shoot down the Ronin; lose no Wisp",how:"Keep the drones close (8 rejoin) or let them screen you",done:Pi}],failed:n=>n.events.some(t=>t.type==="drone-down"&&t.side==="a")?"A Wisp was lost with its sensor pod.":null,radio:[{at:1,from:oi,text:"Lantern, one Ronin plus a drone, closing. Those pods must come home."},{at:45,from:li,text:"Watch the Shrike. It will go for the Wisps, not for you."}]},{id:"m4-dark-sensor",title:"Dark Sensor",summary:"Night sensor duel: win without ever switching your radar on.",briefing:"Night patrol near the Directorate radar picket. If you emit, every station on their coast will hear you. Radar stays off: find him with infrared, your eyes and your Wisps.",skill:"veteran",night:!0,radarOff:!0,setup:n=>ai(n,{ahead:2e4,side:400},{dronesA:2}),steps:[{text:"Find him without radar",how:"IRST and the Wisps (6 scout); a track appears on the cockpit map",done:n=>n.d.a.track.quality>=.5},{text:"Shoot him down, radar off",how:"IR missiles and the gun",done:Pi}],failed:n=>n.d.a.radarOn?"You switched the radar on: the whole coast heard you.":null,radio:[{at:1,from:oi,text:"Lantern 1, emission control. Radar off, I say again, radar off."},{step:1,from:li,text:"Infrared has him. Quietly now."}]},{id:"m5-knife-range",title:"Knife Range",summary:"Guns only: a merge with the Directorate's best dogfighter.",briefing:"A Directorate ace has challenged our flight on the open channel: guns only, head-on. Command accepted. No missiles on either side. Do not try to out-turn a Ronin at low speed.",skill:"veteran",setup:n=>ai(n,{ahead:3500,side:150,alt:4e3},{noMissiles:!0}),steps:[{text:"Win the gunfight",how:"Keep your speed, take the shot when the pipper is on him",done:Pi}],radio:[{at:1,from:"Bandit",text:"Lantern. Let us see what your machine can do without its missiles."},{at:20,from:li,text:"Stay fast, use the vertical. He wins a slow turn."}]},{id:"m6-squadron",title:"Squadron",summary:"A Ronin flight with a wingman and a Shrike crosses the line.",briefing:"They are done probing. A full flight is heading for the islands: a leader, his wingman and a Shrike. Down every jet.",skill:"rookie",setup:n=>ai(n,{ahead:28e3},{dronesA:2,kind:"skirmish",jetsB:1,dronesB:1}),steps:[{text:"Down every enemy jet",how:"Use your Wisps (4 attack) and the range",done:xh}],radio:[{at:1,from:oi,text:"Lantern, three contacts, two fast movers and a drone. Engage."},{at:60,from:li,text:"Keep the pressure on, Lantern 1. Their wingman will not quit when the leader goes."}]},{id:"m7-jammer",title:"Jammer",summary:"A Harrow is blinding our radars. Close in and kill it.",briefing:"Our radars across the Veil are full of noise: a Directorate Harrow is jamming from the north. Its noise gives away where it is, but your radar will not get a good track from far out. Get close.",skill:"veteran",setup:n=>ai(n,{ahead:3e4,jet:"harrow"},{dronesA:2}),steps:[{text:"Close in on the jammer",how:"Follow the SPIKE and the arrow; IRST sees through the noise",done:n=>n.d.a.track.quality>=.5},{text:"Shoot the Harrow down",how:"It is agile: missiles first, guns if you must",done:Pi}],radio:[{at:1,from:oi,text:"Lantern, I have only a strobe on the jammer. North, maybe 30 kilometres."},{step:1,from:li,text:"Burn-through! We have him."}]},{id:"m8-sixth-sky",title:"Sixth Sky",summary:"Final battle: the Directorate throws everything at the islands.",briefing:"This is it. Three Directorate jets and their Shrikes are heading for the Veil Islands. Everything we have is in the air. Lantern flight leads.",skill:"veteran",setup:n=>ai(n,{ahead:32e3},{dronesA:2,kind:"skirmish",jetsB:2,dronesB:2}),steps:[{text:"Down every enemy jet",how:"Fight smart: range, drones, the launch zone, the notch",done:xh}],radio:[{at:1,from:oi,text:"All Lantern elements, this is Overwatch. Multiple groups inbound. Weapons free."},{at:120,from:li,text:"Keep going, Lantern 1. The islands are watching."}]}],em=n=>Is.find(t=>t.id===n),nm=(n,t)=>t===0||n.includes(Is[t-1].id);function im(n,t,e,i){const r=[];return n.radio.forEach((s,a)=>{i.has(a)||(s.at!==void 0&&t>=s.at||s.step!==void 0&&e>=s.step)&&(i.add(a),r.push(s))}),r}const rm=5,sm={warden:"Always available",monolith:"Finish the Academy or reach pilot level 3",harrow:"Win a Skirmish or reach pilot level 5"};function Fa(n,t){return t==="warden"?!0:t==="monolith"?n.academy.length>=rm||n.pilot.level>=3:n.stats.skirmishesWon>=1||n.pilot.level>=5}const am={targetMs:1e3/60,minScale:.6,maxScale:1,windowS:2};class om{constructor(t=am){this.o=t,this.scale=t.maxScale}scale;frozen=!1;sum=0;count=0;elapsed=0;fastWindows=0;pendingCheck=null;sample(t){if(this.frozen||!(t>0)||t>250||(this.sum+=t,this.count+=1,this.elapsed+=t/1e3,this.elapsed<this.o.windowS))return null;const e=this.sum/this.count;if(this.sum=0,this.count=0,this.elapsed=0,this.pendingCheck){const{before:i,previous:r}=this.pendingCheck;if(this.pendingCheck=null,e>i*.9)return this.frozen=!0,this.set(r)}if(e>this.o.targetMs*1.25&&this.scale>this.o.minScale)return this.fastWindows=0,this.pendingCheck={before:e,previous:this.scale},this.set(Math.max(this.o.minScale,this.scale-.15));if(e<this.o.targetMs*.85){if(this.fastWindows+=1,this.fastWindows>=3&&this.scale<this.o.maxScale)return this.fastWindows=0,this.set(Math.min(this.o.maxScale,this.scale+.1))}else this.fastWindows=0;return null}set(t){const e=Math.round(t*100)/100;return e===this.scale?null:(this.scale=e,e)}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ec="170",lm=0,yh=1,cm=2,dd=1,hm=2,Xn=3,wi=0,qe=1,$n=2,yi=0,Rr=1,Mh=2,Sh=3,Eh=4,um=5,Vi=100,dm=101,fm=102,pm=103,mm=104,gm=200,vm=201,_m=202,xm=203,ml=204,gl=205,ym=206,Mm=207,Sm=208,Em=209,wm=210,bm=211,Tm=212,Am=213,Rm=214,vl=0,_l=1,xl=2,kr=3,yl=4,Ml=5,Sl=6,El=7,wc=0,Cm=1,Pm=2,Mi=0,Lm=1,Dm=2,Im=3,Um=4,Nm=5,Om=6,Fm=7,fd=300,Br=301,zr=302,wl=303,bl=304,Qa=306,Tl=1e3,Xi=1001,Al=1002,Sn=1003,km=1004,Hs=1005,Pn=1006,uo=1007,qi=1008,ii=1009,pd=1010,md=1011,ws=1012,bc=1013,Ji=1014,Kn=1015,Us=1016,Tc=1017,Ac=1018,Gr=1020,gd=35902,vd=1021,_d=1022,yn=1023,xd=1024,yd=1025,Cr=1026,Hr=1027,Md=1028,Rc=1029,Sd=1030,Cc=1031,Pc=1033,wa=33776,ba=33777,Ta=33778,Aa=33779,Rl=35840,Cl=35841,Pl=35842,Ll=35843,Dl=36196,Il=37492,Ul=37496,Nl=37808,Ol=37809,Fl=37810,kl=37811,Bl=37812,zl=37813,Gl=37814,Hl=37815,Vl=37816,Wl=37817,Xl=37818,ql=37819,$l=37820,Yl=37821,Ra=36492,Kl=36494,jl=36495,Ed=36283,Jl=36284,Zl=36285,Ql=36286,Bm=3200,zm=3201,wd=0,Gm=1,gi="",Ve="srgb",Wr="srgb-linear",to="linear",pe="srgb",rr=7680,wh=519,Hm=512,Vm=513,Wm=514,bd=515,Xm=516,qm=517,$m=518,Ym=519,tc=35044,bh="300 es",jn=2e3,ka=2001;class Xr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const r=this._listeners[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}}const Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fo=Math.PI/180,ec=180/Math.PI;function Zn(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[i&255]+Ie[i>>8&255]+Ie[i>>16&255]+Ie[i>>24&255]).toLowerCase()}function Fe(n,t,e){return Math.max(t,Math.min(e,n))}function Km(n,t){return(n%t+t)%t}function po(n,t,e){return(1-e)*n+e*t}function Rn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function me(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class vt{constructor(t=0,e=0){vt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*r+t.x,this.y=s*r+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wt{constructor(t,e,i,r,s,a,o,l,c){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,l,c)}set(t,e,i,r,s,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],v=i[8],_=r[0],m=r[3],p=r[6],A=r[1],b=r[4],M=r[7],D=r[2],R=r[5],E=r[8];return s[0]=a*_+o*A+l*D,s[3]=a*m+o*b+l*R,s[6]=a*p+o*M+l*E,s[1]=c*_+h*A+u*D,s[4]=c*m+h*b+u*R,s[7]=c*p+h*M+u*E,s[2]=d*_+f*A+v*D,s[5]=d*m+f*b+v*R,s[8]=d*p+f*M+v*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,v=e*u+i*d+r*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/v;return t[0]=u*_,t[1]=(r*c-h*i)*_,t[2]=(o*i-r*a)*_,t[3]=d*_,t[4]=(h*e-r*l)*_,t[5]=(r*s-o*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(mo.makeScale(t,e)),this}rotate(t){return this.premultiply(mo.makeRotation(-t)),this}translate(t,e){return this.premultiply(mo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const mo=new Wt;function Td(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ba(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jm(){const n=Ba("canvas");return n.style.display="block",n}const Th={};function ds(n){n in Th||(Th[n]=!0,console.warn(n))}function Jm(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function Zm(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Qm(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const se={enabled:!0,workingColorSpace:Wr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pe&&(n.r=Qn(n.r),n.g=Qn(n.g),n.b=Qn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pe&&(n.r=Pr(n.r),n.g=Pr(n.g),n.b=Pr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===gi?to:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Qn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Pr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Ah=[.64,.33,.3,.6,.15,.06],Rh=[.2126,.7152,.0722],Ch=[.3127,.329],Ph=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lh=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[Wr]:{primaries:Ah,whitePoint:Ch,transfer:to,toXYZ:Ph,fromXYZ:Lh,luminanceCoefficients:Rh,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:Ah,whitePoint:Ch,transfer:pe,toXYZ:Ph,fromXYZ:Lh,luminanceCoefficients:Rh,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}});let sr;class tg{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{sr===void 0&&(sr=Ba("canvas")),sr.width=t.width,sr.height=t.height;const i=sr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=sr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ba("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Qn(s[a]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Qn(e[i]/255)*255):e[i]=Qn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let eg=0;class Ad{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=Zn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(go(r[a].image)):s.push(go(r[a]))}else s=go(r);i.url=s}return e||(t.images[this.uuid]=i),i}}function go(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?tg.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ng=0;class $e extends Xr{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,i=Xi,r=Xi,s=Pn,a=qi,o=yn,l=ii,c=$e.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=Zn(),this.name="",this.source=new Ad(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Tl:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case Al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Tl:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case Al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=fd;$e.DEFAULT_ANISOTROPY=1;class we{constructor(t=0,e=0,i=0,r=1){we.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],v=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(v+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,M=(f+1)/2,D=(p+1)/2,R=(h+d)/4,E=(u+_)/4,C=(v+m)/4;return b>M&&b>D?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=R/i,s=E/i):M>D?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=R/r,s=C/r):D<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(D),i=E/s,r=C/s),this.set(i,r,s,e),this}let A=Math.sqrt((m-v)*(m-v)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(A)<.001&&(A=1),this.x=(m-v)/A,this.y=(u-_)/A,this.z=(d-h)/A,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ig extends Xr{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);const r={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new $e(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,r=t.textures.length;i<r;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ad(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zi extends ig{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Rd extends $e{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class rg extends $e{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ns{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3];const d=s[a+0],f=s[a+1],v=s[a+2],_=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=v,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==v){let m=1-o;const p=l*d+c*f+h*v+u*_,A=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const D=Math.sqrt(b),R=Math.atan2(D,p*A);m=Math.sin(m*R)/D,o=Math.sin(o*R)/D}const M=o*A;if(l=l*m+d*M,c=c*m+f*M,h=h*m+v*M,u=u*m+_*M,m===1-o){const D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[a],d=s[a+1],f=s[a+2],v=s[a+3];return t[e]=o*v+h*u+l*f-c*d,t[e+1]=l*v+h*d+c*u-o*f,t[e+2]=c*v+h*f+o*d-l*u,t[e+3]=h*v-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(s/2),d=l(i/2),f=l(r/2),v=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"YXZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"ZXY":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"ZYX":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"YZX":this._x=d*h*u+c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u-d*f*v;break;case"XZY":this._x=d*h*u-c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u+d*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fe(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*t._w+i*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*r+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,i=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*i),h=2*(o*e-s*r),u=2*(s*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return vo.copy(this).projectOnVector(t),this.sub(vo)}reflect(t){return this.sub(vo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vo=new F,Dh=new Ns;class Os{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,pn):pn.fromBufferAttribute(s,a),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vs.copy(i.boundingBox)),Vs.applyMatrix4(t.matrixWorld),this.union(Vs)}const r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ts),Ws.subVectors(this.max,ts),ar.subVectors(t.a,ts),or.subVectors(t.b,ts),lr.subVectors(t.c,ts),ci.subVectors(or,ar),hi.subVectors(lr,or),Li.subVectors(ar,lr);let e=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-Li.z,Li.y,ci.z,0,-ci.x,hi.z,0,-hi.x,Li.z,0,-Li.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-Li.y,Li.x,0];return!_o(e,ar,or,lr,Ws)||(e=[1,0,0,0,1,0,0,0,1],!_o(e,ar,or,lr,Ws))?!1:(Xs.crossVectors(ci,hi),e=[Xs.x,Xs.y,Xs.z],_o(e,ar,or,lr,Ws))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const kn=[new F,new F,new F,new F,new F,new F,new F,new F],pn=new F,Vs=new Os,ar=new F,or=new F,lr=new F,ci=new F,hi=new F,Li=new F,ts=new F,Ws=new F,Xs=new F,Di=new F;function _o(n,t,e,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Di.fromArray(n,s);const o=r.x*Math.abs(Di.x)+r.y*Math.abs(Di.y)+r.z*Math.abs(Di.z),l=t.dot(Di),c=e.dot(Di),h=i.dot(Di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const sg=new Os,es=new F,xo=new F;class Lc{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):sg.setFromPoints(t).getCenter(i);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;es.subVectors(t,this.center);const e=es.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(es,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(es.copy(t.center).add(xo)),this.expandByPoint(es.copy(t.center).sub(xo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Bn=new F,yo=new F,qs=new F,ui=new F,Mo=new F,$s=new F,So=new F;class ag{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){yo.copy(t).add(e).multiplyScalar(.5),qs.copy(e).sub(t).normalize(),ui.copy(this.origin).sub(yo);const s=t.distanceTo(e)*.5,a=-this.direction.dot(qs),o=ui.dot(this.direction),l=-ui.dot(qs),c=ui.lengthSq(),h=Math.abs(1-a*a);let u,d,f,v;if(h>0)if(u=a*l-o,d=a*o-l,v=s*h,u>=0)if(d>=-v)if(d<=v){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-v?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=v?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(yo).addScaledVector(qs,d),f}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);const i=Bn.dot(this.direction),r=Bn.dot(Bn)-i*i,s=t.radius*t.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,r=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,r=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,i,r,s){Mo.subVectors(e,t),$s.subVectors(i,t),So.crossVectors(Mo,$s);let a=this.direction.dot(So),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ui.subVectors(this.origin,t);const l=o*this.direction.dot($s.crossVectors(ui,$s));if(l<0)return null;const c=o*this.direction.dot(Mo.cross(ui));if(c<0||l+c>a)return null;const h=-o*ui.dot(So);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class de{constructor(t,e,i,r,s,a,o,l,c,h,u,d,f,v,_,m){de.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,l,c,h,u,d,f,v,_,m)}set(t,e,i,r,s,a,o,l,c,h,u,d,f,v,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=v,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new de().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/cr.setFromMatrixColumn(t,0).length(),s=1/cr.setFromMatrixColumn(t,1).length(),a=1/cr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=a*h,f=a*u,v=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+v*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=v+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,v=c*h,_=c*u;e[0]=d+_*o,e[4]=v*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-v,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,v=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=v+f*o,e[1]=f+v*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,f=a*u,v=o*h,_=o*u;e[0]=l*h,e[4]=v*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,v=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=v*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+v,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*l,f=a*c,v=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-v,e[2]=v*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(og,t,lg)}lookAt(t,e,i){const r=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),di.crossVectors(i,tn),di.lengthSq()===0&&(Math.abs(i.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),di.crossVectors(i,tn)),di.normalize(),Ys.crossVectors(tn,di),r[0]=di.x,r[4]=Ys.x,r[8]=tn.x,r[1]=di.y,r[5]=Ys.y,r[9]=tn.y,r[2]=di.z,r[6]=Ys.z,r[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],v=i[2],_=i[6],m=i[10],p=i[14],A=i[3],b=i[7],M=i[11],D=i[15],R=r[0],E=r[4],C=r[8],x=r[12],g=r[1],y=r[5],w=r[9],I=r[13],U=r[2],N=r[6],H=r[10],$=r[14],V=r[3],ot=r[7],ht=r[11],xt=r[15];return s[0]=a*R+o*g+l*U+c*V,s[4]=a*E+o*y+l*N+c*ot,s[8]=a*C+o*w+l*H+c*ht,s[12]=a*x+o*I+l*$+c*xt,s[1]=h*R+u*g+d*U+f*V,s[5]=h*E+u*y+d*N+f*ot,s[9]=h*C+u*w+d*H+f*ht,s[13]=h*x+u*I+d*$+f*xt,s[2]=v*R+_*g+m*U+p*V,s[6]=v*E+_*y+m*N+p*ot,s[10]=v*C+_*w+m*H+p*ht,s[14]=v*x+_*I+m*$+p*xt,s[3]=A*R+b*g+M*U+D*V,s[7]=A*E+b*y+M*N+D*ot,s[11]=A*C+b*w+M*H+D*ht,s[15]=A*x+b*I+M*$+D*xt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],v=t[3],_=t[7],m=t[11],p=t[15];return v*(+s*l*u-r*c*u-s*o*d+i*c*d+r*o*f-i*l*f)+_*(+e*l*f-e*c*d+s*a*d-r*a*f+r*c*h-s*l*h)+m*(+e*c*u-e*o*f-s*a*u+i*a*f+s*o*h-i*c*h)+p*(-r*o*h-e*l*u+e*o*d+r*a*u-i*a*d+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],v=t[12],_=t[13],m=t[14],p=t[15],A=u*m*c-_*d*c+_*l*f-o*m*f-u*l*p+o*d*p,b=v*d*c-h*m*c-v*l*f+a*m*f+h*l*p-a*d*p,M=h*_*c-v*u*c+v*o*f-a*_*f-h*o*p+a*u*p,D=v*u*l-h*_*l-v*o*d+a*_*d+h*o*m-a*u*m,R=e*A+i*b+r*M+s*D;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/R;return t[0]=A*E,t[1]=(_*d*s-u*m*s-_*r*f+i*m*f+u*r*p-i*d*p)*E,t[2]=(o*m*s-_*l*s+_*r*c-i*m*c-o*r*p+i*l*p)*E,t[3]=(u*l*s-o*d*s-u*r*c+i*d*c+o*r*f-i*l*f)*E,t[4]=b*E,t[5]=(h*m*s-v*d*s+v*r*f-e*m*f-h*r*p+e*d*p)*E,t[6]=(v*l*s-a*m*s-v*r*c+e*m*c+a*r*p-e*l*p)*E,t[7]=(a*d*s-h*l*s+h*r*c-e*d*c-a*r*f+e*l*f)*E,t[8]=M*E,t[9]=(v*u*s-h*_*s-v*i*f+e*_*f+h*i*p-e*u*p)*E,t[10]=(a*_*s-v*o*s+v*i*c-e*_*c-a*i*p+e*o*p)*E,t[11]=(h*o*s-a*u*s-h*i*c+e*u*c+a*i*f-e*o*f)*E,t[12]=D*E,t[13]=(h*_*r-v*u*r+v*i*d-e*_*d-h*i*m+e*u*m)*E,t[14]=(v*o*r-a*_*r-v*i*l+e*_*l+a*i*m-e*o*m)*E,t[15]=(a*u*r-h*o*r+h*i*l-e*u*l-a*i*d+e*o*d)*E,this}scale(t){const e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,a){return this.set(1,i,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,v=s*u,_=a*h,m=a*u,p=o*u,A=l*c,b=l*h,M=l*u,D=i.x,R=i.y,E=i.z;return r[0]=(1-(_+p))*D,r[1]=(f+M)*D,r[2]=(v-b)*D,r[3]=0,r[4]=(f-M)*R,r[5]=(1-(d+p))*R,r[6]=(m+A)*R,r[7]=0,r[8]=(v+b)*E,r[9]=(m-A)*E,r[10]=(1-(d+_))*E,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let s=cr.set(r[0],r[1],r[2]).length();const a=cr.set(r[4],r[5],r[6]).length(),o=cr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],mn.copy(this);const c=1/s,h=1/a,u=1/o;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,e.setFromRotationMatrix(mn),i.x=s,i.y=a,i.z=o,this}makePerspective(t,e,i,r,s,a,o=jn){const l=this.elements,c=2*s/(e-t),h=2*s/(i-r),u=(e+t)/(e-t),d=(i+r)/(i-r);let f,v;if(o===jn)f=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===ka)f=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,a,o=jn){const l=this.elements,c=1/(e-t),h=1/(i-r),u=1/(a-s),d=(e+t)*c,f=(i+r)*h;let v,_;if(o===jn)v=(a+s)*u,_=-2*u;else if(o===ka)v=s*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const cr=new F,mn=new de,og=new F(0,0,0),lg=new F(1,1,1),di=new F,Ys=new F,tn=new F,Ih=new de,Uh=new Ns;class In{constructor(t=0,e=0,i=0,r=In.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ih.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ih,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uh.setFromEuler(this),this.setFromQuaternion(Uh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class Cd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let cg=0;const Nh=new F,hr=new Ns,zn=new de,Ks=new F,ns=new F,hg=new F,ug=new Ns,Oh=new F(1,0,0),Fh=new F(0,1,0),kh=new F(0,0,1),Bh={type:"added"},dg={type:"removed"},ur={type:"childadded",child:null},Eo={type:"childremoved",child:null};class Le extends Xr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Le.DEFAULT_UP.clone();const t=new F,e=new In,i=new Ns,r=new F(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new de},normalMatrix:{value:new Wt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Le.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(Oh,t)}rotateY(t){return this.rotateOnAxis(Fh,t)}rotateZ(t){return this.rotateOnAxis(kh,t)}translateOnAxis(t,e){return Nh.copy(t).applyQuaternion(this.quaternion),this.position.add(Nh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Oh,t)}translateY(t){return this.translateOnAxis(Fh,t)}translateZ(t){return this.translateOnAxis(kh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ks.copy(t):Ks.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(ns,Ks,this.up):zn.lookAt(Ks,ns,this.up),this.quaternion.setFromRotationMatrix(zn),r&&(zn.extractRotation(r.matrixWorld),hr.setFromRotationMatrix(zn),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bh),ur.child=t,this.dispatchEvent(ur),ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dg),Eo.child=t,this.dispatchEvent(Eo),Eo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bh),ur.child=t,this.dispatchEvent(ur),ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,t,hg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,ug,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),v=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),v.length>0&&(i.nodes=v)}return i.object=r,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}Le.DEFAULT_UP=new F(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new F,Gn=new F,wo=new F,Hn=new F,dr=new F,fr=new F,zh=new F,bo=new F,To=new F,Ao=new F,Ro=new we,Co=new we,Po=new we;class cn{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),gn.subVectors(t,e),r.cross(gn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){gn.subVectors(r,e),Gn.subVectors(i,e),wo.subVectors(t,e);const a=gn.dot(gn),o=gn.dot(Gn),l=gn.dot(wo),c=Gn.dot(Gn),h=Gn.dot(wo),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,v=(a*h-o*l)*d;return s.set(1-f-v,v,f)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,i,r,s,a,o,l){return this.getBarycoord(t,e,i,r,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Hn.x),l.addScaledVector(a,Hn.y),l.addScaledVector(o,Hn.z),l)}static getInterpolatedAttribute(t,e,i,r,s,a){return Ro.setScalar(0),Co.setScalar(0),Po.setScalar(0),Ro.fromBufferAttribute(t,e),Co.fromBufferAttribute(t,i),Po.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Ro,s.x),a.addScaledVector(Co,s.y),a.addScaledVector(Po,s.z),a}static isFrontFacing(t,e,i,r){return gn.subVectors(i,e),Gn.subVectors(t,e),gn.cross(Gn).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),gn.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return cn.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,s=this.c;let a,o;dr.subVectors(r,i),fr.subVectors(s,i),bo.subVectors(t,i);const l=dr.dot(bo),c=fr.dot(bo);if(l<=0&&c<=0)return e.copy(i);To.subVectors(t,r);const h=dr.dot(To),u=fr.dot(To);if(h>=0&&u<=h)return e.copy(r);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(dr,a);Ao.subVectors(t,s);const f=dr.dot(Ao),v=fr.dot(Ao);if(v>=0&&f<=v)return e.copy(s);const _=f*c-l*v;if(_<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(i).addScaledVector(fr,o);const m=h*v-f*u;if(m<=0&&u-h>=0&&f-v>=0)return zh.subVectors(s,r),o=(u-h)/(u-h+(f-v)),e.copy(r).addScaledVector(zh,o);const p=1/(m+_+d);return a=_*p,o=d*p,e.copy(i).addScaledVector(dr,a).addScaledVector(fr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},js={h:0,s:0,l:0};function Lo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Zt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,i,r=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.toWorkingColorSpace(this,r),this}setHSL(t,e,i,r=se.workingColorSpace){if(t=Km(t,1),e=Fe(e,0,1),i=Fe(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=Lo(a,s,t+1/3),this.g=Lo(a,s,t),this.b=Lo(a,s,t-1/3)}return se.toWorkingColorSpace(this,r),this}setStyle(t,e=Ve){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){const i=Pd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return se.fromWorkingColorSpace(Ue.copy(this),t),Math.round(Fe(Ue.r*255,0,255))*65536+Math.round(Fe(Ue.g*255,0,255))*256+Math.round(Fe(Ue.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(Ue.copy(this),e);const i=Ue.r,r=Ue.g,s=Ue.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=Ve){se.fromWorkingColorSpace(Ue.copy(this),t);const e=Ue.r,i=Ue.g,r=Ue.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(js);const i=po(fi.h,js.h,e),r=po(fi.s,js.s,e),s=po(fi.l,js.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ue=new Zt;Zt.NAMES=Pd;let fg=0;class qr extends Xr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=Zn(),this.name="",this.blending=Rr,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ml,this.blendDst=gl,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rr,this.stencilZFail=rr,this.stencilZPass=rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Rr&&(i.blending=this.blending),this.side!==wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ml&&(i.blendSrc=this.blendSrc),this.blendDst!==gl&&(i.blendDst=this.blendDst),this.blendEquation!==Vi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==kr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==rr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==rr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=r(t.textures),a=r(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Jn extends qr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Te=new F,Js=new vt;class hn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=tc,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Js.fromBufferAttribute(this,e),Js.applyMatrix3(t),this.setXY(e,Js.x,Js.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Rn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rn(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rn(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rn(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array),r=me(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array),r=me(r,this.array),s=me(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==tc&&(t.usage=this.usage),t}}class Ld extends hn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Dd extends hn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class be extends hn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let pg=0;const on=new de,Do=new Le,pr=new F,en=new Os,is=new Os,Pe=new F;class Ze extends Xr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Td(t)?Dd:Ld)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Wt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,i){return on.makeTranslation(t,e,i),this.applyMatrix4(on),this}scale(t,e,i){return on.makeScale(t,e,i),this.applyMatrix4(on),this}lookAt(t){return Do.lookAt(t),Do.updateMatrix(),this.applyMatrix4(Do.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let r=0,s=t.length;r<s;r++){const a=t[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new be(i,3))}else{for(let i=0,r=e.count;i<r;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Os);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const s=e[i];en.setFromBufferAttribute(s),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Lc);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const i=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];is.setFromBufferAttribute(o),this.morphTargetsRelative?(Pe.addVectors(en.min,is.min),en.expandByPoint(Pe),Pe.addVectors(en.max,is.max),en.expandByPoint(Pe)):(en.expandByPoint(is.min),en.expandByPoint(is.max))}en.getCenter(i);let r=0;for(let s=0,a=t.count;s<a;s++)Pe.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Pe));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pe.fromBufferAttribute(o,c),l&&(pr.fromBufferAttribute(t,c),Pe.add(pr)),r=Math.max(r,i.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new F,l[C]=new F;const c=new F,h=new F,u=new F,d=new vt,f=new vt,v=new vt,_=new F,m=new F;function p(C,x,g){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,x),u.fromBufferAttribute(i,g),d.fromBufferAttribute(s,C),f.fromBufferAttribute(s,x),v.fromBufferAttribute(s,g),h.sub(c),u.sub(c),f.sub(d),v.sub(d);const y=1/(f.x*v.y-v.x*f.y);isFinite(y)&&(_.copy(h).multiplyScalar(v.y).addScaledVector(u,-f.y).multiplyScalar(y),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-v.x).multiplyScalar(y),o[C].add(_),o[x].add(_),o[g].add(_),l[C].add(m),l[x].add(m),l[g].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let C=0,x=A.length;C<x;++C){const g=A[C],y=g.start,w=g.count;for(let I=y,U=y+w;I<U;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const b=new F,M=new F,D=new F,R=new F;function E(C){D.fromBufferAttribute(r,C),R.copy(D);const x=o[C];b.copy(x),b.sub(D.multiplyScalar(D.dot(x))).normalize(),M.crossVectors(R,x);const y=M.dot(l[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,y)}for(let C=0,x=A.length;C<x;++C){const g=A[C],y=g.start,w=g.count;for(let I=y,U=y+w;I<U;I+=3)E(t.getX(I+0)),E(t.getX(I+1)),E(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const r=new F,s=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let d=0,f=t.count;d<f;d+=3){const v=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);r.fromBufferAttribute(e,v),s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,v=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)d[v++]=c[f++]}return new hn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ze,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=t(l,i);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const r=t.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gh=new de,Ii=new ag,Zs=new Lc,Hh=new F,Qs=new F,ta=new F,ea=new F,Io=new F,na=new F,Vh=new F,ia=new F;class Kt extends Le{constructor(t=new Ze,e=new Jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(s&&o){na.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(Io.fromBufferAttribute(u,t),a?na.addScaledVector(Io,h):na.addScaledVector(Io.sub(e),h))}e.add(na)}return e}raycast(t,e){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zs.copy(i.boundingSphere),Zs.applyMatrix4(s),Ii.copy(t.ray).recast(t.near),!(Zs.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(Zs,Hh)===null||Ii.origin.distanceToSquared(Hh)>(t.far-t.near)**2))&&(Gh.copy(s).invert(),Ii.copy(t.ray).applyMatrix4(Gh),!(i.boundingBox!==null&&Ii.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ii)))}_computeIntersections(t,e,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,_=d.length;v<_;v++){const m=d[v],p=a[m.materialIndex],A=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=A,D=b;M<D;M+=3){const R=o.getX(M),E=o.getX(M+1),C=o.getX(M+2);r=ra(this,p,t,i,c,h,u,R,E,C),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const v=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=v,p=_;m<p;m+=3){const A=o.getX(m),b=o.getX(m+1),M=o.getX(m+2);r=ra(this,a,t,i,c,h,u,A,b,M),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,_=d.length;v<_;v++){const m=d[v],p=a[m.materialIndex],A=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=A,D=b;M<D;M+=3){const R=M,E=M+1,C=M+2;r=ra(this,p,t,i,c,h,u,R,E,C),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const v=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=v,p=_;m<p;m+=3){const A=m,b=m+1,M=m+2;r=ra(this,a,t,i,c,h,u,A,b,M),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function mg(n,t,e,i,r,s,a,o){let l;if(t.side===qe?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,t.side===wi,o),l===null)return null;ia.copy(o),ia.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(ia);return c<e.near||c>e.far?null:{distance:c,point:ia.clone(),object:n}}function ra(n,t,e,i,r,s,a,o,l,c){n.getVertexPosition(o,Qs),n.getVertexPosition(l,ta),n.getVertexPosition(c,ea);const h=mg(n,t,e,i,Qs,ta,ea,Vh);if(h){const u=new F;cn.getBarycoord(Vh,Qs,ta,ea,u),r&&(h.uv=cn.getInterpolatedAttribute(r,o,l,c,u,new vt)),s&&(h.uv1=cn.getInterpolatedAttribute(s,o,l,c,u,new vt)),a&&(h.normal=cn.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new F,materialIndex:0};cn.getNormal(Qs,ta,ea,d.normal),h.face=d,h.barycoord=u}return h}class He extends Ze{constructor(t=1,e=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;v("z","y","x",-1,-1,i,e,t,a,s,0),v("z","y","x",1,-1,i,e,-t,a,s,1),v("x","z","y",1,1,t,i,e,r,a,2),v("x","z","y",1,-1,t,i,-e,r,a,3),v("x","y","z",1,-1,t,e,i,r,s,4),v("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(u,2));function v(_,m,p,A,b,M,D,R,E,C,x){const g=M/E,y=D/C,w=M/2,I=D/2,U=R/2,N=E+1,H=C+1;let $=0,V=0;const ot=new F;for(let ht=0;ht<H;ht++){const xt=ht*y-I;for(let Ft=0;Ft<N;Ft++){const Xt=Ft*g-w;ot[_]=Xt*A,ot[m]=xt*b,ot[p]=U,c.push(ot.x,ot.y,ot.z),ot[_]=0,ot[m]=0,ot[p]=R>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(Ft/E),u.push(1-ht/C),$+=1}}for(let ht=0;ht<C;ht++)for(let xt=0;xt<E;xt++){const Ft=d+xt+N*ht,Xt=d+xt+N*(ht+1),et=d+(xt+1)+N*(ht+1),ft=d+(xt+1)+N*ht;l.push(Ft,Xt,ft),l.push(Xt,et,ft),V+=6}o.addGroup(f,V,x),f+=V,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new He(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Vr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function Ge(n){const t={};for(let e=0;e<n.length;e++){const i=Vr(n[e]);for(const r in i)t[r]=i[r]}return t}function gg(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Id(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const vg={clone:Vr,merge:Ge};var _g=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bi extends qr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_g,this.fragmentShader=xg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vr(t.uniforms),this.uniformsGroups=gg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Ud extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=jn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const pi=new F,Wh=new vt,Xh=new vt;class ln extends Ud{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ec*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(fo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ec*2*Math.atan(Math.tan(fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,Wh,Xh),e.subVectors(Xh,Wh)}setViewOffset(t,e,i,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(fo*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const mr=-90,gr=1;class yg extends Le{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ln(mr,gr,t,e);r.layers=this.layers,this.add(r);const s=new ln(mr,gr,t,e);s.layers=this.layers,this.add(s);const a=new ln(mr,gr,t,e);a.layers=this.layers,this.add(a);const o=new ln(mr,gr,t,e);o.layers=this.layers,this.add(o);const l=new ln(mr,gr,t,e);l.layers=this.layers,this.add(l);const c=new ln(mr,gr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===jn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ka)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,a),t.setRenderTarget(i,2,r),t.render(e,o),t.setRenderTarget(i,3,r),t.render(e,l),t.setRenderTarget(i,4,r),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,r),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class Nd extends $e{constructor(t,e,i,r,s,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Br,super(t,e,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Mg extends Zi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Nd(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Pn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new He(5,5,5),s=new bi({name:"CubemapFromEquirect",uniforms:Vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qe,blending:yi});s.uniforms.tEquirect.value=e;const a=new Kt(r,s),o=e.minFilter;return e.minFilter===qi&&(e.minFilter=Pn),new yg(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,r){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,r);t.setRenderTarget(s)}}const Uo=new F,Sg=new F,Eg=new Wt;class ki{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=Uo.subVectors(i,e).cross(Sg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Uo),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Eg.getNormalMatrix(t),r=this.coplanarPoint(Uo).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ui=new Lc,sa=new F;class Dc{constructor(t=new ki,e=new ki,i=new ki,r=new ki,s=new ki,a=new ki){this.planes=[t,e,i,r,s,a]}set(t,e,i,r,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=jn){const i=this.planes,r=t.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],f=r[8],v=r[9],_=r[10],m=r[11],p=r[12],A=r[13],b=r[14],M=r[15];if(i[0].setComponents(l-s,d-c,m-f,M-p).normalize(),i[1].setComponents(l+s,d+c,m+f,M+p).normalize(),i[2].setComponents(l+a,d+h,m+v,M+A).normalize(),i[3].setComponents(l-a,d-h,m-v,M-A).normalize(),i[4].setComponents(l-o,d-u,m-_,M-b).normalize(),e===jn)i[5].setComponents(l+o,d+u,m+_,M+b).normalize();else if(e===ka)i[5].setComponents(o,u,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){return Ui.center.set(0,0,0),Ui.radius=.7071067811865476,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if(sa.x=r.normal.x>0?t.max.x:t.min.x,sa.y=r.normal.y>0?t.max.y:t.min.y,sa.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(sa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Od(){let n=null,t=!1,e=null,i=null;function r(s,a){e(s,a),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function wg(n){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,v)=>f.start-v.start);let d=0;for(let f=1;f<u.length;f++){const v=u[d],_=u[f];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,v=u.length;f<v;f++){const _=u[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}class tr extends Ze{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=t/o,d=e/l,f=[],v=[],_=[],m=[];for(let p=0;p<h;p++){const A=p*d-a;for(let b=0;b<c;b++){const M=b*u-s;v.push(M,-A,0),_.push(0,0,1),m.push(b/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let A=0;A<o;A++){const b=A+c*p,M=A+c*(p+1),D=A+1+c*(p+1),R=A+1+c*p;f.push(b,M,R),f.push(M,D,R)}this.setIndex(f),this.setAttribute("position",new be(v,3)),this.setAttribute("normal",new be(_,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tr(t.width,t.height,t.widthSegments,t.heightSegments)}}var bg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ag=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Dg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ig=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,kg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Bg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$g=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Yg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Kg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,jg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Jg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e0="gl_FragColor = linearToOutputTexel( gl_FragColor );",n0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,s0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,a0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,l0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,f0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,v0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,_0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,E0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,w0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,b0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,T0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,U0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,B0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,G0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,V0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,tv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ev=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,iv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,av=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ov=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,lv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,cv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,hv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,uv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,dv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,pv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,_v=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,xv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ev=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Av=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Lv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Dv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Iv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ov=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Fv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,kv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Bv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Vv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Xv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,qv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$v=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Kv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Qv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,t_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,e_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,n_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,i_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$t={alphahash_fragment:bg,alphahash_pars_fragment:Tg,alphamap_fragment:Ag,alphamap_pars_fragment:Rg,alphatest_fragment:Cg,alphatest_pars_fragment:Pg,aomap_fragment:Lg,aomap_pars_fragment:Dg,batching_pars_vertex:Ig,batching_vertex:Ug,begin_vertex:Ng,beginnormal_vertex:Og,bsdfs:Fg,iridescence_fragment:kg,bumpmap_pars_fragment:Bg,clipping_planes_fragment:zg,clipping_planes_pars_fragment:Gg,clipping_planes_pars_vertex:Hg,clipping_planes_vertex:Vg,color_fragment:Wg,color_pars_fragment:Xg,color_pars_vertex:qg,color_vertex:$g,common:Yg,cube_uv_reflection_fragment:Kg,defaultnormal_vertex:jg,displacementmap_pars_vertex:Jg,displacementmap_vertex:Zg,emissivemap_fragment:Qg,emissivemap_pars_fragment:t0,colorspace_fragment:e0,colorspace_pars_fragment:n0,envmap_fragment:i0,envmap_common_pars_fragment:r0,envmap_pars_fragment:s0,envmap_pars_vertex:a0,envmap_physical_pars_fragment:v0,envmap_vertex:o0,fog_vertex:l0,fog_pars_vertex:c0,fog_fragment:h0,fog_pars_fragment:u0,gradientmap_pars_fragment:d0,lightmap_pars_fragment:f0,lights_lambert_fragment:p0,lights_lambert_pars_fragment:m0,lights_pars_begin:g0,lights_toon_fragment:_0,lights_toon_pars_fragment:x0,lights_phong_fragment:y0,lights_phong_pars_fragment:M0,lights_physical_fragment:S0,lights_physical_pars_fragment:E0,lights_fragment_begin:w0,lights_fragment_maps:b0,lights_fragment_end:T0,logdepthbuf_fragment:A0,logdepthbuf_pars_fragment:R0,logdepthbuf_pars_vertex:C0,logdepthbuf_vertex:P0,map_fragment:L0,map_pars_fragment:D0,map_particle_fragment:I0,map_particle_pars_fragment:U0,metalnessmap_fragment:N0,metalnessmap_pars_fragment:O0,morphinstance_vertex:F0,morphcolor_vertex:k0,morphnormal_vertex:B0,morphtarget_pars_vertex:z0,morphtarget_vertex:G0,normal_fragment_begin:H0,normal_fragment_maps:V0,normal_pars_fragment:W0,normal_pars_vertex:X0,normal_vertex:q0,normalmap_pars_fragment:$0,clearcoat_normal_fragment_begin:Y0,clearcoat_normal_fragment_maps:K0,clearcoat_pars_fragment:j0,iridescence_pars_fragment:J0,opaque_fragment:Z0,packing:Q0,premultiplied_alpha_fragment:tv,project_vertex:ev,dithering_fragment:nv,dithering_pars_fragment:iv,roughnessmap_fragment:rv,roughnessmap_pars_fragment:sv,shadowmap_pars_fragment:av,shadowmap_pars_vertex:ov,shadowmap_vertex:lv,shadowmask_pars_fragment:cv,skinbase_vertex:hv,skinning_pars_vertex:uv,skinning_vertex:dv,skinnormal_vertex:fv,specularmap_fragment:pv,specularmap_pars_fragment:mv,tonemapping_fragment:gv,tonemapping_pars_fragment:vv,transmission_fragment:_v,transmission_pars_fragment:xv,uv_pars_fragment:yv,uv_pars_vertex:Mv,uv_vertex:Sv,worldpos_vertex:Ev,background_vert:wv,background_frag:bv,backgroundCube_vert:Tv,backgroundCube_frag:Av,cube_vert:Rv,cube_frag:Cv,depth_vert:Pv,depth_frag:Lv,distanceRGBA_vert:Dv,distanceRGBA_frag:Iv,equirect_vert:Uv,equirect_frag:Nv,linedashed_vert:Ov,linedashed_frag:Fv,meshbasic_vert:kv,meshbasic_frag:Bv,meshlambert_vert:zv,meshlambert_frag:Gv,meshmatcap_vert:Hv,meshmatcap_frag:Vv,meshnormal_vert:Wv,meshnormal_frag:Xv,meshphong_vert:qv,meshphong_frag:$v,meshphysical_vert:Yv,meshphysical_frag:Kv,meshtoon_vert:jv,meshtoon_frag:Jv,points_vert:Zv,points_frag:Qv,shadow_vert:t_,shadow_frag:e_,sprite_vert:n_,sprite_frag:i_},Mt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},An={basic:{uniforms:Ge([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Ge([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Ge([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Ge([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Ge([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Ge([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Ge([Mt.points,Mt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Ge([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Ge([Mt.common,Mt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Ge([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Ge([Mt.sprite,Mt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Ge([Mt.common,Mt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Ge([Mt.lights,Mt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};An.physical={uniforms:Ge([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const aa={r:0,b:0,g:0},Ni=new In,r_=new de;function s_(n,t,e,i,r,s,a){const o=new Zt(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function v(A){let b=A.isScene===!0?A.background:null;return b&&b.isTexture&&(b=(A.backgroundBlurriness>0?e:t).get(b)),b}function _(A){let b=!1;const M=v(A);M===null?p(o,l):M&&M.isColor&&(p(M,1),b=!0);const D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(A,b){const M=v(b);M&&(M.isCubeTexture||M.mapping===Qa)?(h===void 0&&(h=new Kt(new He(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:Vr(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Ni.copy(b.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(r_.makeRotationFromEuler(Ni)),h.material.toneMapped=se.getTransfer(M.colorSpace)!==pe,(u!==M||d!==M.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Kt(new tr(2,2),new bi({name:"BackgroundMaterial",uniforms:Vr(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=se.getTransfer(M.colorSpace)!==pe,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function p(A,b){A.getRGB(aa,Id(n)),i.buffers.color.setClear(aa.r,aa.g,aa.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(A,b=1){o.set(A),l=b,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,p(o,l)},render:_,addToRenderList:m}}function a_(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,a=!1;function o(g,y,w,I,U){let N=!1;const H=u(I,w,y);s!==H&&(s=H,c(s.object)),N=f(g,I,w,U),N&&v(g,I,w,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,M(g,y,w,I),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return n.createVertexArray()}function c(g){return n.bindVertexArray(g)}function h(g){return n.deleteVertexArray(g)}function u(g,y,w){const I=w.wireframe===!0;let U=i[g.id];U===void 0&&(U={},i[g.id]=U);let N=U[y.id];N===void 0&&(N={},U[y.id]=N);let H=N[I];return H===void 0&&(H=d(l()),N[I]=H),H}function d(g){const y=[],w=[],I=[];for(let U=0;U<e;U++)y[U]=0,w[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:w,attributeDivisors:I,object:g,attributes:{},index:null}}function f(g,y,w,I){const U=s.attributes,N=y.attributes;let H=0;const $=w.getAttributes();for(const V in $)if($[V].location>=0){const ht=U[V];let xt=N[V];if(xt===void 0&&(V==="instanceMatrix"&&g.instanceMatrix&&(xt=g.instanceMatrix),V==="instanceColor"&&g.instanceColor&&(xt=g.instanceColor)),ht===void 0||ht.attribute!==xt||xt&&ht.data!==xt.data)return!0;H++}return s.attributesNum!==H||s.index!==I}function v(g,y,w,I){const U={},N=y.attributes;let H=0;const $=w.getAttributes();for(const V in $)if($[V].location>=0){let ht=N[V];ht===void 0&&(V==="instanceMatrix"&&g.instanceMatrix&&(ht=g.instanceMatrix),V==="instanceColor"&&g.instanceColor&&(ht=g.instanceColor));const xt={};xt.attribute=ht,ht&&ht.data&&(xt.data=ht.data),U[V]=xt,H++}s.attributes=U,s.attributesNum=H,s.index=I}function _(){const g=s.newAttributes;for(let y=0,w=g.length;y<w;y++)g[y]=0}function m(g){p(g,0)}function p(g,y){const w=s.newAttributes,I=s.enabledAttributes,U=s.attributeDivisors;w[g]=1,I[g]===0&&(n.enableVertexAttribArray(g),I[g]=1),U[g]!==y&&(n.vertexAttribDivisor(g,y),U[g]=y)}function A(){const g=s.newAttributes,y=s.enabledAttributes;for(let w=0,I=y.length;w<I;w++)y[w]!==g[w]&&(n.disableVertexAttribArray(w),y[w]=0)}function b(g,y,w,I,U,N,H){H===!0?n.vertexAttribIPointer(g,y,w,U,N):n.vertexAttribPointer(g,y,w,I,U,N)}function M(g,y,w,I){_();const U=I.attributes,N=w.getAttributes(),H=y.defaultAttributeValues;for(const $ in N){const V=N[$];if(V.location>=0){let ot=U[$];if(ot===void 0&&($==="instanceMatrix"&&g.instanceMatrix&&(ot=g.instanceMatrix),$==="instanceColor"&&g.instanceColor&&(ot=g.instanceColor)),ot!==void 0){const ht=ot.normalized,xt=ot.itemSize,Ft=t.get(ot);if(Ft===void 0)continue;const Xt=Ft.buffer,et=Ft.type,ft=Ft.bytesPerElement,At=et===n.INT||et===n.UNSIGNED_INT||ot.gpuType===bc;if(ot.isInterleavedBufferAttribute){const gt=ot.data,W=gt.stride,Y=ot.offset;if(gt.isInstancedInterleavedBuffer){for(let G=0;G<V.locationSize;G++)p(V.location+G,gt.meshPerAttribute);g.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let G=0;G<V.locationSize;G++)m(V.location+G);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let G=0;G<V.locationSize;G++)b(V.location+G,xt/V.locationSize,et,ht,W*ft,(Y+xt/V.locationSize*G)*ft,At)}else{if(ot.isInstancedBufferAttribute){for(let gt=0;gt<V.locationSize;gt++)p(V.location+gt,ot.meshPerAttribute);g.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let gt=0;gt<V.locationSize;gt++)m(V.location+gt);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let gt=0;gt<V.locationSize;gt++)b(V.location+gt,xt/V.locationSize,et,ht,xt*ft,xt/V.locationSize*gt*ft,At)}}else if(H!==void 0){const ht=H[$];if(ht!==void 0)switch(ht.length){case 2:n.vertexAttrib2fv(V.location,ht);break;case 3:n.vertexAttrib3fv(V.location,ht);break;case 4:n.vertexAttrib4fv(V.location,ht);break;default:n.vertexAttrib1fv(V.location,ht)}}}}A()}function D(){C();for(const g in i){const y=i[g];for(const w in y){const I=y[w];for(const U in I)h(I[U].object),delete I[U];delete y[w]}delete i[g]}}function R(g){if(i[g.id]===void 0)return;const y=i[g.id];for(const w in y){const I=y[w];for(const U in I)h(I[U].object),delete I[U];delete y[w]}delete i[g.id]}function E(g){for(const y in i){const w=i[y];if(w[g.id]===void 0)continue;const I=w[g.id];for(const U in I)h(I[U].object),delete I[U];delete w[g.id]}}function C(){x(),a=!0,s!==r&&(s=r,c(s.object))}function x(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:x,dispose:D,releaseStatesOfGeometry:R,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:m,disableUnusedAttributes:A}}function o_(n,t,e){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let v=0;v<u;v++)f+=h[v];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<c.length;v++)a(c[v],h[v],d[v]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let v=0;for(let _=0;_<u;_++)v+=h[_]*d[_];e.update(v,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function l_(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(E){return!(E!==yn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const C=E===Us&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==ii&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Kn&&!C)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=v>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:A,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:D,maxSamples:R}}function c_(n){const t=this;let e=null,i=0,r=!1,s=!1;const a=new ki,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||r;return r=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const v=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!r||v===null||v.length===0||s&&!m)s?h(null):c();else{const A=s?0:i,b=A*4;let M=p.clippingState||null;l.value=M,M=h(v,d,b,f);for(let D=0;D!==b;++D)M[D]=e[D];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,v){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,v!==!0||m===null){const p=f+_*4,A=d.matrixWorldInverse;o.getNormalMatrix(A),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,M=f;b!==_;++b,M+=4)a.copy(u[b]).applyMatrix4(A,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function h_(n){let t=new WeakMap;function e(a,o){return o===wl?a.mapping=Br:o===bl&&(a.mapping=zr),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===wl||o===bl)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Mg(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",r),e(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}class Fd extends Ud{constructor(t=-1,e=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-t,a=i+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const wr=4,qh=[.125,.215,.35,.446,.526,.582],Wi=20,No=new Fd,$h=new Zt;let Oo=null,Fo=0,ko=0,Bo=!1;const Bi=(1+Math.sqrt(5))/2,vr=1/Bi,Yh=[new F(-Bi,vr,0),new F(Bi,vr,0),new F(-vr,0,Bi),new F(vr,0,Bi),new F(0,Bi,-vr),new F(0,Bi,vr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class Kh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100){Oo=this._renderer.getRenderTarget(),Fo=this._renderer.getActiveCubeFace(),ko=this._renderer.getActiveMipmapLevel(),Bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Oo,Fo,ko),this._renderer.xr.enabled=Bo,t.scissorTest=!1,oa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Br||t.mapping===zr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Oo=this._renderer.getRenderTarget(),Fo=this._renderer.getActiveCubeFace(),ko=this._renderer.getActiveMipmapLevel(),Bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:Us,format:yn,colorSpace:Wr,depthBuffer:!1},r=jh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jh(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=u_(s)),this._blurMaterial=d_(s,t,e)}return r}_compileMaterial(t){const e=new Kt(this._lodPlanes[0],t);this._renderer.compile(e,No)}_sceneToCubeUV(t,e,i,r){const o=new ln(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor($h),h.toneMapping=Mi,h.autoClear=!1;const f=new Jn({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),v=new Kt(new He,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy($h),_=!0);for(let p=0;p<6;p++){const A=p%3;A===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):A===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const b=this._cubeSize;oa(r,A*b,p>2?b:0,b,b),h.setRenderTarget(r),_&&h.render(v,o),h.render(t,o)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===Br||t.mapping===zr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jh());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Kt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;oa(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,No)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Yh[(r-s-1)%Yh.length];this._blur(t,s-1,s,a,o)}e.autoClear=i}_blur(t,e,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,r,"latitudinal",s),this._halfBlur(a,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Kt(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[i]-1,v=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Wi-1),_=s/v,m=isFinite(s)?1+Math.floor(h*_):Wi;m>Wi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Wi}`);const p=[];let A=0;for(let E=0;E<Wi;++E){const C=E/_,x=Math.exp(-C*C/2);p.push(x),E===0?A+=x:E<m&&(A+=2*x)}for(let E=0;E<p.length;E++)p[E]=p[E]/A;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:b}=this;d.dTheta.value=v,d.mipInt.value=b-i;const M=this._sizeLods[r],D=3*M*(r>b-wr?r-b+wr:0),R=4*(this._cubeSize-M);oa(e,D,R,3*M,2*M),l.setRenderTarget(e),l.render(u,No)}}function u_(n){const t=[],e=[],i=[];let r=n;const s=n-wr+1+qh.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let l=1/o;a>n-wr?l=qh[a-n+wr-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,v=6,_=3,m=2,p=1,A=new Float32Array(_*v*f),b=new Float32Array(m*v*f),M=new Float32Array(p*v*f);for(let R=0;R<f;R++){const E=R%3*2/3-1,C=R>2?0:-1,x=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];A.set(x,_*v*R),b.set(d,m*v*R);const g=[R,R,R,R,R,R];M.set(g,p*v*R)}const D=new Ze;D.setAttribute("position",new hn(A,_)),D.setAttribute("uv",new hn(b,m)),D.setAttribute("faceIndex",new hn(M,p)),t.push(D),r>wr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function jh(n,t,e){const i=new Zi(n,t,e);return i.texture.mapping=Qa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function oa(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function d_(n,t,e){const i=new Float32Array(Wi),r=new F(0,1,0);return new bi({name:"SphericalGaussianBlur",defines:{n:Wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Jh(){return new bi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Zh(){return new bi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Ic(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function f_(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===wl||l===bl,h=l===Br||l===zr;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Kh(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&r(f)?(e===null&&(e=new Kh(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function p_(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const r=e(i);return r===null&&ds("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function m_(n,t,e,i){const r={},s=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const v in d.attributes)t.remove(d.attributes[v]);for(const v in d.morphAttributes){const _=d.morphAttributes[v];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",a),delete r[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const v in d)t.update(d[v],n.ARRAY_BUFFER);const f=u.morphAttributes;for(const v in f){const _=f[v];for(let m=0,p=_.length;m<p;m++)t.update(_[m],n.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,v=u.attributes.position;let _=0;if(f!==null){const A=f.array;_=f.version;for(let b=0,M=A.length;b<M;b+=3){const D=A[b+0],R=A[b+1],E=A[b+2];d.push(D,R,R,E,E,D)}}else if(v!==void 0){const A=v.array;_=v.version;for(let b=0,M=A.length/3-1;b<M;b+=3){const D=b+0,R=b+1,E=b+2;d.push(D,R,R,E,E,D)}}else return;const m=new(Td(d)?Dd:Ld)(d,1);m.version=_;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function g_(n,t,e){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,s,d*a),e.update(f,i,1)}function c(d,f,v){v!==0&&(n.drawElementsInstanced(i,f,s,d*a,v),e.update(f,i,v))}function h(d,f,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,v);let m=0;for(let p=0;p<v;p++)m+=f[p];e.update(m,i,1)}function u(d,f,v,_){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,_,0,v);let p=0;for(let A=0;A<v;A++)p+=f[A]*_[A];e.update(p,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function v_(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(s/3);break;case n.LINES:e.lines+=o*(s/2);break;case n.LINE_STRIP:e.lines+=o*(s-1);break;case n.LINE_LOOP:e.lines+=o*s;break;case n.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function __(n,t,e){const i=new WeakMap,r=new we;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let g=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",g)};var f=g;d!==void 0&&d.texture.dispose();const v=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],A=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let M=0;v===!0&&(M=1),_===!0&&(M=2),m===!0&&(M=3);let D=o.attributes.position.count*M,R=1;D>t.maxTextureSize&&(R=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);const E=new Float32Array(D*R*4*u),C=new Rd(E,D,R,u);C.type=Kn,C.needsUpdate=!0;const x=M*4;for(let y=0;y<u;y++){const w=p[y],I=A[y],U=b[y],N=D*R*4*y;for(let H=0;H<w.count;H++){const $=H*x;v===!0&&(r.fromBufferAttribute(w,H),E[N+$+0]=r.x,E[N+$+1]=r.y,E[N+$+2]=r.z,E[N+$+3]=0),_===!0&&(r.fromBufferAttribute(I,H),E[N+$+4]=r.x,E[N+$+5]=r.y,E[N+$+6]=r.z,E[N+$+7]=0),m===!0&&(r.fromBufferAttribute(U,H),E[N+$+8]=r.x,E[N+$+9]=r.y,E[N+$+10]=r.z,E[N+$+11]=U.itemSize===4?r.w:1)}}d={count:u,texture:C,size:new vt(D,R)},i.set(o,d),o.addEventListener("dispose",g)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let v=0;for(let m=0;m<c.length;m++)v+=c[m];const _=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function x_(n,t,e,i){let r=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}class kd extends $e{constructor(t,e,i,r,s,a,o,l,c,h=Cr){if(h!==Cr&&h!==Hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Cr&&(i=Ji),i===void 0&&h===Hr&&(i=Gr),super(null,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Sn,this.minFilter=l!==void 0?l:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Bd=new $e,Qh=new kd(1,1),zd=new Rd,Gd=new rg,Hd=new Nd,tu=[],eu=[],nu=new Float32Array(16),iu=new Float32Array(9),ru=new Float32Array(4);function $r(n,t,e){const i=n[0];if(i<=0||i>0)return n;const r=t*e;let s=tu[r];if(s===void 0&&(s=new Float32Array(r),tu[r]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(s,o)}return s}function Re(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ce(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function eo(n,t){let e=eu[t];e===void 0&&(e=new Int32Array(t),eu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function y_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function M_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2fv(this.addr,t),Ce(e,t)}}function S_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;n.uniform3fv(this.addr,t),Ce(e,t)}}function E_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4fv(this.addr,t),Ce(e,t)}}function w_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,i))return;ru.set(i),n.uniformMatrix2fv(this.addr,!1,ru),Ce(e,i)}}function b_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,i))return;iu.set(i),n.uniformMatrix3fv(this.addr,!1,iu),Ce(e,i)}}function T_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,i))return;nu.set(i),n.uniformMatrix4fv(this.addr,!1,nu),Ce(e,i)}}function A_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function R_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2iv(this.addr,t),Ce(e,t)}}function C_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;n.uniform3iv(this.addr,t),Ce(e,t)}}function P_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4iv(this.addr,t),Ce(e,t)}}function L_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function D_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2uiv(this.addr,t),Ce(e,t)}}function I_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;n.uniform3uiv(this.addr,t),Ce(e,t)}}function U_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4uiv(this.addr,t),Ce(e,t)}}function N_(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Qh.compareFunction=bd,s=Qh):s=Bd,e.setTexture2D(t||s,r)}function O_(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Gd,r)}function F_(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||Hd,r)}function k_(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||zd,r)}function B_(n){switch(n){case 5126:return y_;case 35664:return M_;case 35665:return S_;case 35666:return E_;case 35674:return w_;case 35675:return b_;case 35676:return T_;case 5124:case 35670:return A_;case 35667:case 35671:return R_;case 35668:case 35672:return C_;case 35669:case 35673:return P_;case 5125:return L_;case 36294:return D_;case 36295:return I_;case 36296:return U_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return O_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return k_}}function z_(n,t){n.uniform1fv(this.addr,t)}function G_(n,t){const e=$r(t,this.size,2);n.uniform2fv(this.addr,e)}function H_(n,t){const e=$r(t,this.size,3);n.uniform3fv(this.addr,e)}function V_(n,t){const e=$r(t,this.size,4);n.uniform4fv(this.addr,e)}function W_(n,t){const e=$r(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function X_(n,t){const e=$r(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function q_(n,t){const e=$r(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function $_(n,t){n.uniform1iv(this.addr,t)}function Y_(n,t){n.uniform2iv(this.addr,t)}function K_(n,t){n.uniform3iv(this.addr,t)}function j_(n,t){n.uniform4iv(this.addr,t)}function J_(n,t){n.uniform1uiv(this.addr,t)}function Z_(n,t){n.uniform2uiv(this.addr,t)}function Q_(n,t){n.uniform3uiv(this.addr,t)}function tx(n,t){n.uniform4uiv(this.addr,t)}function ex(n,t,e){const i=this.cache,r=t.length,s=eo(e,r);Re(i,s)||(n.uniform1iv(this.addr,s),Ce(i,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||Bd,s[a])}function nx(n,t,e){const i=this.cache,r=t.length,s=eo(e,r);Re(i,s)||(n.uniform1iv(this.addr,s),Ce(i,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Gd,s[a])}function ix(n,t,e){const i=this.cache,r=t.length,s=eo(e,r);Re(i,s)||(n.uniform1iv(this.addr,s),Ce(i,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||Hd,s[a])}function rx(n,t,e){const i=this.cache,r=t.length,s=eo(e,r);Re(i,s)||(n.uniform1iv(this.addr,s),Ce(i,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||zd,s[a])}function sx(n){switch(n){case 5126:return z_;case 35664:return G_;case 35665:return H_;case 35666:return V_;case 35674:return W_;case 35675:return X_;case 35676:return q_;case 5124:case 35670:return $_;case 35667:case 35671:return Y_;case 35668:case 35672:return K_;case 35669:case 35673:return j_;case 5125:return J_;case 36294:return Z_;case 36295:return Q_;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return rx}}class ax{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=B_(e.type)}}class ox{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sx(e.type)}}class lx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(t,e[o.id],i)}}}const zo=/(\w+)(\])?(\[|\.)?/g;function su(n,t){n.seq.push(t),n.map[t.id]=t}function cx(n,t,e){const i=n.name,r=i.length;for(zo.lastIndex=0;;){const s=zo.exec(i),a=zo.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){su(e,c===void 0?new ax(o,n,t):new ox(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new lx(o),su(e,u)),e=u}}}class Ca{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);cx(s,a,this)}}setValue(t,e,i,r){const s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,s=t.length;r!==s;++r){const a=t[r];a.id in e&&i.push(a)}return i}}function au(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const hx=37297;let ux=0;function dx(n,t){const e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const ou=new Wt;function fx(n){se._getMatrix(ou,se.workingColorSpace,n);const t=`mat3( ${ou.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(n)){case to:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function lu(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=n.getShaderInfoLog(t).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+dx(n.getShaderSource(t),a)}else return r}function px(n,t){const e=fx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function mx(n,t){let e;switch(t){case Lm:e="Linear";break;case Dm:e="Reinhard";break;case Im:e="Cineon";break;case Um:e="ACESFilmic";break;case Om:e="AgX";break;case Fm:e="Neutral";break;case Nm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const la=new F;function gx(){se.getLuminanceCoefficients(la);const n=la.x.toFixed(4),t=la.y.toFixed(4),e=la.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fs).join(`
`)}function _x(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function xx(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(t,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function fs(n){return n!==""}function cu(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const yx=/^[ \t]*#include +<([\w\d./]+)>/gm;function nc(n){return n.replace(yx,Sx)}const Mx=new Map;function Sx(n,t){let e=$t[t];if(e===void 0){const i=Mx.get(t);if(i!==void 0)e=$t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return nc(e)}const Ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uu(n){return n.replace(Ex,wx)}function wx(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function du(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function bx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===dd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===hm?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function Tx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Br:case zr:t="ENVMAP_TYPE_CUBE";break;case Qa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ax(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case zr:t="ENVMAP_MODE_REFRACTION";break}return t}function Rx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case wc:t="ENVMAP_BLENDING_MULTIPLY";break;case Cm:t="ENVMAP_BLENDING_MIX";break;case Pm:t="ENVMAP_BLENDING_ADD";break}return t}function Cx(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Px(n,t,e,i){const r=n.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=bx(e),c=Tx(e),h=Ax(e),u=Rx(e),d=Cx(e),f=vx(e),v=_x(s),_=r.createProgram();let m,p,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(fs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(fs).join(`
`),p.length>0&&(p+=`
`)):(m=[du(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fs).join(`
`),p=[du(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?$t.tonemapping_pars_fragment:"",e.toneMapping!==Mi?mx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,px("linearToOutputTexel",e.outputColorSpace),gx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fs).join(`
`)),a=nc(a),a=cu(a,e),a=hu(a,e),o=nc(o),o=cu(o,e),o=hu(o,e),a=uu(a),o=uu(o),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=A+m+a,M=A+p+o,D=au(r,r.VERTEX_SHADER,b),R=au(r,r.FRAGMENT_SHADER,M);r.attachShader(_,D),r.attachShader(_,R),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function E(y){if(n.debug.checkShaderErrors){const w=r.getProgramInfoLog(_).trim(),I=r.getShaderInfoLog(D).trim(),U=r.getShaderInfoLog(R).trim();let N=!0,H=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,D,R);else{const $=lu(r,D,"vertex"),V=lu(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+w+`
`+$+`
`+V)}else w!==""?console.warn("THREE.WebGLProgram: Program Info Log:",w):(I===""||U==="")&&(H=!1);H&&(y.diagnostics={runnable:N,programLog:w,vertexShader:{log:I,prefix:m},fragmentShader:{log:U,prefix:p}})}r.deleteShader(D),r.deleteShader(R),C=new Ca(r,_),x=xx(r,_)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let x;this.getAttributes=function(){return x===void 0&&E(this),x};let g=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=r.getProgramParameter(_,hx)),g},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ux++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=R,this}let Lx=0;class Dx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Ix(t),e.set(t,i)),i}}class Ix{constructor(t){this.id=Lx++,this.code=t,this.usedTimes=0}}function Ux(n,t,e,i,r,s,a){const o=new Cd,l=new Dx,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures;let f=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,g,y,w,I){const U=w.fog,N=I.geometry,H=x.isMeshStandardMaterial?w.environment:null,$=(x.isMeshStandardMaterial?e:t).get(x.envMap||H),V=$&&$.mapping===Qa?$.image.height:null,ot=v[x.type];x.precision!==null&&(f=r.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));const ht=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,xt=ht!==void 0?ht.length:0;let Ft=0;N.morphAttributes.position!==void 0&&(Ft=1),N.morphAttributes.normal!==void 0&&(Ft=2),N.morphAttributes.color!==void 0&&(Ft=3);let Xt,et,ft,At;if(ot){const ue=An[ot];Xt=ue.vertexShader,et=ue.fragmentShader}else Xt=x.vertexShader,et=x.fragmentShader,l.update(x),ft=l.getVertexShaderID(x),At=l.getFragmentShaderID(x);const gt=n.getRenderTarget(),W=n.state.buffers.depth.getReversed(),Y=I.isInstancedMesh===!0,G=I.isBatchedMesh===!0,J=!!x.map,O=!!x.matcap,q=!!$,P=!!x.aoMap,at=!!x.lightMap,rt=!!x.bumpMap,pt=!!x.normalMap,tt=!!x.displacementMap,Lt=!!x.emissiveMap,_t=!!x.metalnessMap,L=!!x.roughnessMap,S=x.anisotropy>0,X=x.clearcoat>0,nt=x.dispersion>0,lt=x.iridescence>0,st=x.sheen>0,Dt=x.transmission>0,St=S&&!!x.anisotropyMap,Rt=X&&!!x.clearcoatMap,jt=X&&!!x.clearcoatNormalMap,ut=X&&!!x.clearcoatRoughnessMap,Ct=lt&&!!x.iridescenceMap,kt=lt&&!!x.iridescenceThicknessMap,Bt=st&&!!x.sheenColorMap,Pt=st&&!!x.sheenRoughnessMap,ne=!!x.specularMap,qt=!!x.specularColorMap,ge=!!x.specularIntensityMap,k=Dt&&!!x.transmissionMap,Et=Dt&&!!x.thicknessMap,Q=!!x.gradientMap,ct=!!x.alphaMap,Tt=x.alphaTest>0,wt=!!x.alphaHash,Ht=!!x.extensions;let Ee=Mi;x.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(Ee=n.toneMapping);const De={shaderID:ot,shaderType:x.type,shaderName:x.name,vertexShader:Xt,fragmentShader:et,defines:x.defines,customVertexShaderID:ft,customFragmentShaderID:At,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:G,batchingColor:G&&I._colorsTexture!==null,instancing:Y,instancingColor:Y&&I.instanceColor!==null,instancingMorph:Y&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:gt===null?n.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Wr,alphaToCoverage:!!x.alphaToCoverage,map:J,matcap:O,envMap:q,envMapMode:q&&$.mapping,envMapCubeUVHeight:V,aoMap:P,lightMap:at,bumpMap:rt,normalMap:pt,displacementMap:d&&tt,emissiveMap:Lt,normalMapObjectSpace:pt&&x.normalMapType===Gm,normalMapTangentSpace:pt&&x.normalMapType===wd,metalnessMap:_t,roughnessMap:L,anisotropy:S,anisotropyMap:St,clearcoat:X,clearcoatMap:Rt,clearcoatNormalMap:jt,clearcoatRoughnessMap:ut,dispersion:nt,iridescence:lt,iridescenceMap:Ct,iridescenceThicknessMap:kt,sheen:st,sheenColorMap:Bt,sheenRoughnessMap:Pt,specularMap:ne,specularColorMap:qt,specularIntensityMap:ge,transmission:Dt,transmissionMap:k,thicknessMap:Et,gradientMap:Q,opaque:x.transparent===!1&&x.blending===Rr&&x.alphaToCoverage===!1,alphaMap:ct,alphaTest:Tt,alphaHash:wt,combine:x.combine,mapUv:J&&_(x.map.channel),aoMapUv:P&&_(x.aoMap.channel),lightMapUv:at&&_(x.lightMap.channel),bumpMapUv:rt&&_(x.bumpMap.channel),normalMapUv:pt&&_(x.normalMap.channel),displacementMapUv:tt&&_(x.displacementMap.channel),emissiveMapUv:Lt&&_(x.emissiveMap.channel),metalnessMapUv:_t&&_(x.metalnessMap.channel),roughnessMapUv:L&&_(x.roughnessMap.channel),anisotropyMapUv:St&&_(x.anisotropyMap.channel),clearcoatMapUv:Rt&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:jt&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&_(x.sheenRoughnessMap.channel),specularMapUv:ne&&_(x.specularMap.channel),specularColorMapUv:qt&&_(x.specularColorMap.channel),specularIntensityMapUv:ge&&_(x.specularIntensityMap.channel),transmissionMapUv:k&&_(x.transmissionMap.channel),thicknessMapUv:Et&&_(x.thicknessMap.channel),alphaMapUv:ct&&_(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(pt||S),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(J||ct),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:W,skinning:I.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Ft,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&y.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ee,decodeVideoTexture:J&&x.map.isVideoTexture===!0&&se.getTransfer(x.map.colorSpace)===pe,decodeVideoTextureEmissive:Lt&&x.emissiveMap.isVideoTexture===!0&&se.getTransfer(x.emissiveMap.colorSpace)===pe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===$n,flipSided:x.side===qe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ht&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&x.extensions.multiDraw===!0||G)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return De.vertexUv1s=c.has(1),De.vertexUv2s=c.has(2),De.vertexUv3s=c.has(3),c.clear(),De}function p(x){const g=[];if(x.shaderID?g.push(x.shaderID):(g.push(x.customVertexShaderID),g.push(x.customFragmentShaderID)),x.defines!==void 0)for(const y in x.defines)g.push(y),g.push(x.defines[y]);return x.isRawShaderMaterial===!1&&(A(g,x),b(g,x),g.push(n.outputColorSpace)),g.push(x.customProgramCacheKey),g.join()}function A(x,g){x.push(g.precision),x.push(g.outputColorSpace),x.push(g.envMapMode),x.push(g.envMapCubeUVHeight),x.push(g.mapUv),x.push(g.alphaMapUv),x.push(g.lightMapUv),x.push(g.aoMapUv),x.push(g.bumpMapUv),x.push(g.normalMapUv),x.push(g.displacementMapUv),x.push(g.emissiveMapUv),x.push(g.metalnessMapUv),x.push(g.roughnessMapUv),x.push(g.anisotropyMapUv),x.push(g.clearcoatMapUv),x.push(g.clearcoatNormalMapUv),x.push(g.clearcoatRoughnessMapUv),x.push(g.iridescenceMapUv),x.push(g.iridescenceThicknessMapUv),x.push(g.sheenColorMapUv),x.push(g.sheenRoughnessMapUv),x.push(g.specularMapUv),x.push(g.specularColorMapUv),x.push(g.specularIntensityMapUv),x.push(g.transmissionMapUv),x.push(g.thicknessMapUv),x.push(g.combine),x.push(g.fogExp2),x.push(g.sizeAttenuation),x.push(g.morphTargetsCount),x.push(g.morphAttributeCount),x.push(g.numDirLights),x.push(g.numPointLights),x.push(g.numSpotLights),x.push(g.numSpotLightMaps),x.push(g.numHemiLights),x.push(g.numRectAreaLights),x.push(g.numDirLightShadows),x.push(g.numPointLightShadows),x.push(g.numSpotLightShadows),x.push(g.numSpotLightShadowsWithMaps),x.push(g.numLightProbes),x.push(g.shadowMapType),x.push(g.toneMapping),x.push(g.numClippingPlanes),x.push(g.numClipIntersection),x.push(g.depthPacking)}function b(x,g){o.disableAll(),g.supportsVertexTextures&&o.enable(0),g.instancing&&o.enable(1),g.instancingColor&&o.enable(2),g.instancingMorph&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),g.dispersion&&o.enable(20),g.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reverseDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),x.push(o.mask)}function M(x){const g=v[x.type];let y;if(g){const w=An[g];y=vg.clone(w.uniforms)}else y=x.uniforms;return y}function D(x,g){let y;for(let w=0,I=h.length;w<I;w++){const U=h[w];if(U.cacheKey===g){y=U,++y.usedTimes;break}}return y===void 0&&(y=new Px(n,g,x,s),h.push(y)),y}function R(x){if(--x.usedTimes===0){const g=h.indexOf(x);h[g]=h[h.length-1],h.pop(),x.destroy()}}function E(x){l.remove(x)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:D,releaseProgram:R,releaseShaderCache:E,programs:h,dispose:C}}function Nx(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function Ox(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function fu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function pu(){const n=[];let t=0;const e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function a(u,d,f,v,_,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:v,renderOrder:u.renderOrder,z:_,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=v,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function o(u,d,f,v,_,m){const p=a(u,d,f,v,_,m);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):e.push(p)}function l(u,d,f,v,_,m){const p=a(u,d,f,v,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Ox),i.length>1&&i.sort(d||fu),r.length>1&&r.sort(d||fu)}function h(){for(let u=t,d=n.length;u<d;u++){const f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:h,sort:c}}function Fx(){let n=new WeakMap;function t(i,r){const s=n.get(i);let a;return s===void 0?(a=new pu,n.set(i,[a])):r>=s.length?(a=new pu,s.push(a)):a=s[r],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function kx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Zt};break;case"SpotLight":e={position:new F,direction:new F,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function Bx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let zx=0;function Gx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Hx(n){const t=new kx,e=Bx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);const r=new F,s=new de,a=new de;function o(c){let h=0,u=0,d=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let f=0,v=0,_=0,m=0,p=0,A=0,b=0,M=0,D=0,R=0,E=0;c.sort(Gx);for(let x=0,g=c.length;x<g;x++){const y=c[x],w=y.color,I=y.intensity,U=y.distance,N=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)h+=w.r*I,u+=w.g*I,d+=w.b*I;else if(y.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(y.sh.coefficients[H],I);E++}else if(y.isDirectionalLight){const H=t.get(y);if(H.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){const $=y.shadow,V=e.get(y);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,i.directionalShadow[f]=V,i.directionalShadowMap[f]=N,i.directionalShadowMatrix[f]=y.shadow.matrix,A++}i.directional[f]=H,f++}else if(y.isSpotLight){const H=t.get(y);H.position.setFromMatrixPosition(y.matrixWorld),H.color.copy(w).multiplyScalar(I),H.distance=U,H.coneCos=Math.cos(y.angle),H.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),H.decay=y.decay,i.spot[_]=H;const $=y.shadow;if(y.map&&(i.spotLightMap[D]=y.map,D++,$.updateMatrices(y),y.castShadow&&R++),i.spotLightMatrix[_]=$.matrix,y.castShadow){const V=e.get(y);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,i.spotShadow[_]=V,i.spotShadowMap[_]=N,M++}_++}else if(y.isRectAreaLight){const H=t.get(y);H.color.copy(w).multiplyScalar(I),H.halfWidth.set(y.width*.5,0,0),H.halfHeight.set(0,y.height*.5,0),i.rectArea[m]=H,m++}else if(y.isPointLight){const H=t.get(y);if(H.color.copy(y.color).multiplyScalar(y.intensity),H.distance=y.distance,H.decay=y.decay,y.castShadow){const $=y.shadow,V=e.get(y);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,V.shadowCameraNear=$.camera.near,V.shadowCameraFar=$.camera.far,i.pointShadow[v]=V,i.pointShadowMap[v]=N,i.pointShadowMatrix[v]=y.shadow.matrix,b++}i.point[v]=H,v++}else if(y.isHemisphereLight){const H=t.get(y);H.skyColor.copy(y.color).multiplyScalar(I),H.groundColor.copy(y.groundColor).multiplyScalar(I),i.hemi[p]=H,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const C=i.hash;(C.directionalLength!==f||C.pointLength!==v||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==A||C.numPointShadows!==b||C.numSpotShadows!==M||C.numSpotMaps!==D||C.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=m,i.point.length=v,i.hemi.length=p,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=M+D-R,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=E,C.directionalLength=f,C.pointLength=v,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=A,C.numPointShadows=b,C.numSpotShadows=M,C.numSpotMaps=D,C.numLightProbes=E,i.version=zx++)}function l(c,h){let u=0,d=0,f=0,v=0,_=0;const m=h.matrixWorldInverse;for(let p=0,A=c.length;p<A;p++){const b=c[p];if(b.isDirectionalLight){const M=i.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),u++}else if(b.isSpotLight){const M=i.spot[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),f++}else if(b.isRectAreaLight){const M=i.rectArea[v];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),a.identity(),s.copy(b.matrixWorld),s.premultiply(m),a.extractRotation(s),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){const M=i.point[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){const M=i.hemi[_];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:i}}function mu(n){const t=new Hx(n),e=[],i=[];function r(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Vx(n){let t=new WeakMap;function e(r,s=0){const a=t.get(r);let o;return a===void 0?(o=new mu(n),t.set(r,[o])):s>=a.length?(o=new mu(n),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class Wx extends qr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Bm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Xx extends qr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$x=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Yx(n,t,e){let i=new Dc;const r=new vt,s=new vt,a=new we,o=new Wx({depthPacking:zm}),l=new Xx,c={},h=e.maxTextureSize,u={[wi]:qe,[qe]:wi,[$n]:$n},d=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:qx,fragmentShader:$x}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const v=new Ze;v.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Kt(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dd;let p=this.type;this.render=function(R,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const x=n.getRenderTarget(),g=n.getActiveCubeFace(),y=n.getActiveMipmapLevel(),w=n.state;w.setBlending(yi),w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);const I=p!==Xn&&this.type===Xn,U=p===Xn&&this.type!==Xn;for(let N=0,H=R.length;N<H;N++){const $=R[N],V=$.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);const ot=V.getFrameExtents();if(r.multiply(ot),s.copy(V.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ot.x),r.x=s.x*ot.x,V.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ot.y),r.y=s.y*ot.y,V.mapSize.y=s.y)),V.map===null||I===!0||U===!0){const xt=this.type!==Xn?{minFilter:Sn,magFilter:Sn}:{};V.map!==null&&V.map.dispose(),V.map=new Zi(r.x,r.y,xt),V.map.texture.name=$.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();const ht=V.getViewportCount();for(let xt=0;xt<ht;xt++){const Ft=V.getViewport(xt);a.set(s.x*Ft.x,s.y*Ft.y,s.x*Ft.z,s.y*Ft.w),w.viewport(a),V.updateMatrices($,xt),i=V.getFrustum(),M(E,C,V.camera,$,this.type)}V.isPointLightShadow!==!0&&this.type===Xn&&A(V,C),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(x,g,y)};function A(R,E){const C=t.update(_);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Zi(r.x,r.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(E,null,C,d,_,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(E,null,C,f,_,null)}function b(R,E,C,x){let g=null;const y=C.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(y!==void 0)g=y;else if(g=C.isPointLight===!0?l:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const w=g.uuid,I=E.uuid;let U=c[w];U===void 0&&(U={},c[w]=U);let N=U[I];N===void 0&&(N=g.clone(),U[I]=N,E.addEventListener("dispose",D)),g=N}if(g.visible=E.visible,g.wireframe=E.wireframe,x===Xn?g.side=E.shadowSide!==null?E.shadowSide:E.side:g.side=E.shadowSide!==null?E.shadowSide:u[E.side],g.alphaMap=E.alphaMap,g.alphaTest=E.alphaTest,g.map=E.map,g.clipShadows=E.clipShadows,g.clippingPlanes=E.clippingPlanes,g.clipIntersection=E.clipIntersection,g.displacementMap=E.displacementMap,g.displacementScale=E.displacementScale,g.displacementBias=E.displacementBias,g.wireframeLinewidth=E.wireframeLinewidth,g.linewidth=E.linewidth,C.isPointLight===!0&&g.isMeshDistanceMaterial===!0){const w=n.properties.get(g);w.light=C}return g}function M(R,E,C,x,g){if(R.visible===!1)return;if(R.layers.test(E.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&g===Xn)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,R.matrixWorld);const I=t.update(R),U=R.material;if(Array.isArray(U)){const N=I.groups;for(let H=0,$=N.length;H<$;H++){const V=N[H],ot=U[V.materialIndex];if(ot&&ot.visible){const ht=b(R,ot,x,g);R.onBeforeShadow(n,R,E,C,I,ht,V),n.renderBufferDirect(C,null,I,ht,R,V),R.onAfterShadow(n,R,E,C,I,ht,V)}}}else if(U.visible){const N=b(R,U,x,g);R.onBeforeShadow(n,R,E,C,I,N,null),n.renderBufferDirect(C,null,I,N,R,null),R.onAfterShadow(n,R,E,C,I,N,null)}}const w=R.children;for(let I=0,U=w.length;I<U;I++)M(w[I],E,C,x,g)}function D(R){R.target.removeEventListener("dispose",D);for(const C in c){const x=c[C],g=R.target.uuid;g in x&&(x[g].dispose(),delete x[g])}}}const Kx={[vl]:_l,[xl]:Sl,[yl]:El,[kr]:Ml,[_l]:vl,[Sl]:xl,[El]:yl,[Ml]:kr};function jx(n,t){function e(){let k=!1;const Et=new we;let Q=null;const ct=new we(0,0,0,0);return{setMask:function(Tt){Q!==Tt&&!k&&(n.colorMask(Tt,Tt,Tt,Tt),Q=Tt)},setLocked:function(Tt){k=Tt},setClear:function(Tt,wt,Ht,Ee,De){De===!0&&(Tt*=Ee,wt*=Ee,Ht*=Ee),Et.set(Tt,wt,Ht,Ee),ct.equals(Et)===!1&&(n.clearColor(Tt,wt,Ht,Ee),ct.copy(Et))},reset:function(){k=!1,Q=null,ct.set(-1,0,0,0)}}}function i(){let k=!1,Et=!1,Q=null,ct=null,Tt=null;return{setReversed:function(wt){if(Et!==wt){const Ht=t.get("EXT_clip_control");Et?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);const Ee=Tt;Tt=null,this.setClear(Ee)}Et=wt},getReversed:function(){return Et},setTest:function(wt){wt?gt(n.DEPTH_TEST):W(n.DEPTH_TEST)},setMask:function(wt){Q!==wt&&!k&&(n.depthMask(wt),Q=wt)},setFunc:function(wt){if(Et&&(wt=Kx[wt]),ct!==wt){switch(wt){case vl:n.depthFunc(n.NEVER);break;case _l:n.depthFunc(n.ALWAYS);break;case xl:n.depthFunc(n.LESS);break;case kr:n.depthFunc(n.LEQUAL);break;case yl:n.depthFunc(n.EQUAL);break;case Ml:n.depthFunc(n.GEQUAL);break;case Sl:n.depthFunc(n.GREATER);break;case El:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ct=wt}},setLocked:function(wt){k=wt},setClear:function(wt){Tt!==wt&&(Et&&(wt=1-wt),n.clearDepth(wt),Tt=wt)},reset:function(){k=!1,Q=null,ct=null,Tt=null,Et=!1}}}function r(){let k=!1,Et=null,Q=null,ct=null,Tt=null,wt=null,Ht=null,Ee=null,De=null;return{setTest:function(ue){k||(ue?gt(n.STENCIL_TEST):W(n.STENCIL_TEST))},setMask:function(ue){Et!==ue&&!k&&(n.stencilMask(ue),Et=ue)},setFunc:function(ue,dn,Nn){(Q!==ue||ct!==dn||Tt!==Nn)&&(n.stencilFunc(ue,dn,Nn),Q=ue,ct=dn,Tt=Nn)},setOp:function(ue,dn,Nn){(wt!==ue||Ht!==dn||Ee!==Nn)&&(n.stencilOp(ue,dn,Nn),wt=ue,Ht=dn,Ee=Nn)},setLocked:function(ue){k=ue},setClear:function(ue){De!==ue&&(n.clearStencil(ue),De=ue)},reset:function(){k=!1,Et=null,Q=null,ct=null,Tt=null,wt=null,Ht=null,Ee=null,De=null}}}const s=new e,a=new i,o=new r,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],v=null,_=!1,m=null,p=null,A=null,b=null,M=null,D=null,R=null,E=new Zt(0,0,0),C=0,x=!1,g=null,y=null,w=null,I=null,U=null;const N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,$=0;const V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=$>=2);let ot=null,ht={};const xt=n.getParameter(n.SCISSOR_BOX),Ft=n.getParameter(n.VIEWPORT),Xt=new we().fromArray(xt),et=new we().fromArray(Ft);function ft(k,Et,Q,ct){const Tt=new Uint8Array(4),wt=n.createTexture();n.bindTexture(k,wt),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ht=0;Ht<Q;Ht++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(Et,0,n.RGBA,1,1,ct,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(Et+Ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return wt}const At={};At[n.TEXTURE_2D]=ft(n.TEXTURE_2D,n.TEXTURE_2D,1),At[n.TEXTURE_CUBE_MAP]=ft(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[n.TEXTURE_2D_ARRAY]=ft(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),At[n.TEXTURE_3D]=ft(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(n.DEPTH_TEST),a.setFunc(kr),rt(!1),pt(yh),gt(n.CULL_FACE),P(yi);function gt(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function W(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function Y(k,Et){return u[k]!==Et?(n.bindFramebuffer(k,Et),u[k]=Et,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Et),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Et),!0):!1}function G(k,Et){let Q=f,ct=!1;if(k){Q=d.get(Et),Q===void 0&&(Q=[],d.set(Et,Q));const Tt=k.textures;if(Q.length!==Tt.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let wt=0,Ht=Tt.length;wt<Ht;wt++)Q[wt]=n.COLOR_ATTACHMENT0+wt;Q.length=Tt.length,ct=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,ct=!0);ct&&n.drawBuffers(Q)}function J(k){return v!==k?(n.useProgram(k),v=k,!0):!1}const O={[Vi]:n.FUNC_ADD,[dm]:n.FUNC_SUBTRACT,[fm]:n.FUNC_REVERSE_SUBTRACT};O[pm]=n.MIN,O[mm]=n.MAX;const q={[gm]:n.ZERO,[vm]:n.ONE,[_m]:n.SRC_COLOR,[ml]:n.SRC_ALPHA,[wm]:n.SRC_ALPHA_SATURATE,[Sm]:n.DST_COLOR,[ym]:n.DST_ALPHA,[xm]:n.ONE_MINUS_SRC_COLOR,[gl]:n.ONE_MINUS_SRC_ALPHA,[Em]:n.ONE_MINUS_DST_COLOR,[Mm]:n.ONE_MINUS_DST_ALPHA,[bm]:n.CONSTANT_COLOR,[Tm]:n.ONE_MINUS_CONSTANT_COLOR,[Am]:n.CONSTANT_ALPHA,[Rm]:n.ONE_MINUS_CONSTANT_ALPHA};function P(k,Et,Q,ct,Tt,wt,Ht,Ee,De,ue){if(k===yi){_===!0&&(W(n.BLEND),_=!1);return}if(_===!1&&(gt(n.BLEND),_=!0),k!==um){if(k!==m||ue!==x){if((p!==Vi||M!==Vi)&&(n.blendEquation(n.FUNC_ADD),p=Vi,M=Vi),ue)switch(k){case Rr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mh:n.blendFunc(n.ONE,n.ONE);break;case Sh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Eh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Sh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Eh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}A=null,b=null,D=null,R=null,E.set(0,0,0),C=0,m=k,x=ue}return}Tt=Tt||Et,wt=wt||Q,Ht=Ht||ct,(Et!==p||Tt!==M)&&(n.blendEquationSeparate(O[Et],O[Tt]),p=Et,M=Tt),(Q!==A||ct!==b||wt!==D||Ht!==R)&&(n.blendFuncSeparate(q[Q],q[ct],q[wt],q[Ht]),A=Q,b=ct,D=wt,R=Ht),(Ee.equals(E)===!1||De!==C)&&(n.blendColor(Ee.r,Ee.g,Ee.b,De),E.copy(Ee),C=De),m=k,x=!1}function at(k,Et){k.side===$n?W(n.CULL_FACE):gt(n.CULL_FACE);let Q=k.side===qe;Et&&(Q=!Q),rt(Q),k.blending===Rr&&k.transparent===!1?P(yi):P(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),s.setMask(k.colorWrite);const ct=k.stencilWrite;o.setTest(ct),ct&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Lt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?gt(n.SAMPLE_ALPHA_TO_COVERAGE):W(n.SAMPLE_ALPHA_TO_COVERAGE)}function rt(k){g!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),g=k)}function pt(k){k!==lm?(gt(n.CULL_FACE),k!==y&&(k===yh?n.cullFace(n.BACK):k===cm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):W(n.CULL_FACE),y=k}function tt(k){k!==w&&(H&&n.lineWidth(k),w=k)}function Lt(k,Et,Q){k?(gt(n.POLYGON_OFFSET_FILL),(I!==Et||U!==Q)&&(n.polygonOffset(Et,Q),I=Et,U=Q)):W(n.POLYGON_OFFSET_FILL)}function _t(k){k?gt(n.SCISSOR_TEST):W(n.SCISSOR_TEST)}function L(k){k===void 0&&(k=n.TEXTURE0+N-1),ot!==k&&(n.activeTexture(k),ot=k)}function S(k,Et,Q){Q===void 0&&(ot===null?Q=n.TEXTURE0+N-1:Q=ot);let ct=ht[Q];ct===void 0&&(ct={type:void 0,texture:void 0},ht[Q]=ct),(ct.type!==k||ct.texture!==Et)&&(ot!==Q&&(n.activeTexture(Q),ot=Q),n.bindTexture(k,Et||At[k]),ct.type=k,ct.texture=Et)}function X(){const k=ht[ot];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function nt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function lt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function st(){try{n.texSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(){try{n.texSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function St(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Rt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function jt(){try{n.texStorage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ut(){try{n.texStorage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ct(){try{n.texImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function kt(){try{n.texImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Bt(k){Xt.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Xt.copy(k))}function Pt(k){et.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),et.copy(k))}function ne(k,Et){let Q=c.get(Et);Q===void 0&&(Q=new WeakMap,c.set(Et,Q));let ct=Q.get(k);ct===void 0&&(ct=n.getUniformBlockIndex(Et,k.name),Q.set(k,ct))}function qt(k,Et){const ct=c.get(Et).get(k);l.get(Et)!==ct&&(n.uniformBlockBinding(Et,ct,k.__bindingPointIndex),l.set(Et,ct))}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ot=null,ht={},u={},d=new WeakMap,f=[],v=null,_=!1,m=null,p=null,A=null,b=null,M=null,D=null,R=null,E=new Zt(0,0,0),C=0,x=!1,g=null,y=null,w=null,I=null,U=null,Xt.set(0,0,n.canvas.width,n.canvas.height),et.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:gt,disable:W,bindFramebuffer:Y,drawBuffers:G,useProgram:J,setBlending:P,setMaterial:at,setFlipSided:rt,setCullFace:pt,setLineWidth:tt,setPolygonOffset:Lt,setScissorTest:_t,activeTexture:L,bindTexture:S,unbindTexture:X,compressedTexImage2D:nt,compressedTexImage3D:lt,texImage2D:Ct,texImage3D:kt,updateUBOMapping:ne,uniformBlockBinding:qt,texStorage2D:jt,texStorage3D:ut,texSubImage2D:st,texSubImage3D:Dt,compressedTexSubImage2D:St,compressedTexSubImage3D:Rt,scissor:Bt,viewport:Pt,reset:ge}}function gu(n,t,e,i){const r=Jx(i);switch(e){case vd:return n*t;case xd:return n*t;case yd:return n*t*2;case Md:return n*t/r.components*r.byteLength;case Rc:return n*t/r.components*r.byteLength;case Sd:return n*t*2/r.components*r.byteLength;case Cc:return n*t*2/r.components*r.byteLength;case _d:return n*t*3/r.components*r.byteLength;case yn:return n*t*4/r.components*r.byteLength;case Pc:return n*t*4/r.components*r.byteLength;case wa:case ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ta:case Aa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Cl:case Ll:return Math.max(n,16)*Math.max(t,8)/4;case Rl:case Pl:return Math.max(n,8)*Math.max(t,8)/2;case Dl:case Il:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case kl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case zl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ql:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case $l:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ra:case Kl:case jl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ed:case Jl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Zl:case Ql:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jx(n){switch(n){case ii:case pd:return{byteLength:1,components:1};case ws:case md:case Us:return{byteLength:2,components:1};case Tc:case Ac:return{byteLength:2,components:4};case Ji:case bc:case Kn:return{byteLength:4,components:1};case gd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Zx(n,t,e,i,r,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,S){return f?new OffscreenCanvas(L,S):Ba("canvas")}function _(L,S,X){let nt=1;const lt=_t(L);if((lt.width>X||lt.height>X)&&(nt=X/Math.max(lt.width,lt.height)),nt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const st=Math.floor(nt*lt.width),Dt=Math.floor(nt*lt.height);u===void 0&&(u=v(st,Dt));const St=S?v(st,Dt):u;return St.width=st,St.height=Dt,St.getContext("2d").drawImage(L,0,0,st,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+st+"x"+Dt+")."),St}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){n.generateMipmap(L)}function A(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(L,S,X,nt,lt=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let st=S;if(S===n.RED&&(X===n.FLOAT&&(st=n.R32F),X===n.HALF_FLOAT&&(st=n.R16F),X===n.UNSIGNED_BYTE&&(st=n.R8)),S===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(st=n.R8UI),X===n.UNSIGNED_SHORT&&(st=n.R16UI),X===n.UNSIGNED_INT&&(st=n.R32UI),X===n.BYTE&&(st=n.R8I),X===n.SHORT&&(st=n.R16I),X===n.INT&&(st=n.R32I)),S===n.RG&&(X===n.FLOAT&&(st=n.RG32F),X===n.HALF_FLOAT&&(st=n.RG16F),X===n.UNSIGNED_BYTE&&(st=n.RG8)),S===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(st=n.RG8UI),X===n.UNSIGNED_SHORT&&(st=n.RG16UI),X===n.UNSIGNED_INT&&(st=n.RG32UI),X===n.BYTE&&(st=n.RG8I),X===n.SHORT&&(st=n.RG16I),X===n.INT&&(st=n.RG32I)),S===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(st=n.RGB8UI),X===n.UNSIGNED_SHORT&&(st=n.RGB16UI),X===n.UNSIGNED_INT&&(st=n.RGB32UI),X===n.BYTE&&(st=n.RGB8I),X===n.SHORT&&(st=n.RGB16I),X===n.INT&&(st=n.RGB32I)),S===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(st=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(st=n.RGBA16UI),X===n.UNSIGNED_INT&&(st=n.RGBA32UI),X===n.BYTE&&(st=n.RGBA8I),X===n.SHORT&&(st=n.RGBA16I),X===n.INT&&(st=n.RGBA32I)),S===n.RGB&&X===n.UNSIGNED_INT_5_9_9_9_REV&&(st=n.RGB9_E5),S===n.RGBA){const Dt=lt?to:se.getTransfer(nt);X===n.FLOAT&&(st=n.RGBA32F),X===n.HALF_FLOAT&&(st=n.RGBA16F),X===n.UNSIGNED_BYTE&&(st=Dt===pe?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(st=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(st=n.RGB5_A1)}return(st===n.R16F||st===n.R32F||st===n.RG16F||st===n.RG32F||st===n.RGBA16F||st===n.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function M(L,S){let X;return L?S===null||S===Ji||S===Gr?X=n.DEPTH24_STENCIL8:S===Kn?X=n.DEPTH32F_STENCIL8:S===ws&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ji||S===Gr?X=n.DEPTH_COMPONENT24:S===Kn?X=n.DEPTH_COMPONENT32F:S===ws&&(X=n.DEPTH_COMPONENT16),X}function D(L,S){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Sn&&L.minFilter!==Pn?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function R(L){const S=L.target;S.removeEventListener("dispose",R),C(S),S.isVideoTexture&&h.delete(S)}function E(L){const S=L.target;S.removeEventListener("dispose",E),g(S)}function C(L){const S=i.get(L);if(S.__webglInit===void 0)return;const X=L.source,nt=d.get(X);if(nt){const lt=nt[S.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&x(L),Object.keys(nt).length===0&&d.delete(X)}i.remove(L)}function x(L){const S=i.get(L);n.deleteTexture(S.__webglTexture);const X=L.source,nt=d.get(X);delete nt[S.__cacheKey],a.memory.textures--}function g(L){const S=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(S.__webglFramebuffer[nt]))for(let lt=0;lt<S.__webglFramebuffer[nt].length;lt++)n.deleteFramebuffer(S.__webglFramebuffer[nt][lt]);else n.deleteFramebuffer(S.__webglFramebuffer[nt]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[nt])}else{if(Array.isArray(S.__webglFramebuffer))for(let nt=0;nt<S.__webglFramebuffer.length;nt++)n.deleteFramebuffer(S.__webglFramebuffer[nt]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let nt=0;nt<S.__webglColorRenderbuffer.length;nt++)S.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[nt]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const X=L.textures;for(let nt=0,lt=X.length;nt<lt;nt++){const st=i.get(X[nt]);st.__webglTexture&&(n.deleteTexture(st.__webglTexture),a.memory.textures--),i.remove(X[nt])}i.remove(L)}let y=0;function w(){y=0}function I(){const L=y;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),y+=1,L}function U(L){const S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function N(L,S){const X=i.get(L);if(L.isVideoTexture&&tt(L),L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){const nt=L.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(X,L,S);return}}e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+S)}function H(L,S){const X=i.get(L);if(L.version>0&&X.__version!==L.version){et(X,L,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+S)}function $(L,S){const X=i.get(L);if(L.version>0&&X.__version!==L.version){et(X,L,S);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+S)}function V(L,S){const X=i.get(L);if(L.version>0&&X.__version!==L.version){ft(X,L,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+S)}const ot={[Tl]:n.REPEAT,[Xi]:n.CLAMP_TO_EDGE,[Al]:n.MIRRORED_REPEAT},ht={[Sn]:n.NEAREST,[km]:n.NEAREST_MIPMAP_NEAREST,[Hs]:n.NEAREST_MIPMAP_LINEAR,[Pn]:n.LINEAR,[uo]:n.LINEAR_MIPMAP_NEAREST,[qi]:n.LINEAR_MIPMAP_LINEAR},xt={[Hm]:n.NEVER,[Ym]:n.ALWAYS,[Vm]:n.LESS,[bd]:n.LEQUAL,[Wm]:n.EQUAL,[$m]:n.GEQUAL,[Xm]:n.GREATER,[qm]:n.NOTEQUAL};function Ft(L,S){if(S.type===Kn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Pn||S.magFilter===uo||S.magFilter===Hs||S.magFilter===qi||S.minFilter===Pn||S.minFilter===uo||S.minFilter===Hs||S.minFilter===qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,ot[S.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,ot[S.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,ot[S.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,ht[S.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,ht[S.minFilter]),S.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,xt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Sn||S.minFilter!==Hs&&S.minFilter!==qi||S.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Xt(L,S){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",R));const nt=S.source;let lt=d.get(nt);lt===void 0&&(lt={},d.set(nt,lt));const st=U(S);if(st!==L.__cacheKey){lt[st]===void 0&&(lt[st]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),lt[st].usedTimes++;const Dt=lt[L.__cacheKey];Dt!==void 0&&(lt[L.__cacheKey].usedTimes--,Dt.usedTimes===0&&x(S)),L.__cacheKey=st,L.__webglTexture=lt[st].texture}return X}function et(L,S,X){let nt=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(nt=n.TEXTURE_3D);const lt=Xt(L,S),st=S.source;e.bindTexture(nt,L.__webglTexture,n.TEXTURE0+X);const Dt=i.get(st);if(st.version!==Dt.__version||lt===!0){e.activeTexture(n.TEXTURE0+X);const St=se.getPrimaries(se.workingColorSpace),Rt=S.colorSpace===gi?null:se.getPrimaries(S.colorSpace),jt=S.colorSpace===gi||St===Rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let ut=_(S.image,!1,r.maxTextureSize);ut=Lt(S,ut);const Ct=s.convert(S.format,S.colorSpace),kt=s.convert(S.type);let Bt=b(S.internalFormat,Ct,kt,S.colorSpace,S.isVideoTexture);Ft(nt,S);let Pt;const ne=S.mipmaps,qt=S.isVideoTexture!==!0,ge=Dt.__version===void 0||lt===!0,k=st.dataReady,Et=D(S,ut);if(S.isDepthTexture)Bt=M(S.format===Hr,S.type),ge&&(qt?e.texStorage2D(n.TEXTURE_2D,1,Bt,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,Bt,ut.width,ut.height,0,Ct,kt,null));else if(S.isDataTexture)if(ne.length>0){qt&&ge&&e.texStorage2D(n.TEXTURE_2D,Et,Bt,ne[0].width,ne[0].height);for(let Q=0,ct=ne.length;Q<ct;Q++)Pt=ne[Q],qt?k&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,Pt.width,Pt.height,Ct,kt,Pt.data):e.texImage2D(n.TEXTURE_2D,Q,Bt,Pt.width,Pt.height,0,Ct,kt,Pt.data);S.generateMipmaps=!1}else qt?(ge&&e.texStorage2D(n.TEXTURE_2D,Et,Bt,ut.width,ut.height),k&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ut.width,ut.height,Ct,kt,ut.data)):e.texImage2D(n.TEXTURE_2D,0,Bt,ut.width,ut.height,0,Ct,kt,ut.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){qt&&ge&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,Bt,ne[0].width,ne[0].height,ut.depth);for(let Q=0,ct=ne.length;Q<ct;Q++)if(Pt=ne[Q],S.format!==yn)if(Ct!==null)if(qt){if(k)if(S.layerUpdates.size>0){const Tt=gu(Pt.width,Pt.height,S.format,S.type);for(const wt of S.layerUpdates){const Ht=Pt.data.subarray(wt*Tt/Pt.data.BYTES_PER_ELEMENT,(wt+1)*Tt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,wt,Pt.width,Pt.height,1,Ct,Ht)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,Pt.width,Pt.height,ut.depth,Ct,Pt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,Bt,Pt.width,Pt.height,ut.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?k&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,Pt.width,Pt.height,ut.depth,Ct,kt,Pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Q,Bt,Pt.width,Pt.height,ut.depth,0,Ct,kt,Pt.data)}else{qt&&ge&&e.texStorage2D(n.TEXTURE_2D,Et,Bt,ne[0].width,ne[0].height);for(let Q=0,ct=ne.length;Q<ct;Q++)Pt=ne[Q],S.format!==yn?Ct!==null?qt?k&&e.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,Pt.width,Pt.height,Ct,Pt.data):e.compressedTexImage2D(n.TEXTURE_2D,Q,Bt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?k&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,Pt.width,Pt.height,Ct,kt,Pt.data):e.texImage2D(n.TEXTURE_2D,Q,Bt,Pt.width,Pt.height,0,Ct,kt,Pt.data)}else if(S.isDataArrayTexture)if(qt){if(ge&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,Bt,ut.width,ut.height,ut.depth),k)if(S.layerUpdates.size>0){const Q=gu(ut.width,ut.height,S.format,S.type);for(const ct of S.layerUpdates){const Tt=ut.data.subarray(ct*Q/ut.data.BYTES_PER_ELEMENT,(ct+1)*Q/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ct,ut.width,ut.height,1,Ct,kt,Tt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Ct,kt,ut.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Bt,ut.width,ut.height,ut.depth,0,Ct,kt,ut.data);else if(S.isData3DTexture)qt?(ge&&e.texStorage3D(n.TEXTURE_3D,Et,Bt,ut.width,ut.height,ut.depth),k&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Ct,kt,ut.data)):e.texImage3D(n.TEXTURE_3D,0,Bt,ut.width,ut.height,ut.depth,0,Ct,kt,ut.data);else if(S.isFramebufferTexture){if(ge)if(qt)e.texStorage2D(n.TEXTURE_2D,Et,Bt,ut.width,ut.height);else{let Q=ut.width,ct=ut.height;for(let Tt=0;Tt<Et;Tt++)e.texImage2D(n.TEXTURE_2D,Tt,Bt,Q,ct,0,Ct,kt,null),Q>>=1,ct>>=1}}else if(ne.length>0){if(qt&&ge){const Q=_t(ne[0]);e.texStorage2D(n.TEXTURE_2D,Et,Bt,Q.width,Q.height)}for(let Q=0,ct=ne.length;Q<ct;Q++)Pt=ne[Q],qt?k&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,Ct,kt,Pt):e.texImage2D(n.TEXTURE_2D,Q,Bt,Ct,kt,Pt);S.generateMipmaps=!1}else if(qt){if(ge){const Q=_t(ut);e.texStorage2D(n.TEXTURE_2D,Et,Bt,Q.width,Q.height)}k&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ct,kt,ut)}else e.texImage2D(n.TEXTURE_2D,0,Bt,Ct,kt,ut);m(S)&&p(nt),Dt.__version=st.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function ft(L,S,X){if(S.image.length!==6)return;const nt=Xt(L,S),lt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+X);const st=i.get(lt);if(lt.version!==st.__version||nt===!0){e.activeTexture(n.TEXTURE0+X);const Dt=se.getPrimaries(se.workingColorSpace),St=S.colorSpace===gi?null:se.getPrimaries(S.colorSpace),Rt=S.colorSpace===gi||Dt===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const jt=S.isCompressedTexture||S.image[0].isCompressedTexture,ut=S.image[0]&&S.image[0].isDataTexture,Ct=[];for(let ct=0;ct<6;ct++)!jt&&!ut?Ct[ct]=_(S.image[ct],!0,r.maxCubemapSize):Ct[ct]=ut?S.image[ct].image:S.image[ct],Ct[ct]=Lt(S,Ct[ct]);const kt=Ct[0],Bt=s.convert(S.format,S.colorSpace),Pt=s.convert(S.type),ne=b(S.internalFormat,Bt,Pt,S.colorSpace),qt=S.isVideoTexture!==!0,ge=st.__version===void 0||nt===!0,k=lt.dataReady;let Et=D(S,kt);Ft(n.TEXTURE_CUBE_MAP,S);let Q;if(jt){qt&&ge&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,ne,kt.width,kt.height);for(let ct=0;ct<6;ct++){Q=Ct[ct].mipmaps;for(let Tt=0;Tt<Q.length;Tt++){const wt=Q[Tt];S.format!==yn?Bt!==null?qt?k&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Tt,0,0,wt.width,wt.height,Bt,wt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Tt,ne,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Tt,0,0,wt.width,wt.height,Bt,Pt,wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Tt,ne,wt.width,wt.height,0,Bt,Pt,wt.data)}}}else{if(Q=S.mipmaps,qt&&ge){Q.length>0&&Et++;const ct=_t(Ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,ne,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(ut){qt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Ct[ct].width,Ct[ct].height,Bt,Pt,Ct[ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,ne,Ct[ct].width,Ct[ct].height,0,Bt,Pt,Ct[ct].data);for(let Tt=0;Tt<Q.length;Tt++){const Ht=Q[Tt].image[ct].image;qt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Tt+1,0,0,Ht.width,Ht.height,Bt,Pt,Ht.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Tt+1,ne,Ht.width,Ht.height,0,Bt,Pt,Ht.data)}}else{qt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Bt,Pt,Ct[ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,ne,Bt,Pt,Ct[ct]);for(let Tt=0;Tt<Q.length;Tt++){const wt=Q[Tt];qt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Tt+1,0,0,Bt,Pt,wt.image[ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Tt+1,ne,Bt,Pt,wt.image[ct])}}}m(S)&&p(n.TEXTURE_CUBE_MAP),st.__version=lt.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function At(L,S,X,nt,lt,st){const Dt=s.convert(X.format,X.colorSpace),St=s.convert(X.type),Rt=b(X.internalFormat,Dt,St,X.colorSpace),jt=i.get(S),ut=i.get(X);if(ut.__renderTarget=S,!jt.__hasExternalTextures){const Ct=Math.max(1,S.width>>st),kt=Math.max(1,S.height>>st);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,st,Rt,Ct,kt,S.depth,0,Dt,St,null):e.texImage2D(lt,st,Rt,Ct,kt,0,Dt,St,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),pt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,lt,ut.__webglTexture,0,rt(S)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,lt,ut.__webglTexture,st),e.bindFramebuffer(n.FRAMEBUFFER,null)}function gt(L,S,X){if(n.bindRenderbuffer(n.RENDERBUFFER,L),S.depthBuffer){const nt=S.depthTexture,lt=nt&&nt.isDepthTexture?nt.type:null,st=M(S.stencilBuffer,lt),Dt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=rt(S);pt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St,st,S.width,S.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,St,st,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,st,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,L)}else{const nt=S.textures;for(let lt=0;lt<nt.length;lt++){const st=nt[lt],Dt=s.convert(st.format,st.colorSpace),St=s.convert(st.type),Rt=b(st.internalFormat,Dt,St,st.colorSpace),jt=rt(S);X&&pt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,jt,Rt,S.width,S.height):pt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,jt,Rt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Rt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function W(L,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=i.get(S.depthTexture);nt.__renderTarget=S,(!nt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),N(S.depthTexture,0);const lt=nt.__webglTexture,st=rt(S);if(S.depthTexture.format===Cr)pt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0);else if(S.depthTexture.format===Hr)pt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function Y(L){const S=i.get(L),X=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){const nt=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),nt){const lt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,nt.removeEventListener("dispose",lt)};nt.addEventListener("dispose",lt),S.__depthDisposeCallback=lt}S.__boundDepthTexture=nt}if(L.depthTexture&&!S.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");W(S.__webglFramebuffer,L)}else if(X){S.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[nt]),S.__webglDepthbuffer[nt]===void 0)S.__webglDepthbuffer[nt]=n.createRenderbuffer(),gt(S.__webglDepthbuffer[nt],L,!1);else{const lt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=S.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,st)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),gt(S.__webglDepthbuffer,L,!1);else{const nt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function G(L,S,X){const nt=i.get(L);S!==void 0&&At(nt.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Y(L)}function J(L){const S=L.texture,X=i.get(L),nt=i.get(S);L.addEventListener("dispose",E);const lt=L.textures,st=L.isWebGLCubeRenderTarget===!0,Dt=lt.length>1;if(Dt||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=S.version,a.memory.textures++),st){X.__webglFramebuffer=[];for(let St=0;St<6;St++)if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer[St]=[];for(let Rt=0;Rt<S.mipmaps.length;Rt++)X.__webglFramebuffer[St][Rt]=n.createFramebuffer()}else X.__webglFramebuffer[St]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer=[];for(let St=0;St<S.mipmaps.length;St++)X.__webglFramebuffer[St]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let St=0,Rt=lt.length;St<Rt;St++){const jt=i.get(lt[St]);jt.__webglTexture===void 0&&(jt.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&pt(L)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let St=0;St<lt.length;St++){const Rt=lt[St];X.__webglColorRenderbuffer[St]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[St]);const jt=s.convert(Rt.format,Rt.colorSpace),ut=s.convert(Rt.type),Ct=b(Rt.internalFormat,jt,ut,Rt.colorSpace,L.isXRRenderTarget===!0),kt=rt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,kt,Ct,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,X.__webglColorRenderbuffer[St])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),gt(X.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(st){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),Ft(n.TEXTURE_CUBE_MAP,S);for(let St=0;St<6;St++)if(S.mipmaps&&S.mipmaps.length>0)for(let Rt=0;Rt<S.mipmaps.length;Rt++)At(X.__webglFramebuffer[St][Rt],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Rt);else At(X.__webglFramebuffer[St],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);m(S)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let St=0,Rt=lt.length;St<Rt;St++){const jt=lt[St],ut=i.get(jt);e.bindTexture(n.TEXTURE_2D,ut.__webglTexture),Ft(n.TEXTURE_2D,jt),At(X.__webglFramebuffer,L,jt,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,0),m(jt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let St=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(St=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(St,nt.__webglTexture),Ft(St,S),S.mipmaps&&S.mipmaps.length>0)for(let Rt=0;Rt<S.mipmaps.length;Rt++)At(X.__webglFramebuffer[Rt],L,S,n.COLOR_ATTACHMENT0,St,Rt);else At(X.__webglFramebuffer,L,S,n.COLOR_ATTACHMENT0,St,0);m(S)&&p(St),e.unbindTexture()}L.depthBuffer&&Y(L)}function O(L){const S=L.textures;for(let X=0,nt=S.length;X<nt;X++){const lt=S[X];if(m(lt)){const st=A(L),Dt=i.get(lt).__webglTexture;e.bindTexture(st,Dt),p(st),e.unbindTexture()}}}const q=[],P=[];function at(L){if(L.samples>0){if(pt(L)===!1){const S=L.textures,X=L.width,nt=L.height;let lt=n.COLOR_BUFFER_BIT;const st=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(L),St=S.length>1;if(St)for(let Rt=0;Rt<S.length;Rt++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Rt=0;Rt<S.length;Rt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),St){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Rt]);const jt=i.get(S[Rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,jt,0)}n.blitFramebuffer(0,0,X,nt,0,0,X,nt,lt,n.NEAREST),l===!0&&(q.length=0,P.length=0,q.push(n.COLOR_ATTACHMENT0+Rt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(q.push(st),P.push(st),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,P)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,q))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),St)for(let Rt=0;Rt<S.length;Rt++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Rt]);const jt=i.get(S[Rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,jt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const S=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function rt(L){return Math.min(r.maxSamples,L.samples)}function pt(L){const S=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function tt(L){const S=a.render.frame;h.get(L)!==S&&(h.set(L,S),L.update())}function Lt(L,S){const X=L.colorSpace,nt=L.format,lt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==Wr&&X!==gi&&(se.getTransfer(X)===pe?(nt!==yn||lt!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),S}function _t(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=w,this.setTexture2D=N,this.setTexture2DArray=H,this.setTexture3D=$,this.setTextureCube=V,this.rebindTextures=G,this.setupRenderTarget=J,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=Y,this.setupFrameBufferTexture=At,this.useMultisampledRTT=pt}function Qx(n,t){function e(i,r=gi){let s;const a=se.getTransfer(r);if(i===ii)return n.UNSIGNED_BYTE;if(i===Tc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ac)return n.UNSIGNED_SHORT_5_5_5_1;if(i===gd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===pd)return n.BYTE;if(i===md)return n.SHORT;if(i===ws)return n.UNSIGNED_SHORT;if(i===bc)return n.INT;if(i===Ji)return n.UNSIGNED_INT;if(i===Kn)return n.FLOAT;if(i===Us)return n.HALF_FLOAT;if(i===vd)return n.ALPHA;if(i===_d)return n.RGB;if(i===yn)return n.RGBA;if(i===xd)return n.LUMINANCE;if(i===yd)return n.LUMINANCE_ALPHA;if(i===Cr)return n.DEPTH_COMPONENT;if(i===Hr)return n.DEPTH_STENCIL;if(i===Md)return n.RED;if(i===Rc)return n.RED_INTEGER;if(i===Sd)return n.RG;if(i===Cc)return n.RG_INTEGER;if(i===Pc)return n.RGBA_INTEGER;if(i===wa||i===ba||i===Ta||i===Aa)if(a===pe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===wa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===wa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ba)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ta)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Aa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rl||i===Cl||i===Pl||i===Ll)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Rl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Cl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ll)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Dl||i===Il||i===Ul)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Dl||i===Il)return a===pe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ul)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Nl||i===Ol||i===Fl||i===kl||i===Bl||i===zl||i===Gl||i===Hl||i===Vl||i===Wl||i===Xl||i===ql||i===$l||i===Yl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Nl)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ol)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fl)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kl)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bl)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zl)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gl)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Hl)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vl)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wl)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xl)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ql)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$l)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yl)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ra||i===Kl||i===jl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Ra)return a===pe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ed||i===Jl||i===Zl||i===Ql)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ra)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Jl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ql)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class ty extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Mn extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ey={type:"move"};class Go{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,v=.005;c.inputState.pinching&&d>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ey)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Mn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const ny=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class ry{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const r=new $e,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new bi({vertexShader:ny,fragmentShader:iy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new tr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sy extends Xr{constructor(t,e){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,v=null;const _=new ry,m=e.getContextAttributes();let p=null,A=null;const b=[],M=[],D=new vt;let R=null;const E=new ln;E.viewport=new we;const C=new ln;C.viewport=new we;const x=[E,C],g=new ty;let y=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let ft=b[et];return ft===void 0&&(ft=new Go,b[et]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(et){let ft=b[et];return ft===void 0&&(ft=new Go,b[et]=ft),ft.getGripSpace()},this.getHand=function(et){let ft=b[et];return ft===void 0&&(ft=new Go,b[et]=ft),ft.getHandSpace()};function I(et){const ft=M.indexOf(et.inputSource);if(ft===-1)return;const At=b[ft];At!==void 0&&(At.update(et.inputSource,et.frame,c||a),At.dispatchEvent({type:et.type,data:et.inputSource}))}function U(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",N);for(let et=0;et<b.length;et++){const ft=M[et];ft!==null&&(M[et]=null,b[et].disconnect(ft))}y=null,w=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,r=null,A=null,Xt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){s=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(et){if(r=et,r!==null){if(p=t.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",U),r.addEventListener("inputsourceschange",N),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(D),r.renderState.layers===void 0){const ft={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,ft),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),A=new Zi(f.framebufferWidth,f.framebufferHeight,{format:yn,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ft=null,At=null,gt=null;m.depth&&(gt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=m.stencil?Hr:Cr,At=m.stencil?Gr:Ji);const W={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:s};u=new XRWebGLBinding(r,e),d=u.createProjectionLayer(W),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),A=new Zi(d.textureWidth,d.textureHeight,{format:yn,type:ii,depthTexture:new kd(d.textureWidth,d.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Xt.setContext(r),Xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function N(et){for(let ft=0;ft<et.removed.length;ft++){const At=et.removed[ft],gt=M.indexOf(At);gt>=0&&(M[gt]=null,b[gt].disconnect(At))}for(let ft=0;ft<et.added.length;ft++){const At=et.added[ft];let gt=M.indexOf(At);if(gt===-1){for(let Y=0;Y<b.length;Y++)if(Y>=M.length){M.push(At),gt=Y;break}else if(M[Y]===null){M[Y]=At,gt=Y;break}if(gt===-1)break}const W=b[gt];W&&W.connect(At)}}const H=new F,$=new F;function V(et,ft,At){H.setFromMatrixPosition(ft.matrixWorld),$.setFromMatrixPosition(At.matrixWorld);const gt=H.distanceTo($),W=ft.projectionMatrix.elements,Y=At.projectionMatrix.elements,G=W[14]/(W[10]-1),J=W[14]/(W[10]+1),O=(W[9]+1)/W[5],q=(W[9]-1)/W[5],P=(W[8]-1)/W[0],at=(Y[8]+1)/Y[0],rt=G*P,pt=G*at,tt=gt/(-P+at),Lt=tt*-P;if(ft.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Lt),et.translateZ(tt),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),W[10]===-1)et.projectionMatrix.copy(ft.projectionMatrix),et.projectionMatrixInverse.copy(ft.projectionMatrixInverse);else{const _t=G+tt,L=J+tt,S=rt-Lt,X=pt+(gt-Lt),nt=O*J/L*_t,lt=q*J/L*_t;et.projectionMatrix.makePerspective(S,X,nt,lt,_t,L),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function ot(et,ft){ft===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(ft.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(r===null)return;let ft=et.near,At=et.far;_.texture!==null&&(_.depthNear>0&&(ft=_.depthNear),_.depthFar>0&&(At=_.depthFar)),g.near=C.near=E.near=ft,g.far=C.far=E.far=At,(y!==g.near||w!==g.far)&&(r.updateRenderState({depthNear:g.near,depthFar:g.far}),y=g.near,w=g.far),E.layers.mask=et.layers.mask|2,C.layers.mask=et.layers.mask|4,g.layers.mask=E.layers.mask|C.layers.mask;const gt=et.parent,W=g.cameras;ot(g,gt);for(let Y=0;Y<W.length;Y++)ot(W[Y],gt);W.length===2?V(g,E,C):g.projectionMatrix.copy(E.projectionMatrix),ht(et,g,gt)};function ht(et,ft,At){At===null?et.matrix.copy(ft.matrixWorld):(et.matrix.copy(At.matrixWorld),et.matrix.invert(),et.matrix.multiply(ft.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(ft.projectionMatrix),et.projectionMatrixInverse.copy(ft.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=ec*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(et){l=et,d!==null&&(d.fixedFoveation=et),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=et)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(g)};let xt=null;function Ft(et,ft){if(h=ft.getViewerPose(c||a),v=ft,h!==null){const At=h.views;f!==null&&(t.setRenderTargetFramebuffer(A,f.framebuffer),t.setRenderTarget(A));let gt=!1;At.length!==g.cameras.length&&(g.cameras.length=0,gt=!0);for(let Y=0;Y<At.length;Y++){const G=At[Y];let J=null;if(f!==null)J=f.getViewport(G);else{const q=u.getViewSubImage(d,G);J=q.viewport,Y===0&&(t.setRenderTargetTextures(A,q.colorTexture,d.ignoreDepthValues?void 0:q.depthStencilTexture),t.setRenderTarget(A))}let O=x[Y];O===void 0&&(O=new ln,O.layers.enable(Y),O.viewport=new we,x[Y]=O),O.matrix.fromArray(G.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(G.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(J.x,J.y,J.width,J.height),Y===0&&(g.matrix.copy(O.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),gt===!0&&g.cameras.push(O)}const W=r.enabledFeatures;if(W&&W.includes("depth-sensing")){const Y=u.getDepthInformation(At[0]);Y&&Y.isValid&&Y.texture&&_.init(t,Y,r.renderState)}}for(let At=0;At<b.length;At++){const gt=M[At],W=b[At];gt!==null&&W!==void 0&&W.update(gt,ft,c||a)}xt&&xt(et,ft),ft.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ft}),v=null}const Xt=new Od;Xt.setAnimationLoop(Ft),this.setAnimationLoop=function(et){xt=et},this.dispose=function(){}}}const Oi=new In,ay=new de;function oy(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Id(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,A,b,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(s(m,p),v(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,A,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const A=t.get(p),b=A.envMap,M=A.envMapRotation;b&&(m.envMap.value=b,Oi.copy(M),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),m.envMapRotation.value.setFromMatrix4(ay.makeRotationFromEuler(Oi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,A,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*A,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,A){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const A=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function ly(n,t,e,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,b){const M=b.program;i.uniformBlockBinding(A,M)}function c(A,b){let M=r[A.id];M===void 0&&(v(A),M=h(A),r[A.id]=M,A.addEventListener("dispose",m));const D=b.program;i.updateUBOMapping(A,D);const R=t.render.frame;s[A.id]!==R&&(d(A),s[A.id]=R)}function h(A){const b=u();A.__bindingPointIndex=b;const M=n.createBuffer(),D=A.__size,R=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,D,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,M),M}function u(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){const b=r[A.id],M=A.uniforms,D=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let R=0,E=M.length;R<E;R++){const C=Array.isArray(M[R])?M[R]:[M[R]];for(let x=0,g=C.length;x<g;x++){const y=C[x];if(f(y,R,x,D)===!0){const w=y.__offset,I=Array.isArray(y.value)?y.value:[y.value];let U=0;for(let N=0;N<I.length;N++){const H=I[N],$=_(H);typeof H=="number"||typeof H=="boolean"?(y.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,w+U,y.__data)):H.isMatrix3?(y.__data[0]=H.elements[0],y.__data[1]=H.elements[1],y.__data[2]=H.elements[2],y.__data[3]=0,y.__data[4]=H.elements[3],y.__data[5]=H.elements[4],y.__data[6]=H.elements[5],y.__data[7]=0,y.__data[8]=H.elements[6],y.__data[9]=H.elements[7],y.__data[10]=H.elements[8],y.__data[11]=0):(H.toArray(y.__data,U),U+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,w,y.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(A,b,M,D){const R=A.value,E=b+"_"+M;if(D[E]===void 0)return typeof R=="number"||typeof R=="boolean"?D[E]=R:D[E]=R.clone(),!0;{const C=D[E];if(typeof R=="number"||typeof R=="boolean"){if(C!==R)return D[E]=R,!0}else if(C.equals(R)===!1)return C.copy(R),!0}return!1}function v(A){const b=A.uniforms;let M=0;const D=16;for(let E=0,C=b.length;E<C;E++){const x=Array.isArray(b[E])?b[E]:[b[E]];for(let g=0,y=x.length;g<y;g++){const w=x[g],I=Array.isArray(w.value)?w.value:[w.value];for(let U=0,N=I.length;U<N;U++){const H=I[U],$=_(H),V=M%D,ot=V%$.boundary,ht=V+ot;M+=ot,ht!==0&&D-ht<$.storage&&(M+=D-ht),w.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),w.__offset=M,M+=$.storage}}}const R=M%D;return R>0&&(M+=D-R),A.__size=M,A.__cache={},this}function _(A){const b={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(b.boundary=4,b.storage=4):A.isVector2?(b.boundary=8,b.storage=8):A.isVector3||A.isColor?(b.boundary=16,b.storage=12):A.isVector4?(b.boundary=16,b.storage=16):A.isMatrix3?(b.boundary=48,b.storage=48):A.isMatrix4?(b.boundary=64,b.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),b}function m(A){const b=A.target;b.removeEventListener("dispose",m);const M=a.indexOf(b.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function p(){for(const A in r)n.deleteBuffer(r[A]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}class cy{constructor(t={}){const{canvas:e=jm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const v=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const A=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ve,this.toneMapping=Mi,this.toneMappingExposure=1;const M=this;let D=!1,R=0,E=0,C=null,x=-1,g=null;const y=new we,w=new we;let I=null;const U=new Zt(0);let N=0,H=e.width,$=e.height,V=1,ot=null,ht=null;const xt=new we(0,0,H,$),Ft=new we(0,0,H,$);let Xt=!1;const et=new Dc;let ft=!1,At=!1;const gt=new de,W=new de,Y=new F,G=new we,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let O=!1;function q(){return C===null?V:1}let P=i;function at(T,B){return e.getContext(T,B)}try{const T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ec}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),P===null){const B="webgl2";if(P=at(B,T),P===null)throw at(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let rt,pt,tt,Lt,_t,L,S,X,nt,lt,st,Dt,St,Rt,jt,ut,Ct,kt,Bt,Pt,ne,qt,ge,k;function Et(){rt=new p_(P),rt.init(),qt=new Qx(P,rt),pt=new l_(P,rt,t,qt),tt=new jx(P,rt),pt.reverseDepthBuffer&&d&&tt.buffers.depth.setReversed(!0),Lt=new v_(P),_t=new Nx,L=new Zx(P,rt,tt,_t,pt,qt,Lt),S=new h_(M),X=new f_(M),nt=new wg(P),ge=new a_(P,nt),lt=new m_(P,nt,Lt,ge),st=new x_(P,lt,nt,Lt),Bt=new __(P,pt,L),ut=new c_(_t),Dt=new Ux(M,S,X,rt,pt,ge,ut),St=new oy(M,_t),Rt=new Fx,jt=new Vx(rt),kt=new s_(M,S,X,tt,st,f,l),Ct=new Yx(M,st,pt),k=new ly(P,Lt,pt,tt),Pt=new o_(P,rt,Lt),ne=new g_(P,rt,Lt),Lt.programs=Dt.programs,M.capabilities=pt,M.extensions=rt,M.properties=_t,M.renderLists=Rt,M.shadowMap=Ct,M.state=tt,M.info=Lt}Et();const Q=new sy(M,P);this.xr=Q,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const T=rt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=rt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(T){T!==void 0&&(V=T,this.setSize(H,$,!1))},this.getSize=function(T){return T.set(H,$)},this.setSize=function(T,B,K=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=T,$=B,e.width=Math.floor(T*V),e.height=Math.floor(B*V),K===!0&&(e.style.width=T+"px",e.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(H*V,$*V).floor()},this.setDrawingBufferSize=function(T,B,K){H=T,$=B,V=K,e.width=Math.floor(T*K),e.height=Math.floor(B*K),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(y)},this.getViewport=function(T){return T.copy(xt)},this.setViewport=function(T,B,K,j){T.isVector4?xt.set(T.x,T.y,T.z,T.w):xt.set(T,B,K,j),tt.viewport(y.copy(xt).multiplyScalar(V).round())},this.getScissor=function(T){return T.copy(Ft)},this.setScissor=function(T,B,K,j){T.isVector4?Ft.set(T.x,T.y,T.z,T.w):Ft.set(T,B,K,j),tt.scissor(w.copy(Ft).multiplyScalar(V).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(T){tt.setScissorTest(Xt=T)},this.setOpaqueSort=function(T){ot=T},this.setTransparentSort=function(T){ht=T},this.getClearColor=function(T){return T.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(T=!0,B=!0,K=!0){let j=0;if(T){let z=!1;if(C!==null){const mt=C.texture.format;z=mt===Pc||mt===Cc||mt===Rc}if(z){const mt=C.texture.type,bt=mt===ii||mt===Ji||mt===ws||mt===Gr||mt===Tc||mt===Ac,It=kt.getClearColor(),Ut=kt.getClearAlpha(),zt=It.r,Vt=It.g,Nt=It.b;bt?(v[0]=zt,v[1]=Vt,v[2]=Nt,v[3]=Ut,P.clearBufferuiv(P.COLOR,0,v)):(_[0]=zt,_[1]=Vt,_[2]=Nt,_[3]=Ut,P.clearBufferiv(P.COLOR,0,_))}else j|=P.COLOR_BUFFER_BIT}B&&(j|=P.DEPTH_BUFFER_BIT),K&&(j|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Rt.dispose(),jt.dispose(),_t.dispose(),S.dispose(),X.dispose(),st.dispose(),ge.dispose(),k.dispose(),Dt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",qc),Q.removeEventListener("sessionend",$c),Ri.stop()};function ct(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const T=Lt.autoReset,B=Ct.enabled,K=Ct.autoUpdate,j=Ct.needsUpdate,z=Ct.type;Et(),Lt.autoReset=T,Ct.enabled=B,Ct.autoUpdate=K,Ct.needsUpdate=j,Ct.type=z}function wt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ht(T){const B=T.target;B.removeEventListener("dispose",Ht),Ee(B)}function Ee(T){De(T),_t.remove(T)}function De(T){const B=_t.get(T).programs;B!==void 0&&(B.forEach(function(K){Dt.releaseProgram(K)}),T.isShaderMaterial&&Dt.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,K,j,z,mt){B===null&&(B=J);const bt=z.isMesh&&z.matrixWorld.determinant()<0,It=mf(T,B,K,j,z);tt.setMaterial(j,bt);let Ut=K.index,zt=1;if(j.wireframe===!0){if(Ut=lt.getWireframeAttribute(K),Ut===void 0)return;zt=2}const Vt=K.drawRange,Nt=K.attributes.position;let ae=Vt.start*zt,ve=(Vt.start+Vt.count)*zt;mt!==null&&(ae=Math.max(ae,mt.start*zt),ve=Math.min(ve,(mt.start+mt.count)*zt)),Ut!==null?(ae=Math.max(ae,0),ve=Math.min(ve,Ut.count)):Nt!=null&&(ae=Math.max(ae,0),ve=Math.min(ve,Nt.count));const xe=ve-ae;if(xe<0||xe===1/0)return;ge.setup(z,j,It,K,Ut);let Ye,ce=Pt;if(Ut!==null&&(Ye=nt.get(Ut),ce=ne,ce.setIndex(Ye)),z.isMesh)j.wireframe===!0?(tt.setLineWidth(j.wireframeLinewidth*q()),ce.setMode(P.LINES)):ce.setMode(P.TRIANGLES);else if(z.isLine){let Ot=j.linewidth;Ot===void 0&&(Ot=1),tt.setLineWidth(Ot*q()),z.isLineSegments?ce.setMode(P.LINES):z.isLineLoop?ce.setMode(P.LINE_LOOP):ce.setMode(P.LINE_STRIP)}else z.isPoints?ce.setMode(P.POINTS):z.isSprite&&ce.setMode(P.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ce.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))ce.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Ot=z._multiDrawStarts,On=z._multiDrawCounts,he=z._multiDrawCount,fn=Ut?nt.get(Ut).bytesPerElement:1,er=_t.get(j).currentProgram.getUniforms();for(let Qe=0;Qe<he;Qe++)er.setValue(P,"_gl_DrawID",Qe),ce.render(Ot[Qe]/fn,On[Qe])}else if(z.isInstancedMesh)ce.renderInstances(ae,xe,z.count);else if(K.isInstancedBufferGeometry){const Ot=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,On=Math.min(K.instanceCount,Ot);ce.renderInstances(ae,xe,On)}else ce.render(ae,xe)};function ue(T,B,K){T.transparent===!0&&T.side===$n&&T.forceSinglePass===!1?(T.side=qe,T.needsUpdate=!0,Bs(T,B,K),T.side=wi,T.needsUpdate=!0,Bs(T,B,K),T.side=$n):Bs(T,B,K)}this.compile=function(T,B,K=null){K===null&&(K=T),p=jt.get(K),p.init(B),b.push(p),K.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),T!==K&&T.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const j=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const mt=z.material;if(mt)if(Array.isArray(mt))for(let bt=0;bt<mt.length;bt++){const It=mt[bt];ue(It,K,z),j.add(It)}else ue(mt,K,z),j.add(mt)}),b.pop(),p=null,j},this.compileAsync=function(T,B,K=null){const j=this.compile(T,B,K);return new Promise(z=>{function mt(){if(j.forEach(function(bt){_t.get(bt).currentProgram.isReady()&&j.delete(bt)}),j.size===0){z(T);return}setTimeout(mt,10)}rt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let dn=null;function Nn(T){dn&&dn(T)}function qc(){Ri.stop()}function $c(){Ri.start()}const Ri=new Od;Ri.setAnimationLoop(Nn),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(T){dn=T,Q.setAnimationLoop(T),T===null?Ri.stop():Ri.start()},Q.addEventListener("sessionstart",qc),Q.addEventListener("sessionend",$c),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(B),B=Q.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,B,C),p=jt.get(T,b.length),p.init(B),b.push(p),W.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),et.setFromProjectionMatrix(W),At=this.localClippingEnabled,ft=ut.init(this.clippingPlanes,At),m=Rt.get(T,A.length),m.init(),A.push(m),Q.enabled===!0&&Q.isPresenting===!0){const mt=M.xr.getDepthSensingMesh();mt!==null&&ao(mt,B,-1/0,M.sortObjects)}ao(T,B,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ot,ht),O=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,O&&kt.addToRenderList(m,T),this.info.render.frame++,ft===!0&&ut.beginShadows();const K=p.state.shadowsArray;Ct.render(K,T,B),ft===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,z=m.transmissive;if(p.setupLights(),B.isArrayCamera){const mt=B.cameras;if(z.length>0)for(let bt=0,It=mt.length;bt<It;bt++){const Ut=mt[bt];Kc(j,z,T,Ut)}O&&kt.render(T);for(let bt=0,It=mt.length;bt<It;bt++){const Ut=mt[bt];Yc(m,T,Ut,Ut.viewport)}}else z.length>0&&Kc(j,z,T,B),O&&kt.render(T),Yc(m,T,B);C!==null&&(L.updateMultisampleRenderTarget(C),L.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(M,T,B),ge.resetDefaultState(),x=-1,g=null,b.pop(),b.length>0?(p=b[b.length-1],ft===!0&&ut.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function ao(T,B,K,j){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||et.intersectsSprite(T)){j&&G.setFromMatrixPosition(T.matrixWorld).applyMatrix4(W);const bt=st.update(T),It=T.material;It.visible&&m.push(T,bt,It,K,G.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||et.intersectsObject(T))){const bt=st.update(T),It=T.material;if(j&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),G.copy(T.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),G.copy(bt.boundingSphere.center)),G.applyMatrix4(T.matrixWorld).applyMatrix4(W)),Array.isArray(It)){const Ut=bt.groups;for(let zt=0,Vt=Ut.length;zt<Vt;zt++){const Nt=Ut[zt],ae=It[Nt.materialIndex];ae&&ae.visible&&m.push(T,bt,ae,K,G.z,Nt)}}else It.visible&&m.push(T,bt,It,K,G.z,null)}}const mt=T.children;for(let bt=0,It=mt.length;bt<It;bt++)ao(mt[bt],B,K,j)}function Yc(T,B,K,j){const z=T.opaque,mt=T.transmissive,bt=T.transparent;p.setupLightsView(K),ft===!0&&ut.setGlobalState(M.clippingPlanes,K),j&&tt.viewport(y.copy(j)),z.length>0&&ks(z,B,K),mt.length>0&&ks(mt,B,K),bt.length>0&&ks(bt,B,K),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function Kc(T,B,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new Zi(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Us:ii,minFilter:qi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const mt=p.state.transmissionRenderTarget[j.id],bt=j.viewport||y;mt.setSize(bt.z,bt.w);const It=M.getRenderTarget();M.setRenderTarget(mt),M.getClearColor(U),N=M.getClearAlpha(),N<1&&M.setClearColor(16777215,.5),M.clear(),O&&kt.render(K);const Ut=M.toneMapping;M.toneMapping=Mi;const zt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),ft===!0&&ut.setGlobalState(M.clippingPlanes,j),ks(T,K,j),L.updateMultisampleRenderTarget(mt),L.updateRenderTargetMipmap(mt),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Nt=0,ae=B.length;Nt<ae;Nt++){const ve=B[Nt],xe=ve.object,Ye=ve.geometry,ce=ve.material,Ot=ve.group;if(ce.side===$n&&xe.layers.test(j.layers)){const On=ce.side;ce.side=qe,ce.needsUpdate=!0,jc(xe,K,j,Ye,ce,Ot),ce.side=On,ce.needsUpdate=!0,Vt=!0}}Vt===!0&&(L.updateMultisampleRenderTarget(mt),L.updateRenderTargetMipmap(mt))}M.setRenderTarget(It),M.setClearColor(U,N),zt!==void 0&&(j.viewport=zt),M.toneMapping=Ut}function ks(T,B,K){const j=B.isScene===!0?B.overrideMaterial:null;for(let z=0,mt=T.length;z<mt;z++){const bt=T[z],It=bt.object,Ut=bt.geometry,zt=j===null?bt.material:j,Vt=bt.group;It.layers.test(K.layers)&&jc(It,B,K,Ut,zt,Vt)}}function jc(T,B,K,j,z,mt){T.onBeforeRender(M,B,K,j,z,mt),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(M,B,K,j,T,mt),z.transparent===!0&&z.side===$n&&z.forceSinglePass===!1?(z.side=qe,z.needsUpdate=!0,M.renderBufferDirect(K,B,j,z,T,mt),z.side=wi,z.needsUpdate=!0,M.renderBufferDirect(K,B,j,z,T,mt),z.side=$n):M.renderBufferDirect(K,B,j,z,T,mt),T.onAfterRender(M,B,K,j,z,mt)}function Bs(T,B,K){B.isScene!==!0&&(B=J);const j=_t.get(T),z=p.state.lights,mt=p.state.shadowsArray,bt=z.state.version,It=Dt.getParameters(T,z.state,mt,B,K),Ut=Dt.getProgramCacheKey(It);let zt=j.programs;j.environment=T.isMeshStandardMaterial?B.environment:null,j.fog=B.fog,j.envMap=(T.isMeshStandardMaterial?X:S).get(T.envMap||j.environment),j.envMapRotation=j.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,zt===void 0&&(T.addEventListener("dispose",Ht),zt=new Map,j.programs=zt);let Vt=zt.get(Ut);if(Vt!==void 0){if(j.currentProgram===Vt&&j.lightsStateVersion===bt)return Zc(T,It),Vt}else It.uniforms=Dt.getUniforms(T),T.onBeforeCompile(It,M),Vt=Dt.acquireProgram(It,Ut),zt.set(Ut,Vt),j.uniforms=It.uniforms;const Nt=j.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Nt.clippingPlanes=ut.uniform),Zc(T,It),j.needsLights=vf(T),j.lightsStateVersion=bt,j.needsLights&&(Nt.ambientLightColor.value=z.state.ambient,Nt.lightProbe.value=z.state.probe,Nt.directionalLights.value=z.state.directional,Nt.directionalLightShadows.value=z.state.directionalShadow,Nt.spotLights.value=z.state.spot,Nt.spotLightShadows.value=z.state.spotShadow,Nt.rectAreaLights.value=z.state.rectArea,Nt.ltc_1.value=z.state.rectAreaLTC1,Nt.ltc_2.value=z.state.rectAreaLTC2,Nt.pointLights.value=z.state.point,Nt.pointLightShadows.value=z.state.pointShadow,Nt.hemisphereLights.value=z.state.hemi,Nt.directionalShadowMap.value=z.state.directionalShadowMap,Nt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Nt.spotShadowMap.value=z.state.spotShadowMap,Nt.spotLightMatrix.value=z.state.spotLightMatrix,Nt.spotLightMap.value=z.state.spotLightMap,Nt.pointShadowMap.value=z.state.pointShadowMap,Nt.pointShadowMatrix.value=z.state.pointShadowMatrix),j.currentProgram=Vt,j.uniformsList=null,Vt}function Jc(T){if(T.uniformsList===null){const B=T.currentProgram.getUniforms();T.uniformsList=Ca.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Zc(T,B){const K=_t.get(T);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.batchingColor=B.batchingColor,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function mf(T,B,K,j,z){B.isScene!==!0&&(B=J),L.resetTextureUnits();const mt=B.fog,bt=j.isMeshStandardMaterial?B.environment:null,It=C===null?M.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Wr,Ut=(j.isMeshStandardMaterial?X:S).get(j.envMap||bt),zt=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Vt=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Nt=!!K.morphAttributes.position,ae=!!K.morphAttributes.normal,ve=!!K.morphAttributes.color;let xe=Mi;j.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(xe=M.toneMapping);const Ye=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ce=Ye!==void 0?Ye.length:0,Ot=_t.get(j),On=p.state.lights;if(ft===!0&&(At===!0||T!==g)){const an=T===g&&j.id===x;ut.setState(j,T,an)}let he=!1;j.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==On.state.version||Ot.outputColorSpace!==It||z.isBatchedMesh&&Ot.batching===!1||!z.isBatchedMesh&&Ot.batching===!0||z.isBatchedMesh&&Ot.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ot.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ot.instancing===!1||!z.isInstancedMesh&&Ot.instancing===!0||z.isSkinnedMesh&&Ot.skinning===!1||!z.isSkinnedMesh&&Ot.skinning===!0||z.isInstancedMesh&&Ot.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ot.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ot.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ot.instancingMorph===!1&&z.morphTexture!==null||Ot.envMap!==Ut||j.fog===!0&&Ot.fog!==mt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ut.numPlanes||Ot.numIntersection!==ut.numIntersection)||Ot.vertexAlphas!==zt||Ot.vertexTangents!==Vt||Ot.morphTargets!==Nt||Ot.morphNormals!==ae||Ot.morphColors!==ve||Ot.toneMapping!==xe||Ot.morphTargetsCount!==ce)&&(he=!0):(he=!0,Ot.__version=j.version);let fn=Ot.currentProgram;he===!0&&(fn=Bs(j,B,z));let er=!1,Qe=!1,Kr=!1;const ye=fn.getUniforms(),Tn=Ot.uniforms;if(tt.useProgram(fn.program)&&(er=!0,Qe=!0,Kr=!0),j.id!==x&&(x=j.id,Qe=!0),er||g!==T){tt.buffers.depth.getReversed()?(gt.copy(T.projectionMatrix),Zm(gt),Qm(gt),ye.setValue(P,"projectionMatrix",gt)):ye.setValue(P,"projectionMatrix",T.projectionMatrix),ye.setValue(P,"viewMatrix",T.matrixWorldInverse);const ri=ye.map.cameraPosition;ri!==void 0&&ri.setValue(P,Y.setFromMatrixPosition(T.matrixWorld)),pt.logarithmicDepthBuffer&&ye.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ye.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),g!==T&&(g=T,Qe=!0,Kr=!0)}if(z.isSkinnedMesh){ye.setOptional(P,z,"bindMatrix"),ye.setOptional(P,z,"bindMatrixInverse");const an=z.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),ye.setValue(P,"boneTexture",an.boneTexture,L))}z.isBatchedMesh&&(ye.setOptional(P,z,"batchingTexture"),ye.setValue(P,"batchingTexture",z._matricesTexture,L),ye.setOptional(P,z,"batchingIdTexture"),ye.setValue(P,"batchingIdTexture",z._indirectTexture,L),ye.setOptional(P,z,"batchingColorTexture"),z._colorsTexture!==null&&ye.setValue(P,"batchingColorTexture",z._colorsTexture,L));const jr=K.morphAttributes;if((jr.position!==void 0||jr.normal!==void 0||jr.color!==void 0)&&Bt.update(z,K,fn),(Qe||Ot.receiveShadow!==z.receiveShadow)&&(Ot.receiveShadow=z.receiveShadow,ye.setValue(P,"receiveShadow",z.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Tn.envMap.value=Ut,Tn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&B.environment!==null&&(Tn.envMapIntensity.value=B.environmentIntensity),Qe&&(ye.setValue(P,"toneMappingExposure",M.toneMappingExposure),Ot.needsLights&&gf(Tn,Kr),mt&&j.fog===!0&&St.refreshFogUniforms(Tn,mt),St.refreshMaterialUniforms(Tn,j,V,$,p.state.transmissionRenderTarget[T.id]),Ca.upload(P,Jc(Ot),Tn,L)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ca.upload(P,Jc(Ot),Tn,L),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ye.setValue(P,"center",z.center),ye.setValue(P,"modelViewMatrix",z.modelViewMatrix),ye.setValue(P,"normalMatrix",z.normalMatrix),ye.setValue(P,"modelMatrix",z.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const an=j.uniformsGroups;for(let ri=0,si=an.length;ri<si;ri++){const Qc=an[ri];k.update(Qc,fn),k.bind(Qc,fn)}}return fn}function gf(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function vf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,B,K){_t.get(T.texture).__webglTexture=B,_t.get(T.depthTexture).__webglTexture=K;const j=_t.get(T);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=K===void 0,j.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,B){const K=_t.get(T);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,K=0){C=T,R=B,E=K;let j=!0,z=null,mt=!1,bt=!1;if(T){const Ut=_t.get(T);if(Ut.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(P.FRAMEBUFFER,null),j=!1;else if(Ut.__webglFramebuffer===void 0)L.setupRenderTarget(T);else if(Ut.__hasExternalTextures)L.rebindTextures(T,_t.get(T.texture).__webglTexture,_t.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Nt=T.depthTexture;if(Ut.__boundDepthTexture!==Nt){if(Nt!==null&&_t.has(Nt)&&(T.width!==Nt.image.width||T.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(T)}}const zt=T.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(bt=!0);const Vt=_t.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Vt[B])?z=Vt[B][K]:z=Vt[B],mt=!0):T.samples>0&&L.useMultisampledRTT(T)===!1?z=_t.get(T).__webglMultisampledFramebuffer:Array.isArray(Vt)?z=Vt[K]:z=Vt,y.copy(T.viewport),w.copy(T.scissor),I=T.scissorTest}else y.copy(xt).multiplyScalar(V).floor(),w.copy(Ft).multiplyScalar(V).floor(),I=Xt;if(tt.bindFramebuffer(P.FRAMEBUFFER,z)&&j&&tt.drawBuffers(T,z),tt.viewport(y),tt.scissor(w),tt.setScissorTest(I),mt){const Ut=_t.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ut.__webglTexture,K)}else if(bt){const Ut=_t.get(T.texture),zt=B||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ut.__webglTexture,K||0,zt)}x=-1},this.readRenderTargetPixels=function(T,B,K,j,z,mt,bt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=_t.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&bt!==void 0&&(It=It[bt]),It){tt.bindFramebuffer(P.FRAMEBUFFER,It);try{const Ut=T.texture,zt=Ut.format,Vt=Ut.type;if(!pt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pt.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-j&&K>=0&&K<=T.height-z&&P.readPixels(B,K,j,z,qt.convert(zt),qt.convert(Vt),mt)}finally{const Ut=C!==null?_t.get(C).__webglFramebuffer:null;tt.bindFramebuffer(P.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(T,B,K,j,z,mt,bt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=_t.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&bt!==void 0&&(It=It[bt]),It){const Ut=T.texture,zt=Ut.format,Vt=Ut.type;if(!pt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pt.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=T.width-j&&K>=0&&K<=T.height-z){tt.bindFramebuffer(P.FRAMEBUFFER,It);const Nt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Nt),P.bufferData(P.PIXEL_PACK_BUFFER,mt.byteLength,P.STREAM_READ),P.readPixels(B,K,j,z,qt.convert(zt),qt.convert(Vt),0);const ae=C!==null?_t.get(C).__webglFramebuffer:null;tt.bindFramebuffer(P.FRAMEBUFFER,ae);const ve=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Jm(P,ve,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Nt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,mt),P.deleteBuffer(Nt),P.deleteSync(ve),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,B=null,K=0){T.isTexture!==!0&&(ds("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,T=arguments[1]);const j=Math.pow(2,-K),z=Math.floor(T.image.width*j),mt=Math.floor(T.image.height*j),bt=B!==null?B.x:0,It=B!==null?B.y:0;L.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,K,0,0,bt,It,z,mt),tt.unbindTexture()},this.copyTextureToTexture=function(T,B,K=null,j=null,z=0){T.isTexture!==!0&&(ds("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,T=arguments[1],B=arguments[2],z=arguments[3]||0,K=null);let mt,bt,It,Ut,zt,Vt,Nt,ae,ve;const xe=T.isCompressedTexture?T.mipmaps[z]:T.image;K!==null?(mt=K.max.x-K.min.x,bt=K.max.y-K.min.y,It=K.isBox3?K.max.z-K.min.z:1,Ut=K.min.x,zt=K.min.y,Vt=K.isBox3?K.min.z:0):(mt=xe.width,bt=xe.height,It=xe.depth||1,Ut=0,zt=0,Vt=0),j!==null?(Nt=j.x,ae=j.y,ve=j.z):(Nt=0,ae=0,ve=0);const Ye=qt.convert(B.format),ce=qt.convert(B.type);let Ot;B.isData3DTexture?(L.setTexture3D(B,0),Ot=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(L.setTexture2DArray(B,0),Ot=P.TEXTURE_2D_ARRAY):(L.setTexture2D(B,0),Ot=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);const On=P.getParameter(P.UNPACK_ROW_LENGTH),he=P.getParameter(P.UNPACK_IMAGE_HEIGHT),fn=P.getParameter(P.UNPACK_SKIP_PIXELS),er=P.getParameter(P.UNPACK_SKIP_ROWS),Qe=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,xe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,xe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ut),P.pixelStorei(P.UNPACK_SKIP_ROWS,zt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Vt);const Kr=T.isDataArrayTexture||T.isData3DTexture,ye=B.isDataArrayTexture||B.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const Tn=_t.get(T),jr=_t.get(B),an=_t.get(Tn.__renderTarget),ri=_t.get(jr.__renderTarget);tt.bindFramebuffer(P.READ_FRAMEBUFFER,an.__webglFramebuffer),tt.bindFramebuffer(P.DRAW_FRAMEBUFFER,ri.__webglFramebuffer);for(let si=0;si<It;si++)Kr&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_t.get(T).__webglTexture,z,Vt+si),T.isDepthTexture?(ye&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_t.get(B).__webglTexture,z,ve+si),P.blitFramebuffer(Ut,zt,mt,bt,Nt,ae,mt,bt,P.DEPTH_BUFFER_BIT,P.NEAREST)):ye?P.copyTexSubImage3D(Ot,z,Nt,ae,ve+si,Ut,zt,mt,bt):P.copyTexSubImage2D(Ot,z,Nt,ae,ve+si,Ut,zt,mt,bt);tt.bindFramebuffer(P.READ_FRAMEBUFFER,null),tt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ye?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Ot,z,Nt,ae,ve,mt,bt,It,Ye,ce,xe.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(Ot,z,Nt,ae,ve,mt,bt,It,Ye,xe.data):P.texSubImage3D(Ot,z,Nt,ae,ve,mt,bt,It,Ye,ce,xe):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,z,Nt,ae,mt,bt,Ye,ce,xe.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,z,Nt,ae,xe.width,xe.height,Ye,xe.data):P.texSubImage2D(P.TEXTURE_2D,z,Nt,ae,mt,bt,Ye,ce,xe);P.pixelStorei(P.UNPACK_ROW_LENGTH,On),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,he),P.pixelStorei(P.UNPACK_SKIP_PIXELS,fn),P.pixelStorei(P.UNPACK_SKIP_ROWS,er),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Qe),z===0&&B.generateMipmaps&&P.generateMipmap(Ot),tt.unbindTexture()},this.copyTextureToTexture3D=function(T,B,K=null,j=null,z=0){return T.isTexture!==!0&&(ds("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,j=arguments[1]||null,T=arguments[2],B=arguments[3],z=arguments[4]||0),ds('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,B,K,j,z)},this.initRenderTarget=function(T){_t.get(T).__webglFramebuffer===void 0&&L.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?L.setTextureCube(T,0):T.isData3DTexture?L.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?L.setTexture2DArray(T,0):L.setTexture2D(T,0),tt.unbindTexture()},this.resetState=function(){R=0,E=0,C=null,tt.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}class za{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Zt(t),this.near=e,this.far=i}clone(){return new za(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class hy extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class uy{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=tc,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Be=new F;class Ga{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Rn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=me(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Rn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Rn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Rn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Rn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array),r=me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array),r=me(r,this.array),s=me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new hn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ga(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ic extends qr{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let _r;const rs=new F,xr=new F,yr=new F,Mr=new vt,ss=new vt,Vd=new de,ca=new F,as=new F,ha=new F,vu=new vt,Ho=new vt,_u=new vt;class xu extends Le{constructor(t=new ic){if(super(),this.isSprite=!0,this.type="Sprite",_r===void 0){_r=new Ze;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new uy(e,5);_r.setIndex([0,1,2,0,2,3]),_r.setAttribute("position",new Ga(i,3,0,!1)),_r.setAttribute("uv",new Ga(i,2,3,!1))}this.geometry=_r,this.material=t,this.center=new vt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xr.setFromMatrixScale(this.matrixWorld),Vd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),yr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xr.multiplyScalar(-yr.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;ua(ca.set(-.5,-.5,0),yr,a,xr,r,s),ua(as.set(.5,-.5,0),yr,a,xr,r,s),ua(ha.set(.5,.5,0),yr,a,xr,r,s),vu.set(0,0),Ho.set(1,0),_u.set(1,1);let o=t.ray.intersectTriangle(ca,as,ha,!1,rs);if(o===null&&(ua(as.set(-.5,.5,0),yr,a,xr,r,s),Ho.set(0,1),o=t.ray.intersectTriangle(ca,ha,as,!1,rs),o===null))return;const l=t.ray.origin.distanceTo(rs);l<t.near||l>t.far||e.push({distance:l,point:rs.clone(),uv:cn.getInterpolation(rs,ca,as,ha,vu,Ho,_u,new vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ua(n,t,e,i,r,s){Mr.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(ss.x=s*Mr.x-r*Mr.y,ss.y=r*Mr.x+s*Mr.y):ss.copy(Mr),n.copy(t),n.x+=ss.x,n.y+=ss.y,n.applyMatrix4(Vd)}class Uc extends $e{constructor(t,e,i,r,s,a,o,l,c){super(t,e,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Un{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let r=0;const s=i.length;let a;e?a=e:a=t*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);const h=i[r],d=i[r+1]-h,f=(a-h)/d;return(r+f)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new vt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new F,r=[],s=[],a=[],o=new F,l=new de;for(let f=0;f<=t;f++){const v=f/t;r[f]=this.getTangentAt(v,new F)}s[0]=new F,a[0]=new F;let c=Number.MAX_VALUE;const h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(Fe(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,v))}a[f].crossVectors(r[f],s[f])}if(e===!0){let f=Math.acos(Fe(s[0].dot(s[t]),-1,1));f/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(f=-f);for(let v=1;v<=t;v++)s[v].applyMatrix4(l.makeRotationAxis(r[v],f*v)),a[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Nc extends Un{constructor(t=0,e=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new vt){const i=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class dy extends Nc{constructor(t,e,i,r,s,a){super(t,e,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Oc(){let n=0,t=0,e=0,i=0;function r(s,a,o,l){n=s,t=o,e=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,r(a,o,d,f)},calc:function(s){const a=s*s,o=a*s;return n+t*s+e*a+i*o}}}const da=new F,Vo=new Oc,Wo=new Oc,Xo=new Oc;class fy extends Un{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new F){const i=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(da.subVectors(r[0],r[1]).add(r[0]),c=da);const u=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(da.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=da),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),v<1e-4&&(v=_),m<1e-4&&(m=_),Vo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,v,_,m),Wo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,v,_,m),Xo.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,v,_,m)}else this.curveType==="catmullrom"&&(Vo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Wo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Xo.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Vo.calc(l),Wo.calc(l),Xo.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new F().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function yu(n,t,e,i,r){const s=(i-t)*.5,a=(r-e)*.5,o=n*n,l=n*o;return(2*e-2*i+s+a)*l+(-3*e+3*i-2*s-a)*o+s*n+e}function py(n,t){const e=1-n;return e*e*t}function my(n,t){return 2*(1-n)*n*t}function gy(n,t){return n*n*t}function gs(n,t,e,i){return py(n,t)+my(n,e)+gy(n,i)}function vy(n,t){const e=1-n;return e*e*e*t}function _y(n,t){const e=1-n;return 3*e*e*n*t}function xy(n,t){return 3*(1-n)*n*n*t}function yy(n,t){return n*n*n*t}function vs(n,t,e,i,r){return vy(n,t)+_y(n,e)+xy(n,i)+yy(n,r)}class Wd extends Un{constructor(t=new vt,e=new vt,i=new vt,r=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new vt){const i=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(vs(t,r.x,s.x,a.x,o.x),vs(t,r.y,s.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class My extends Un{constructor(t=new F,e=new F,i=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new F){const i=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(vs(t,r.x,s.x,a.x,o.x),vs(t,r.y,s.y,a.y,o.y),vs(t,r.z,s.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xd extends Un{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sy extends Un{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qd extends Un{constructor(t=new vt,e=new vt,i=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new vt){const i=e,r=this.v0,s=this.v1,a=this.v2;return i.set(gs(t,r.x,s.x,a.x),gs(t,r.y,s.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ey extends Un{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){const i=e,r=this.v0,s=this.v1,a=this.v2;return i.set(gs(t,r.x,s.x,a.x),gs(t,r.y,s.y,a.y),gs(t,r.z,s.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $d extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){const i=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return i.set(yu(o,l.x,c.x,h.x,u.x),yu(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new vt().fromArray(r))}return this}}var rc=Object.freeze({__proto__:null,ArcCurve:dy,CatmullRomCurve3:fy,CubicBezierCurve:Wd,CubicBezierCurve3:My,EllipseCurve:Nc,LineCurve:Xd,LineCurve3:Sy,QuadraticBezierCurve:qd,QuadraticBezierCurve3:Ey,SplineCurve:$d});class wy extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rc[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(new rc[r.type]().fromJSON(r))}return this}}class Mu extends wy{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Xd(this.currentPoint.clone(),new vt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){const s=new qd(this.currentPoint.clone(),new vt(t,e),new vt(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,a){const o=new Wd(this.currentPoint.clone(),new vt(t,e),new vt(i,r),new vt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new $d(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,r,s,a),this}absarc(t,e,i,r,s,a){return this.absellipse(t,e,i,i,r,s,a),this}ellipse(t,e,i,r,s,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,r,s,a,o,l),this}absellipse(t,e,i,r,s,a,o,l){const c=new Nc(t,e,i,r,s,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Si extends Ze{constructor(t=1,e=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],u=[],d=[],f=[];let v=0;const _=[],m=i/2;let p=0;A(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new be(u,3)),this.setAttribute("normal",new be(d,3)),this.setAttribute("uv",new be(f,2));function A(){const M=new F,D=new F;let R=0;const E=(e-t)/i;for(let C=0;C<=s;C++){const x=[],g=C/s,y=g*(e-t)+t;for(let w=0;w<=r;w++){const I=w/r,U=I*l+o,N=Math.sin(U),H=Math.cos(U);D.x=y*N,D.y=-g*i+m,D.z=y*H,u.push(D.x,D.y,D.z),M.set(N,E,H).normalize(),d.push(M.x,M.y,M.z),f.push(I,1-g),x.push(v++)}_.push(x)}for(let C=0;C<r;C++)for(let x=0;x<s;x++){const g=_[x][C],y=_[x+1][C],w=_[x+1][C+1],I=_[x][C+1];(t>0||x!==0)&&(h.push(g,y,I),R+=3),(e>0||x!==s-1)&&(h.push(y,w,I),R+=3)}c.addGroup(p,R,0),p+=R}function b(M){const D=v,R=new vt,E=new F;let C=0;const x=M===!0?t:e,g=M===!0?1:-1;for(let w=1;w<=r;w++)u.push(0,m*g,0),d.push(0,g,0),f.push(.5,.5),v++;const y=v;for(let w=0;w<=r;w++){const U=w/r*l+o,N=Math.cos(U),H=Math.sin(U);E.x=x*H,E.y=m*g,E.z=x*N,u.push(E.x,E.y,E.z),d.push(0,g,0),R.x=N*.5+.5,R.y=H*.5*g+.5,f.push(R.x,R.y),v++}for(let w=0;w<r;w++){const I=D+w,U=y+w;M===!0?h.push(U,U+1,I):h.push(U+1,U,I),C+=3}c.addGroup(p,C,M===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Si(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ha extends Si{constructor(t=1,e=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Ha(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fc extends Ze{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};const s=[],a=[];o(r),c(i),h(),this.setAttribute("position",new be(s,3)),this.setAttribute("normal",new be(s.slice(),3)),this.setAttribute("uv",new be(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(A){const b=new F,M=new F,D=new F;for(let R=0;R<e.length;R+=3)f(e[R+0],b),f(e[R+1],M),f(e[R+2],D),l(b,M,D,A)}function l(A,b,M,D){const R=D+1,E=[];for(let C=0;C<=R;C++){E[C]=[];const x=A.clone().lerp(M,C/R),g=b.clone().lerp(M,C/R),y=R-C;for(let w=0;w<=y;w++)w===0&&C===R?E[C][w]=x:E[C][w]=x.clone().lerp(g,w/y)}for(let C=0;C<R;C++)for(let x=0;x<2*(R-C)-1;x++){const g=Math.floor(x/2);x%2===0?(d(E[C][g+1]),d(E[C+1][g]),d(E[C][g])):(d(E[C][g+1]),d(E[C+1][g+1]),d(E[C+1][g]))}}function c(A){const b=new F;for(let M=0;M<s.length;M+=3)b.x=s[M+0],b.y=s[M+1],b.z=s[M+2],b.normalize().multiplyScalar(A),s[M+0]=b.x,s[M+1]=b.y,s[M+2]=b.z}function h(){const A=new F;for(let b=0;b<s.length;b+=3){A.x=s[b+0],A.y=s[b+1],A.z=s[b+2];const M=m(A)/2/Math.PI+.5,D=p(A)/Math.PI+.5;a.push(M,1-D)}v(),u()}function u(){for(let A=0;A<a.length;A+=6){const b=a[A+0],M=a[A+2],D=a[A+4],R=Math.max(b,M,D),E=Math.min(b,M,D);R>.9&&E<.1&&(b<.2&&(a[A+0]+=1),M<.2&&(a[A+2]+=1),D<.2&&(a[A+4]+=1))}}function d(A){s.push(A.x,A.y,A.z)}function f(A,b){const M=A*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function v(){const A=new F,b=new F,M=new F,D=new F,R=new vt,E=new vt,C=new vt;for(let x=0,g=0;x<s.length;x+=9,g+=6){A.set(s[x+0],s[x+1],s[x+2]),b.set(s[x+3],s[x+4],s[x+5]),M.set(s[x+6],s[x+7],s[x+8]),R.set(a[g+0],a[g+1]),E.set(a[g+2],a[g+3]),C.set(a[g+4],a[g+5]),D.copy(A).add(b).add(M).divideScalar(3);const y=m(D);_(R,g+0,A,y),_(E,g+2,b,y),_(C,g+4,M,y)}}function _(A,b,M,D){D<0&&A.x===1&&(a[b]=A.x-1),M.x===0&&M.z===0&&(a[b]=D/2/Math.PI+.5)}function m(A){return Math.atan2(A.z,-A.x)}function p(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fc(t.vertices,t.indices,t.radius,t.details)}}class kc extends Mu{constructor(t){super(t),this.uuid=Zn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(new Mu().fromJSON(r))}return this}}const by={triangulate:function(n,t,e=2){const i=t&&t.length,r=i?t[0]*e:n.length;let s=Yd(n,0,r,e,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,f;if(i&&(s=Py(n,t,s,e)),n.length>80*e){o=c=n[0],l=h=n[1];for(let v=e;v<r;v+=e)u=n[v],d=n[v+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return bs(s,a,e,o,l,f,0),a}};function Yd(n,t,e,i,r){let s,a;if(r===Gy(n,t,e,i)>0)for(s=t;s<e;s+=i)a=Su(s,n[s],n[s+1],a);else for(s=e-i;s>=t;s-=i)a=Su(s,n[s],n[s+1],a);return a&&no(a,a.next)&&(As(a),a=a.next),a}function Qi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(no(e,e.next)||Se(e.prev,e,e.next)===0)){if(As(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function bs(n,t,e,i,r,s,a){if(!n)return;!a&&s&&Ny(n,i,r,s);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,s?Ay(n,i,r,s):Ty(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),As(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Ry(Qi(n),t,e),bs(n,t,e,i,r,s,2)):a===2&&Cy(n,t,e,i,r,s):bs(Qi(n),t,e,i,r,s,1);break}}}function Ty(n){const t=n.prev,e=n,i=n.next;if(Se(t,e,i)>=0)return!1;const r=t.x,s=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=r<s?r<a?r:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=r>s?r>a?r:a:s>a?s:a,f=o>l?o>c?o:c:l>c?l:c;let v=i.next;for(;v!==t;){if(v.x>=h&&v.x<=d&&v.y>=u&&v.y<=f&&br(r,o,s,l,a,c,v.x,v.y)&&Se(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Ay(n,t,e,i){const r=n.prev,s=n,a=n.next;if(Se(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,v=h<u?h<d?h:d:u<d?u:d,_=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=sc(f,v,t,e,i),A=sc(_,m,t,e,i);let b=n.prevZ,M=n.nextZ;for(;b&&b.z>=p&&M&&M.z<=A;){if(b.x>=f&&b.x<=_&&b.y>=v&&b.y<=m&&b!==r&&b!==a&&br(o,h,l,u,c,d,b.x,b.y)&&Se(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=f&&M.x<=_&&M.y>=v&&M.y<=m&&M!==r&&M!==a&&br(o,h,l,u,c,d,M.x,M.y)&&Se(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=_&&b.y>=v&&b.y<=m&&b!==r&&b!==a&&br(o,h,l,u,c,d,b.x,b.y)&&Se(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=A;){if(M.x>=f&&M.x<=_&&M.y>=v&&M.y<=m&&M!==r&&M!==a&&br(o,h,l,u,c,d,M.x,M.y)&&Se(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Ry(n,t,e){let i=n;do{const r=i.prev,s=i.next.next;!no(r,s)&&Kd(r,i,i.next,s)&&Ts(r,s)&&Ts(s,r)&&(t.push(r.i/e|0),t.push(i.i/e|0),t.push(s.i/e|0),As(i),As(i.next),i=n=s),i=i.next}while(i!==n);return Qi(i)}function Cy(n,t,e,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ky(a,o)){let l=jd(a,o);a=Qi(a,a.next),l=Qi(l,l.next),bs(a,t,e,i,r,s,0),bs(l,t,e,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function Py(n,t,e,i){const r=[];let s,a,o,l,c;for(s=0,a=t.length;s<a;s++)o=t[s]*i,l=s<a-1?t[s+1]*i:n.length,c=Yd(n,o,l,i,!1),c===c.next&&(c.steiner=!0),r.push(Fy(c));for(r.sort(Ly),s=0;s<r.length;s++)e=Dy(r[s],e);return e}function Ly(n,t){return n.x-t.x}function Dy(n,t){const e=Iy(n,t);if(!e)return t;const i=jd(e,n);return Qi(i,i.next),Qi(e,e.next)}function Iy(n,t){let e=t,i=-1/0,r;const s=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=s&&d>i&&(i=d,r=e.x<e.next.x?e:e.next,d===s))return r}e=e.next}while(e!==t);if(!r)return null;const o=r,l=r.x,c=r.y;let h=1/0,u;e=r;do s>=e.x&&e.x>=l&&s!==e.x&&br(a<c?s:i,a,l,c,a<c?i:s,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(s-e.x),Ts(e,n)&&(u<h||u===h&&(e.x>r.x||e.x===r.x&&Uy(r,e)))&&(r=e,h=u)),e=e.next;while(e!==o);return r}function Uy(n,t){return Se(n.prev,n,t.prev)<0&&Se(t.next,n,n.next)<0}function Ny(n,t,e,i){let r=n;do r.z===0&&(r.z=sc(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Oy(r)}function Oy(n){let t,e,i,r,s,a,o,l,c=1;do{for(e=n,n=null,s=null,a=0;e;){for(a++,i=e,o=0,t=0;t<c&&(o++,i=i.nextZ,!!i);t++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||e.z<=i.z)?(r=e,e=e.nextZ,o--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;e=i}s.nextZ=null,c*=2}while(a>1);return n}function sc(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Fy(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function br(n,t,e,i,r,s,a,o){return(r-a)*(t-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(i-o)}function ky(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!By(n,t)&&(Ts(n,t)&&Ts(t,n)&&zy(n,t)&&(Se(n.prev,n,t.prev)||Se(n,t.prev,t))||no(n,t)&&Se(n.prev,n,n.next)>0&&Se(t.prev,t,t.next)>0)}function Se(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function no(n,t){return n.x===t.x&&n.y===t.y}function Kd(n,t,e,i){const r=pa(Se(n,t,e)),s=pa(Se(n,t,i)),a=pa(Se(e,i,n)),o=pa(Se(e,i,t));return!!(r!==s&&a!==o||r===0&&fa(n,e,t)||s===0&&fa(n,i,t)||a===0&&fa(e,n,i)||o===0&&fa(e,t,i))}function fa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function pa(n){return n>0?1:n<0?-1:0}function By(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Kd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ts(n,t){return Se(n.prev,n,n.next)<0?Se(n,t,n.next)>=0&&Se(n,n.prev,t)>=0:Se(n,t,n.prev)<0||Se(n,n.next,t)<0}function zy(n,t){let e=n,i=!1;const r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function jd(n,t){const e=new ac(n.i,n.x,n.y),i=new ac(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Su(n,t,e,i){const r=new ac(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function As(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ac(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Gy(n,t,e,i){let r=0;for(let s=t,a=e-i;s<e;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}class _s{static area(t){const e=t.length;let i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return _s.area(t)<0}static triangulateShape(t,e){const i=[],r=[],s=[];Eu(t),wu(i,t);let a=t.length;e.forEach(Eu);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,wu(i,e[l]);const o=by.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function Eu(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function wu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class io extends Ze{constructor(t=new kc([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new be(r,3)),this.setAttribute("uv",new be(s,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:Hy;let b,M=!1,D,R,E,C;p&&(b=p.getSpacedPoints(h),M=!0,d=!1,D=p.computeFrenetFrames(h,!1),R=new F,E=new F,C=new F),d||(m=0,f=0,v=0,_=0);const x=o.extractPoints(c);let g=x.shape;const y=x.holes;if(!_s.isClockWise(g)){g=g.reverse();for(let O=0,q=y.length;O<q;O++){const P=y[O];_s.isClockWise(P)&&(y[O]=P.reverse())}}const I=_s.triangulateShape(g,y),U=g;for(let O=0,q=y.length;O<q;O++){const P=y[O];g=g.concat(P)}function N(O,q,P){return q||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(q,P)}const H=g.length,$=I.length;function V(O,q,P){let at,rt,pt;const tt=O.x-q.x,Lt=O.y-q.y,_t=P.x-O.x,L=P.y-O.y,S=tt*tt+Lt*Lt,X=tt*L-Lt*_t;if(Math.abs(X)>Number.EPSILON){const nt=Math.sqrt(S),lt=Math.sqrt(_t*_t+L*L),st=q.x-Lt/nt,Dt=q.y+tt/nt,St=P.x-L/lt,Rt=P.y+_t/lt,jt=((St-st)*L-(Rt-Dt)*_t)/(tt*L-Lt*_t);at=st+tt*jt-O.x,rt=Dt+Lt*jt-O.y;const ut=at*at+rt*rt;if(ut<=2)return new vt(at,rt);pt=Math.sqrt(ut/2)}else{let nt=!1;tt>Number.EPSILON?_t>Number.EPSILON&&(nt=!0):tt<-Number.EPSILON?_t<-Number.EPSILON&&(nt=!0):Math.sign(Lt)===Math.sign(L)&&(nt=!0),nt?(at=-Lt,rt=tt,pt=Math.sqrt(S)):(at=tt,rt=Lt,pt=Math.sqrt(S/2))}return new vt(at/pt,rt/pt)}const ot=[];for(let O=0,q=U.length,P=q-1,at=O+1;O<q;O++,P++,at++)P===q&&(P=0),at===q&&(at=0),ot[O]=V(U[O],U[P],U[at]);const ht=[];let xt,Ft=ot.concat();for(let O=0,q=y.length;O<q;O++){const P=y[O];xt=[];for(let at=0,rt=P.length,pt=rt-1,tt=at+1;at<rt;at++,pt++,tt++)pt===rt&&(pt=0),tt===rt&&(tt=0),xt[at]=V(P[at],P[pt],P[tt]);ht.push(xt),Ft=Ft.concat(xt)}for(let O=0;O<m;O++){const q=O/m,P=f*Math.cos(q*Math.PI/2),at=v*Math.sin(q*Math.PI/2)+_;for(let rt=0,pt=U.length;rt<pt;rt++){const tt=N(U[rt],ot[rt],at);gt(tt.x,tt.y,-P)}for(let rt=0,pt=y.length;rt<pt;rt++){const tt=y[rt];xt=ht[rt];for(let Lt=0,_t=tt.length;Lt<_t;Lt++){const L=N(tt[Lt],xt[Lt],at);gt(L.x,L.y,-P)}}}const Xt=v+_;for(let O=0;O<H;O++){const q=d?N(g[O],Ft[O],Xt):g[O];M?(E.copy(D.normals[0]).multiplyScalar(q.x),R.copy(D.binormals[0]).multiplyScalar(q.y),C.copy(b[0]).add(E).add(R),gt(C.x,C.y,C.z)):gt(q.x,q.y,0)}for(let O=1;O<=h;O++)for(let q=0;q<H;q++){const P=d?N(g[q],Ft[q],Xt):g[q];M?(E.copy(D.normals[O]).multiplyScalar(P.x),R.copy(D.binormals[O]).multiplyScalar(P.y),C.copy(b[O]).add(E).add(R),gt(C.x,C.y,C.z)):gt(P.x,P.y,u/h*O)}for(let O=m-1;O>=0;O--){const q=O/m,P=f*Math.cos(q*Math.PI/2),at=v*Math.sin(q*Math.PI/2)+_;for(let rt=0,pt=U.length;rt<pt;rt++){const tt=N(U[rt],ot[rt],at);gt(tt.x,tt.y,u+P)}for(let rt=0,pt=y.length;rt<pt;rt++){const tt=y[rt];xt=ht[rt];for(let Lt=0,_t=tt.length;Lt<_t;Lt++){const L=N(tt[Lt],xt[Lt],at);M?gt(L.x,L.y+b[h-1].y,b[h-1].x+P):gt(L.x,L.y,u+P)}}}et(),ft();function et(){const O=r.length/3;if(d){let q=0,P=H*q;for(let at=0;at<$;at++){const rt=I[at];W(rt[2]+P,rt[1]+P,rt[0]+P)}q=h+m*2,P=H*q;for(let at=0;at<$;at++){const rt=I[at];W(rt[0]+P,rt[1]+P,rt[2]+P)}}else{for(let q=0;q<$;q++){const P=I[q];W(P[2],P[1],P[0])}for(let q=0;q<$;q++){const P=I[q];W(P[0]+H*h,P[1]+H*h,P[2]+H*h)}}i.addGroup(O,r.length/3-O,0)}function ft(){const O=r.length/3;let q=0;At(U,q),q+=U.length;for(let P=0,at=y.length;P<at;P++){const rt=y[P];At(rt,q),q+=rt.length}i.addGroup(O,r.length/3-O,1)}function At(O,q){let P=O.length;for(;--P>=0;){const at=P;let rt=P-1;rt<0&&(rt=O.length-1);for(let pt=0,tt=h+m*2;pt<tt;pt++){const Lt=H*pt,_t=H*(pt+1),L=q+at+Lt,S=q+rt+Lt,X=q+rt+_t,nt=q+at+_t;Y(L,S,X,nt)}}}function gt(O,q,P){l.push(O),l.push(q),l.push(P)}function W(O,q,P){G(O),G(q),G(P);const at=r.length/3,rt=A.generateTopUV(i,r,at-3,at-2,at-1);J(rt[0]),J(rt[1]),J(rt[2])}function Y(O,q,P,at){G(O),G(q),G(at),G(q),G(P),G(at);const rt=r.length/3,pt=A.generateSideWallUV(i,r,rt-6,rt-3,rt-2,rt-1);J(pt[0]),J(pt[1]),J(pt[3]),J(pt[1]),J(pt[2]),J(pt[3])}function G(O){r.push(l[O*3+0]),r.push(l[O*3+1]),r.push(l[O*3+2])}function J(O){s.push(O.x),s.push(O.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Vy(e,i,t)}static fromJSON(t,e){const i=[];for(let s=0,a=t.shapes.length;s<a;s++){const o=e[t.shapes[s]];i.push(o)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new rc[r.type]().fromJSON(r)),new io(i,t.options)}}const Hy={generateTopUV:function(n,t,e,i,r){const s=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[r*3],h=t[r*3+1];return[new vt(s,a),new vt(o,l),new vt(c,h)]},generateSideWallUV:function(n,t,e,i,r,s){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[r*3],f=t[r*3+1],v=t[r*3+2],_=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new vt(a,1-l),new vt(c,1-u),new vt(d,1-v),new vt(_,1-p)]:[new vt(o,1-l),new vt(h,1-u),new vt(f,1-v),new vt(m,1-p)]}};function Vy(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Tr extends Fc{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Tr(t.radius,t.detail)}}class Bc extends Ze{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new F,d=new F,f=[],v=[],_=[],m=[];for(let p=0;p<=i;p++){const A=[],b=p/i;let M=0;p===0&&a===0?M=.5/e:p===i&&l===Math.PI&&(M=-.5/e);for(let D=0;D<=e;D++){const R=D/e;u.x=-t*Math.cos(r+R*s)*Math.sin(a+b*o),u.y=t*Math.cos(a+b*o),u.z=t*Math.sin(r+R*s)*Math.sin(a+b*o),v.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(R+M,1-b),A.push(c++)}h.push(A)}for(let p=0;p<i;p++)for(let A=0;A<e;A++){const b=h[p][A+1],M=h[p][A],D=h[p+1][A],R=h[p+1][A+1];(p!==0||a>0)&&f.push(b,M,R),(p!==i-1||l<Math.PI)&&f.push(M,D,R)}this.setIndex(f),this.setAttribute("position",new be(v,3)),this.setAttribute("normal",new be(_,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Va extends Ze{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const a=[],o=[],l=[],c=[],h=new F,u=new F,d=new F;for(let f=0;f<=i;f++)for(let v=0;v<=r;v++){const _=v/r*s,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(v/r),c.push(f/i)}for(let f=1;f<=i;f++)for(let v=1;v<=r;v++){const _=(r+1)*f+v-1,m=(r+1)*(f-1)+v-1,p=(r+1)*(f-1)+v,A=(r+1)*f+v;a.push(_,m,A),a.push(m,p,A)}this.setIndex(a),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Va(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Yn extends qr{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wd,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Jd extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Wy extends Jd{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const qo=new de,bu=new F,Tu=new F;class Xy{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dc,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;bu.setFromMatrixPosition(t.matrixWorld),e.position.copy(bu),Tu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tu),e.updateMatrixWorld(),qo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(qo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class qy extends Xy{constructor(){super(new Fd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $y extends Jd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new qy}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ec}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ec);function $o(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new Ze;let c=0;for(let h=0;h<n.length;++h){const u=n[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<n.length;++d){const f=n[d].index;for(let v=0;v<f.count;++v)u.push(f.getX(v)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(const h in s){const u=Au(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);const v=Au(f);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(v)}}return l}function Au(n){let t,e,i,r=-1,s=0;for(let c=0;c<n.length;++c){const h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const a=new t(s),o=new hn(a,e,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let v=0;v<e;v++){const _=h.getComponent(d,v);o.setComponent(d+u,v,_)}}else a.set(h.array,l);l+=h.count*e}return r!==void 0&&(o.gpuType=r),o}const Ru=1024,Fi=320,ma=.75,Yy=.15,Vn="#6dff9c",vn="#2c6b49",Yo="#ffb84d",os="#ff5c4d",Cu="#9fd3ff";class Ky{group=new Mn;stick=new Mn;throttleLever=new Mn;canvas;ctx;texture;sinceDraw=1;constructor(){const t=new Yn({color:1711909}),e=new Yn({color:921877}),i=new Yn({color:2304047}),r=new Yn({color:723724}),s=this.group,a=new kc;a.moveTo(-.7,0),a.quadraticCurveTo(0,.09,.7,0),a.lineTo(.7,-.04),a.quadraticCurveTo(0,.04,-.7,-.04),a.closePath();const o=new Kt(new io(a,{depth:.32,bevelEnabled:!1}),t);o.position.set(0,-.36,-1),s.add(o);const l=new Kt(new He(1.36,.36,.08),e);l.position.set(0,-.52,-.66),l.rotation.x=-.32,s.add(l),this.canvas=document.createElement("canvas"),this.canvas.width=Ru*ma,this.canvas.height=Fi*ma,this.ctx=this.canvas.getContext("2d"),this.texture=new Uc(this.canvas),this.texture.colorSpace=Ve;const c=new Kt(new tr(1.2,.375),new Jn({map:this.texture,toneMapped:!1}));c.position.set(0,-.515,-.615),c.rotation.x=-.32,s.add(c);const h=new Kt(new He(1.2,.04,1.6),e);h.position.set(0,-1,-.25),s.add(h);const u=new Kt(new He(1.24,.34,.06),t);u.position.set(0,-.85,-.74),s.add(u);for(const D of[-1,1]){const R=new Kt(new He(.04,.62,1.9),t);R.position.set(D*.63,-.7,-.2),s.add(R);const E=new Kt(new He(.2,.1,.85),t);E.position.set(D*.52,-.74,-.08),s.add(E);const C=new Kt(new He(.06,.05,1.9),i);C.position.set(D*.62,-.38,-.2),s.add(C)}const d=new Kt(new Va(.66,.016,6,40,Math.PI),i);d.scale.set(1,1.15,1),d.position.set(0,-.38,-1.05),s.add(d);const f=new Kt(new Va(.64,.035,6,40,Math.PI),i);f.scale.set(1,1.1,1),f.position.set(0,-.38,.55),s.add(f);const v=new Kt(new He(.34,.3,.1),e);v.position.set(0,.02,.32),s.add(v);const _=new Kt(new Si(.06,.08,.05,10),e);_.position.set(0,-.96,-.32),s.add(_);const m=new Kt(new Si(.014,.016,.34,8),i);m.position.y=.17;const p=new Kt(new Si(.024,.028,.11,10),r);p.position.set(0,.38,.01),p.rotation.x=.25,this.stick.add(m,p),this.stick.position.set(0,-.95,-.32),s.add(this.stick);const A=new Kt(new He(.05,.02,.36),e);A.position.set(-.5,-.685,-.2),s.add(A);const b=new Kt(new He(.025,.08,.025),i);b.position.y=.04;const M=new Kt(new He(.045,.035,.055),r);M.position.y=.09,this.throttleLever.add(b,M),this.throttleLever.position.set(-.5,-.68,-.1),s.add(this.throttleLever)}update(t,e){this.stick.rotation.set(t.stick.pitch*.28,0,-t.stick.roll*.3),this.throttleLever.position.z=-.1-Math.max(0,Math.min(1,t.throttle))*.28,this.sinceDraw+=e,this.sinceDraw>=Yy&&this.ctx&&(this.sinceDraw=0,this.draw(this.ctx,t),this.texture.needsUpdate=!0)}draw(t,e){t.setTransform(ma,0,0,ma,0,0),t.fillStyle="#050a08",t.fillRect(0,0,Ru,Fi),t.lineWidth=2,t.font="600 22px ui-monospace, Menlo, Consolas, monospace",t.textBaseline="middle";const i=170,r=170,s=140;t.strokeStyle=vn;for(const h of[.5,1])t.beginPath(),t.arc(i,r,s*h,0,Math.PI*2),t.stroke();t.fillStyle=vn,t.fillText(`${e.pictureRangeKm} KM`,i+s-60,r-s+34),t.strokeStyle=Vn,t.beginPath(),t.moveTo(i,r-12),t.lineTo(i-9,r+9),t.lineTo(i+9,r+9),t.closePath(),t.stroke();for(const h of e.picture){const u=i+h.x*s,d=r-h.y*s;h.kind==="enemy"?(t.strokeStyle=h.level==="weapons"?os:Yo,t.setLineDash(h.level==="suspected"?[4,4]:[]),t.beginPath(),h.level==="suspected"?t.arc(u,d,14,0,Math.PI*2):(t.moveTo(u,d-10),t.lineTo(u+10,d),t.lineTo(u,d+10),t.lineTo(u-10,d),t.closePath()),t.stroke(),t.setLineDash([])):h.kind==="drone"?(t.strokeStyle=Cu,t.strokeRect(u-6,d-6,12,12)):(t.fillStyle=h.kind==="missile-in"?os:Vn,t.beginPath(),t.arc(u,d,5,0,Math.PI*2),t.fill())}t.fillStyle=e.radarOn?Vn:vn,t.fillText(`RDR ${e.radarOn?"ON":"OFF"}`,20,48),t.fillStyle=Vn,t.fillText(`${e.track}${e.rangeKm!==null?` ${e.rangeKm.toFixed(1)}`:""}`,20,Fi-22);const a=370;t.strokeStyle=vn,t.strokeRect(a,14,290,Fi-28),t.fillStyle=Vn,[["GUN",String(e.gun)],["MSL IR",String(e.msl)],["MRM",String(e.mrm)],["FLARE",String(e.flr)],["CHAFF",String(e.chf)]].forEach(([h,u],d)=>{t.fillStyle=vn,t.fillText(h,a+18,48+d*38),t.fillStyle=Number(u)===0?os:Vn,t.fillText(u,a+190,48+d*38)}),t.fillStyle=vn,t.fillText("AIRFRAME",a+18,238),t.strokeStyle=vn,t.strokeRect(a+150,226,120,22),t.fillStyle=e.health>40?Vn:os,t.fillRect(a+152,228,116*Math.max(0,e.health)/100,18),e.wingmen&&(t.fillStyle=Cu,t.font="600 18px ui-monospace, Menlo, Consolas, monospace",t.fillText(e.wingmen,a+18,Fi-34),t.font="600 22px ui-monospace, Menlo, Consolas, monospace");const l=690;t.strokeStyle=vn,t.strokeRect(l,14,320,Fi-28),[["SPD KT",String(Math.round(e.speedKt))],["ALT FT",Math.round(e.altFt).toLocaleString("en-US")],["G",e.g.toFixed(1)],["AOA",`${Math.round(e.alphaDeg)}°`]].forEach(([h,u],d)=>{t.fillStyle=vn,t.fillText(h,l+18,48+d*38),t.fillStyle=Vn,t.fillText(u,l+170,48+d*38)}),t.fillStyle=vn,t.fillText("THR",l+18,200),t.strokeStyle=vn,t.strokeRect(l+100,188,200,22),t.fillStyle=e.throttle>.95?Yo:Vn,t.fillRect(l+102,190,196*Math.max(0,Math.min(1,e.throttle)),18),e.alert&&(t.fillStyle=e.alert==="SPIKE"?Yo:os,t.font="700 28px ui-monospace, Menlo, Consolas, monospace",t.fillText(e.alert,l+18,Fi-40))}}class jy{renderer;scene=new hy;camera=new ln(72,1,.05,6e4);sea;bogey;bogeyPos=new F;airframe=new Mn;head=new Mn;eye=new F;basis=new de;tmpA=new F;tmpB=new F;tmpC=new F;pathDir=new F(0,0,-1);missileMeshes=[];cockpit=new Ky;flareMeshes=[];droneMeshes=[];flareGeo=new Tr(1,0);blast=new Kt(new Tr(1,1),new Jn({color:16752704,transparent:!0,opacity:.9}));blastAge=0;hemi;sun;qualityCap=1.5;renderScale=1;constructor(t,e=!0){this.renderer=new cy({canvas:t,antialias:e,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));const i=new Zt(9418976);this.scene.background=i,this.scene.fog=new za(i,4e3,38e3),this.hemi=new Wy(14675711,2768984,1.4),this.scene.add(this.hemi);const r=new $y(16773853,1.6);this.sun=r,r.position.set(-1,2,-1.5),this.scene.add(r),this.sea=new Kt(new tr(12e4,12e4),new Yn({color:2051955})),this.sea.rotation.x=-Math.PI/2,this.scene.add(this.sea),this.addIslands(),this.addClouds(),this.blast.visible=!1,this.scene.add(this.blast),this.bogey=this.makeJet(7040886),this.scene.add(this.bogey),this.head.add(this.camera),this.airframe.add(this.cockpit.group,this.head),this.scene.add(this.airframe)}setNight(t){const e=new Zt(t?726052:9418976);this.scene.background=e,this.scene.fog instanceof za&&(this.scene.fog.color=e,this.scene.fog.far=t?16e3:38e3,this.scene.fog.near=t?1500:4e3),this.hemi.intensity=t?.35:1.4,this.sun.intensity=t?.25:1.6}setQuality(t){this.qualityCap=t==="low"?1:t==="medium"?1.5:2,this.applyPixelRatio()}setRenderScale(t){this.renderScale=t,this.applyPixelRatio()}applyPixelRatio(){this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,this.qualityCap)*this.renderScale)}resize(t,e){this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.fov=t<e?90:72,this.camera.updateProjectionMatrix()}update(t){this.airframe.position.set(t.x,t.y+1.2,t.z),this.eye.copy(this.airframe.position);const e=xi(t);this.basis.makeBasis(this.tmpA.set(e.right.x,e.right.y,e.right.z),this.tmpB.set(e.up.x,e.up.y,e.up.z),this.tmpC.set(-e.forward.x,-e.forward.y,-e.forward.z)),this.airframe.quaternion.setFromRotationMatrix(this.basis),this.pathDir.set(t.fx,t.fy,t.fz),this.sea.position.set(Math.round(t.x/1e3)*1e3,0,Math.round(t.z/1e3)*1e3)}setBogey(t){this.bogeyPos.set(t.x,t.y,t.z),this.bogey.position.copy(this.bogeyPos);const e=xi(t);this.basis.makeBasis(this.tmpA.set(e.right.x,e.right.y,e.right.z),this.tmpB.set(e.up.x,e.up.y,e.up.z),this.tmpC.set(-e.forward.x,-e.forward.y,-e.forward.z)),this.bogey.quaternion.setFromRotationMatrix(this.basis)}setHead(t,e=0,i={yaw:0,pitch:0}){this.head.position.set(0,-e,0),this.head.rotation.set(t.pitch+i.pitch,-(t.yaw+i.yaw),0,"YXZ"),this.airframe.updateMatrixWorld(!0)}viewDirection(){return this.camera.getWorldDirection(this.tmpA),{x:this.tmpA.x,y:this.tmpA.y,z:this.tmpA.z}}bogeyDirection(t){return this.tmpA.copy(this.bogeyPos).sub(this.eye).normalize(),t.x=this.tmpA.x,t.y=this.tmpA.y,t.z=this.tmpA.z,t}render(){this.renderer.render(this.scene,this.camera)}stats(){const t=this.renderer.info.render;return{calls:t.calls,triangles:t.triangles,pixelRatio:this.renderer.getPixelRatio(),renderScale:this.renderScale}}pathOnScreen(t,e){return this.dirOnScreen(this.pathDir,t,e)}dirOnScreen(t,e,i){return this.tmpA.set(t.x,t.y,t.z).multiplyScalar(1e3).add(this.eye).project(this.camera),this.tmpA.z>1?null:{x:(this.tmpA.x+1)/2*e,y:(1-this.tmpA.y)/2*i}}edgeArrow(t,e,i){const r=this.dirOnScreen(t,e,i);if(r&&r.x>0&&r.x<e&&r.y>0&&r.y<i)return null;this.tmpB.set(t.x,t.y,t.z).transformDirection(this.camera.matrixWorldInverse);const s=Math.atan2(-this.tmpB.y,this.tmpB.x);return{x:e/2+Math.cos(s)*e*.42,y:i/2+Math.sin(s)*i*.4,angle:s}}setMissiles(t){for(;this.missileMeshes.length<t.length;){const e=this.makeMissile();this.missileMeshes.push(e),this.scene.add(e)}this.missileMeshes.forEach((e,i)=>{const r=t[i];e.visible=!!r,r&&(e.position.set(r.x,r.y,r.z),this.tmpA.set(r.x+r.vx,r.y+r.vy,r.z+r.vz),e.lookAt(this.tmpA))})}setDrones(t){for(;this.droneMeshes.length<t.length;){const e=this.makeJet(5995161);e.scale.setScalar(2),this.droneMeshes.push(e),this.scene.add(e)}this.droneMeshes.forEach((e,i)=>{const r=t[i];if(e.visible=!!r,!r)return;const s=r.state;this.tintJet(e,r.jet?7040886:r.enemy?4869458:5995161),e.scale.setScalar(r.jet?3:2),e.position.set(s.x,s.y,s.z);const a=xi(s);this.basis.makeBasis(this.tmpA.set(a.right.x,a.right.y,a.right.z),this.tmpB.set(a.up.x,a.up.y,a.up.z),this.tmpC.set(-a.forward.x,-a.forward.y,-a.forward.z)),e.quaternion.setFromRotationMatrix(this.basis)})}tintJet(t,e){t.traverse(i=>{const r=i.material;r&&"color"in r&&r.userData.tint!==void 0&&r.userData.tint!==e&&(r.color.setHex(e),r.userData.tint=e)})}setFlares(t){for(;this.flareMeshes.length<t.length;){const e=new Kt(this.flareGeo,new Jn({color:16773560,transparent:!0}));this.flareMeshes.push(e),this.scene.add(e)}this.flareMeshes.forEach((e,i)=>{const r=t[i];e.visible=!!r,r&&(e.position.set(r.x,r.y,r.z),e.scale.setScalar(6+r.age*4),e.material.opacity=Math.max(0,1-r.age/3))})}explode(t){this.blast.position.set(t.x,t.y,t.z),this.blast.visible=!0,this.blastAge=0}setBogeyVisible(t){this.bogey.visible=t}tickEffects(t){if(!this.blast.visible)return;this.blastAge+=t;const e=this.blastAge/1.2;this.blast.scale.setScalar(10+e*60),this.blast.material.opacity=Math.max(0,.95*(1-e)),e>=1&&(this.blast.visible=!1)}pointOnScreen(t,e,i,r=0){const s=this.tmpB.set(t.x,t.y,t.z).distanceTo(this.eye);if(this.tmpB.project(this.camera),this.tmpB.z>1)return null;const a=i/2/Math.tan(this.camera.fov*Math.PI/360);return{x:(this.tmpB.x+1)/2*e,y:(1-this.tmpB.y)/2*i,dist:s,radiusPx:r/Math.max(s,1)*a}}directionTo(t){return this.tmpA.set(t.x,t.y,t.z).sub(this.eye).normalize(),{x:this.tmpA.x,y:this.tmpA.y,z:this.tmpA.z}}bogeyOnScreen(t,e){const i=this.tmpB.copy(this.bogeyPos).project(this.camera);return i.z>1?null:{x:(i.x+1)/2*t,y:(1-i.y)/2*e,dist:this.bogeyPos.distanceTo(this.eye)}}addIslands(){const t=new Yn({color:6122314,flatShading:!0}),e=new Yn({color:13220234,flatShading:!0});let i=7;const r=()=>(i=i*16807%2147483647)/2147483647,s=[],a=[],o=new de,l=new de;for(let c=0;c<70;c++){const h=400+r()*2600,u=h*(.25+r()*.5),d=new Ha(h,u,7).applyMatrix4(l.makeTranslation(0,u/2,0)),f=new Si(h*1.15,h*1.2,8,9),v=(r()-.5)*9e4,_=(r()-.5)*9e4;o.makeRotationY(r()*Math.PI).setPosition(v,0,_),s.push(d.applyMatrix4(o)),a.push(f.applyMatrix4(o))}this.scene.add(new Kt($o(s),t),new Kt($o(a),e)),s.concat(a).forEach(c=>c.dispose())}addClouds(){const t=new Yn({color:16777215,transparent:!0,opacity:.85,flatShading:!0});let e=99;const i=()=>(e=e*16807%2147483647)/2147483647,r=[],s=new de,a=new de;for(let o=0;o<60;o++){const l=[];for(let d=0;d<4;d++)l.push({r:300+i()*500,x:(i()-.5)*1200,y:(i()-.5)*150,z:(i()-.5)*600});const c=(i()-.5)*7e4,h=1800+i()*3500,u=(i()-.5)*7e4;for(const d of l){const f=new Tr(d.r,0);f.applyMatrix4(a.makeScale(1,.45,1)),f.applyMatrix4(s.makeTranslation(c+d.x,h+d.y,u+d.z)),r.push(f)}}this.scene.add(new Kt($o(r),t)),r.forEach(o=>o.dispose())}makeMissile(){const t=new Mn,e=new Kt(new Si(.15,.15,3,6),new Jn({color:15921906}));e.rotation.x=Math.PI/2,t.add(e);const i=new Kt(new Tr(.6,0),new Jn({color:16765562}));return i.position.z=-1.8,t.add(i),t.scale.setScalar(4),t}makeJet(t){const e=new Mn,i=new Yn({color:t,flatShading:!0});i.userData.tint=t;const r=new kc;r.moveTo(0,-9),r.lineTo(7,5),r.lineTo(3,4),r.lineTo(0,6),r.lineTo(-3,4),r.lineTo(-7,5),r.closePath();const s=new Kt(new io(r,{depth:.8,bevelEnabled:!1}),i);s.rotation.x=Math.PI/2,s.position.y=.8,e.add(s);const a=new Kt(new Ha(1.2,14,6),i);return a.rotation.x=-Math.PI/2,a.position.set(0,.8,-1),e.add(a),e.scale.setScalar(3),e}}const ze=768,ls=384,Pu=.1,ga=400,nn="#7dffb0",cs="#ff6a5a";class Zd{constructor(t){this.world=t,this.hudCanvas.width=ze,this.hudCanvas.height=ls,this.hudTex=new Uc(this.hudCanvas),this.hudTex.colorSpace=Ve,this.hudPanel=new Kt(new tr(.8,.4),va(new Jn({map:this.hudTex,transparent:!0}))),this.hudPanel.position.set(0,-.06,-1.25),this.hudPanel.renderOrder=20,this.hudPanel.visible=!1,t.airframe.add(this.hudPanel),this.markerTex={ring:_a("ring"),box:_a("box"),diamond:_a("diamond")},this.marker=new xu(va(new ic({map:this.markerTex.box,transparent:!0}))),this.pipper=new xu(va(new ic({map:_a("pipper"),color:nn,transparent:!0})));for(const e of[this.marker,this.pipper])e.renderOrder=21,e.visible=!1,t.scene.add(e);this.fade=new Kt(new Bc(.2,16,8),va(new Jn({color:0,transparent:!0,opacity:0,side:qe}))),this.fade.renderOrder=30,this.fade.visible=!1,t.camera.add(this.fade)}onEnd=()=>{};onVisible=()=>{};session=null;hudCanvas=document.createElement("canvas");hudTex;hudPanel;marker;pipper;fade;markerTex;since=Pu;hitFlash=0;tmp=new F;static async supported(){try{return!!await navigator.xr?.isSessionSupported("immersive-vr")}catch{return!1}}get presenting(){return this.session!==null}async enter(t){if(this.session||!navigator.xr)return!!this.session;try{const e=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local"]}),i=this.world.renderer;return i.xr.enabled=!0,i.xr.setReferenceSpaceType("local"),i.xr.setFramebufferScaleFactor(t?.8:1),await i.xr.setSession(e),i.xr.setFoveation(1),this.session=e,e.addEventListener("visibilitychange",()=>this.onVisible(e.visibilityState==="visible")),e.addEventListener("end",()=>{this.session=null,i.xr.enabled=!1,this.show(!1),this.onEnd()}),this.show(!0),!0}catch{return!1}}exit(){this.session?.end().catch(()=>{})}pads(){let t=null,e=null;const i=this.world.renderer.xr.getFrame(),r=this.world.renderer.xr.getReferenceSpace();for(const s of this.session?.inputSources??[]){if(!s.gamepad)continue;const a=i&&r&&s.gripSpace?i.getPose(s.gripSpace,r):null,o={axes:s.gamepad.axes,buttons:s.gamepad.buttons,orientation:a?a.transform.orientation:null};s.handedness==="left"?t=o:s.handedness==="right"&&(e=o)}return{left:t,right:e}}pulse(t,e,i){for(const r of this.session?.inputSources??[]){if(r.handedness!==t||!r.gamepad)continue;r.gamepad.hapticActuators?.[0]?.pulse?.(e,i)?.catch?.(()=>{})}}show(t){this.hudPanel.visible=t,this.fade.visible=t,t||(this.marker.visible=this.pipper.visible=!1)}update(t,e){if(!this.session)return;const i=this.world.eye,r=t.marker;if(this.marker.visible=!!r&&!t.result,r){const l=r.level==="weapons"&&t.seeker==="locked"?this.markerTex.diamond:r.level==="suspected"?this.markerTex.ring:this.markerTex.box,c=this.marker.material;c.map!==l&&(c.map=l,c.needsUpdate=!0),c.color.set(r.level==="weapons"?cs:nn),this.marker.position.copy(i).add(this.tmp.set(r.dir.x,r.dir.y,r.dir.z).multiplyScalar(ga));const h=r.level==="suspected"?Math.max(.05,r.spreadRad*2):.045;this.marker.scale.setScalar(2*ga*Math.tan(h/2))}const s=t.pipper;this.pipper.visible=!!s&&!t.result,s&&(this.pipper.position.copy(i).add(this.tmp.set(s.x,s.y,s.z).multiplyScalar(ga)),this.pipper.scale.setScalar(2*ga*Math.tan(.02)));const a=t.vision,o=this.fade.material;o.color.setRGB(a.red*.5,0,0),o.opacity=Math.min(1,Math.max(a.black,a.grey*.45,a.red*.5)),t.hit&&(this.hitFlash=.25),this.hitFlash=Math.max(0,this.hitFlash-e),this.since+=e,(this.since>=Pu||t.hit)&&(this.since=0,this.draw(t),this.hudTex.needsUpdate=!0)}draw(t){const e=this.hudCanvas.getContext("2d");if(!e)return;e.clearRect(0,0,ze,ls),e.textBaseline="middle",e.lineWidth=3,e.shadowColor="rgba(0,0,0,0.85)",e.shadowBlur=6;const i=(r,s,a,o,l=nn,c="left")=>{e.font=`bold ${o}px ui-monospace, monospace`,e.fillStyle=l,e.textAlign=c,e.fillText(r,s,a)};if(t.result){i(t.result.title,ze/2,150,84,t.result.win?nn:cs,"center"),i(t.result.hint,ze/2,250,32,nn,"center");return}i(`${Math.round(t.speedKt)}`,40,60,52),i("KT",40,102,26),i(`${t.g.toFixed(1)} G`,40,160,36,t.g>7?cs:nn),i(`AOA ${Math.round(t.alphaDeg)}`,40,205,30),i(`THR ${Math.round(t.throttle*100)}`,40,245,30),i(`${Math.round(t.altFt)}`,ze-40,60,52,nn,"right"),i("FT",ze-40,102,26,nn,"right"),i(t.radarOn?"RDR ON":"RDR OFF",ze-40,160,30,nn,"right"),i(t.rangeKm!==null?`${t.track} ${t.rangeKm.toFixed(1)} KM`:t.track,ze-40,205,30,nn,"right"),t.mrmInRange&&i(t.inNez?"MRM NEZ":"MRM RNG",ze-40,245,30,nn,"right"),t.alert&&i(t.alert,ze/2,60,46,t.alert==="SPIKE"?"#ffd166":cs,"center"),t.seeker!=="none"&&i(t.seeker==="locked"?"LOCK":"SEEK",ze/2,120,34,t.seeker==="locked"?cs:nn,"center"),this.hitFlash>0&&i("HIT",ze/2,180,40,"#ffd166","center"),t.grabbing&&i("STICK",40,290,26),t.wingmen&&i(t.wingmen,ze/2,ls-82,28,"#9fd8ff","center"),t.lesson&&i(t.lesson.length>44?`${t.lesson.slice(0,43)}…`:t.lesson,ze/2,ls-125,26,"#ffd166","center"),i(`GUN ${t.gun}   MSL ${t.msl}   MRM ${t.mrm}   CM ${t.cm}`,ze/2,ls-40,30,nn,"center")}}function va(n){return n.depthTest=!1,n.depthWrite=!1,n.fog=!1,n}function _a(n){const e=document.createElement("canvas");e.width=e.height=128;const i=e.getContext("2d");i&&(i.strokeStyle="#ffffff",i.lineWidth=8,i.beginPath(),n==="ring"?(i.setLineDash([14,10]),i.arc(128/2,128/2,128/2-8,0,Math.PI*2)):n==="box"?i.rect(10,10,108,108):n==="diamond"?(i.moveTo(128/2,6),i.lineTo(122,128/2),i.lineTo(128/2,122),i.lineTo(6,128/2),i.closePath()):(i.arc(128/2,128/2,128/2-10,0,Math.PI*2),i.moveTo(128/2+6,128/2),i.arc(128/2,128/2,6,0,Math.PI*2)),i.stroke());const r=new Uc(e);return r.colorSpace=Ve,r}const Lu=0,Jy=1,Du=3,Iu=4,Uu=5,Nu=2,Ko=3,Zy=.15,jo={fullTilt:25*Math.PI/180,deadzone:.06},Qy=.5,tM=.7,Ou=.3,oc=(n,t=Zy)=>Math.abs(n)<t?0:(n-Math.sign(n)*t)/(1-t),Wn=(n,t)=>!!n?.buttons[t]?.pressed,xa=(n,t)=>oc(n?.axes[t]??0),lc=n=>Math.max(-1,Math.min(1,n));function eM(n,t){const e=2*(n.y*t.z-n.z*t.y),i=2*(n.z*t.x-n.x*t.z),r=2*(n.x*t.y-n.y*t.x);return{x:t.x+n.w*e+(n.y*r-n.z*i),y:t.y+n.w*i+(n.z*e-n.x*r),z:t.z+n.w*r+(n.x*i-n.y*e)}}function nM(n,t){return{w:n.w*t.w-n.x*t.x-n.y*t.y-n.z*t.z,x:n.w*t.x+n.x*t.w+n.y*t.z-n.z*t.y,y:n.w*t.y-n.x*t.z+n.y*t.w+n.z*t.x,z:n.w*t.z+n.x*t.y-n.y*t.x+n.z*t.w}}const iM=n=>({x:-n.x,y:-n.y,z:-n.z,w:n.w});function rM(n,t){const e=eM(nM(t,iM(n)),{x:0,y:1,z:0}),i=Math.sin(jo.fullTilt);return{pitch:oc(lc(e.z/i),jo.deadzone),roll:oc(lc(e.x/i),jo.deadzone)}}class sM{was=new Set;grabAt=null;bHeld=0;bLongDone=!1;flick=0;read(t,e,i=0){const r=new Set,s=(m,p)=>(p&&r.add(m),p&&!this.was.has(m)),a=Wn(e,Jy),o=e?.orientation??null;a?!this.grabAt&&o&&(this.grabAt=o):this.grabAt=null;const l=a&&!!this.grabAt,c=l&&o&&this.grabAt?rM(this.grabAt,o):{pitch:0,roll:0},h=e?.axes[Nu]??0;let u=!1,d=!1;l?this.flick===0&&Math.abs(h)>tM?(this.flick=Math.sign(h),u=h>0,d=h<0):Math.abs(h)<Ou&&(this.flick=0):this.flick=Math.abs(h)>Ou?Math.sign(h):0;let f=!1,v=!1;Wn(e,Uu)?(this.bHeld+=Math.max(i,1e-6),!this.bLongDone&&this.bHeld>=Qy&&(v=this.bLongDone=!0)):(f=this.bHeld>0&&!this.bLongDone,this.bHeld=0,this.bLongDone=!1);const _={pitch:l?c.pitch:xa(e,Ko),roll:l?c.roll:xa(e,Nu),throttleRate:lc(0-xa(t,Ko)-(l?xa(e,Ko):0)),gun:Wn(e,Lu),flare:Wn(t,Lu)||Wn(e,Du),missile:s("rA",Wn(e,Iu)),radarMissile:f,radarToggle:s("lX",Wn(t,Iu))||v,nextOrder:s("lY",Wn(t,Uu))||u,prevOrder:d,weaponsToggle:s("lStick",Wn(t,Du)),grabbing:l,confirm:!1,back:!1};return _.confirm=_.missile,_.back=_.radarMissile,this.was=r,_}}const $i=["attack","screen","scout","decoy","rejoin"],aM=n=>$i[($i.indexOf(n)+1)%$i.length],oM=n=>{const t=$i.indexOf(n);return $i[(Math.max(0,t)+$i.length-1)%$i.length]},lM=1.94384,cM=3.28084,hM={assisted:"ASSIST",standard:"STD",manual:"MANUAL"};class uM{speed=fe("hud-speed");alt=fe("hud-alt");g=fe("hud-g");hdg=fe("hud-hdg");thr=fe("hud-thr");box=fe("hud-box");fpm=fe("hud-fpm");aoa=fe("hud-aoa");mode=fe("hud-assist");warn=fe("hud-warn");padlockLabel=fe("hud-padlock");pipper=fe("hud-pipper");weapons=fe("hud-weapons");hp=fe("hud-hp");mwarn=fe("hud-mwarn");aimMark=fe("hud-aim");contactMark=fe("hud-contact");sensorLine=fe("hud-sensors");zone=fe("hud-zone");spike=fe("hud-spike");wingLine=fe("hud-wingmen");droneMarks=[fe("hud-drone1"),fe("hud-drone2"),fe("hud-drone3")];arrow=fe("hud-arrow");vignette=fe("vignette");blackout=fe("blackout");glocLabel=fe("gloc-label");hitFlash=0;damage=0;reducedMotion=!1;update(t,e){const i=t.flight;if(this.speed.textContent=`${Math.round(i.speed*lM)}`,this.alt.textContent=`${Math.round(i.y*cM).toLocaleString("en-US")}`,this.g.textContent=`${i.gLoad.toFixed(1)} G`,this.hdg.textContent=String(Math.round(Xf(i).heading*180/Math.PI)%360).padStart(3,"0"),this.thr.textContent=t.throttle>.95?"AB":`${Math.round(t.throttle*100)}%`,this.aoa.textContent=`α ${Math.round(i.alpha*180/Math.PI)}°`,this.mode.textContent=hM[t.assist],this.warn.hidden=!i.stalled&&!t.vision.warning,this.warn.textContent=i.stalled?"STALL":"G-LOC RISK",this.padlockLabel.hidden=t.padlock==="off",this.padlockLabel.classList.toggle("out",t.padlock==="out"),this.padlockLabel.textContent=t.padlock==="out"?"PADLOCK · TARGET OUT OF VIEW":"PADLOCK",this.weapons.textContent=`GUN ${t.ammo} · MSL ${t.missiles} · MRM ${t.radarMissiles} · FLR ${t.flares} · CHF ${t.chaff}${t.seeker==="locked"?" · LOCK":""}`,this.hp.textContent=`HP ${Math.ceil(t.health)}`,this.hp.classList.toggle("low",t.health<=40),this.mwarn.hidden=!t.missileWarning,ya(this.fpm,t.fpm),ya(this.pipper,t.pipper),ya(this.aimMark,t.aim),t.contact){this.contactMark.hidden=!1;const c=Math.max(18,Math.min(220,t.contact.radiusPx));this.contactMark.style.width=this.contactMark.style.height=`${2*c}px`,this.contactMark.style.transform=`translate(${t.contact.x-c}px, ${t.contact.y-c}px)`}else this.contactMark.hidden=!0;const r=(t.targetIsDrone&&t.track!=="none"?`${Np.toUpperCase()} `:"")+{none:"NO CONTACT",suspected:"SUSP",tracked:"TRK",weapons:"WPN"}[t.track],s=t.trackRange!==null&&t.track!=="none"?` · ${(t.trackRange/1e3).toFixed(1)} km`:"";this.sensorLine.textContent=`RDR ${t.radarOn?"ON":"OFF"} · ${r}${s}${t.mrmInRange?" · MRM RNG":""}${t.enemiesLeft!=null?` · ${t.enemiesLeft} JETS LEFT`:""}`,this.sensorLine.classList.toggle("shoot",t.mrmInRange),this.spike.hidden=!t.spiked;const a=t.zone;if(this.zone.hidden=!a,a){const c=a.rmax*1.3,h=v=>`${Math.max(0,Math.min(100,v/c*100))}%`,[u,d,f]=Array.from(this.zone.children);u.style.bottom="0",u.style.height=h(a.rmax),d.style.bottom="0",d.style.height=h(a.nez),f.style.bottom=h(a.range),this.zone.classList.toggle("in-nez",a.range<=a.nez)}if(t.drones?(this.wingLine.hidden=!1,this.wingLine.textContent=t.drones.alive>0?`${fh.toUpperCase()} ×${t.drones.alive} · ${t.drones.order.toUpperCase()} · ${t.drones.weaponsFree?"WPN FREE":"WPN HOLD"}`:`${fh.toUpperCase()} LOST`,this.droneMarks.forEach((c,h)=>ya(c,t.drones?.marks[h]??null))):(this.wingLine.hidden=!0,this.droneMarks.forEach(c=>c.hidden=!0)),t.threatArrow?(this.arrow.hidden=!1,this.arrow.style.transform=`translate(${t.threatArrow.x}px, ${t.threatArrow.y}px) rotate(${t.threatArrow.angle}rad)`):this.arrow.hidden=!0,t.scoredHit?this.hitFlash=6:this.hitFlash>0&&(this.hitFlash-=1),t.bogey){this.box.hidden=!1,this.box.style.transform=`translate(${t.bogey.x-18}px, ${t.bogey.y-18}px)`;const c=t.bogey.health<100?` · ${Math.ceil(t.bogey.health)}%`:"";this.box.dataset.dist=`${(t.bogey.dist/1852).toFixed(1)} nm${c}`}else this.box.hidden=!0;this.box.classList.toggle("locked",t.padlock==="locked"),this.box.classList.toggle("tracking",t.seeker==="tracking"),this.box.classList.toggle("msl-lock",t.seeker==="locked"),this.box.classList.toggle("hit",this.hitFlash>0),t.tookHit?this.damage=1:this.damage=Math.max(0,this.damage-e*2.5);const o=t.vision,l=this.reducedMotion?.5:1;this.vignette.style.setProperty("--grey",String(o.grey*l)),this.vignette.style.setProperty("--tunnel",String(o.tunnel*l)),this.vignette.style.setProperty("--red",String(Math.max(o.red,this.damage*(this.reducedMotion?.4:.8)))),this.blackout.style.setProperty("--black",String(o.black)),this.glocLabel.hidden=o.black<1}}function ya(n,t){t?(n.hidden=!1,n.style.transform=`translate(${t.x}px, ${t.y}px)`):n.hidden=!0}function fe(n){const t=document.getElementById(n);if(!t)throw new Error(`#${n} missing`);return t}const Fu=.005,ku=.0025,Bu=2.5;class dM{constructor(t,e,i,r,s,a,o,l,c,h){this.stickEl=t,this.knobEl=e,this.throttleEl=i,window.addEventListener("keydown",_=>{_.code==="KeyR"&&!_.repeat&&(this.missileQueued=!0),_.code==="KeyV"&&!_.repeat&&(this.radarOn=!this.radarOn),_.code==="KeyT"&&!_.repeat&&(this.mrmQueued=!0);const m={Digit4:"attack",Digit5:"screen",Digit6:"scout",Digit7:"decoy",Digit8:"rejoin"}[_.code];m&&!_.repeat&&(this.orderQueued=m),_.code==="Digit9"&&!_.repeat&&(this.weaponsToggleQueued=!0),this.keys.add(_.code),(_.code.startsWith("Arrow")||_.code==="Space")&&_.preventDefault()}),window.addEventListener("keyup",_=>this.keys.delete(_.code)),window.addEventListener("blur",()=>this.keys.clear()),t.addEventListener("pointerdown",_=>{this.stick={active:!0,id:_.pointerId,x0:_.clientX,y0:_.clientY,dx:0,dy:0},t.setPointerCapture(_.pointerId)}),t.addEventListener("pointermove",_=>{if(!this.stick.active||_.pointerId!==this.stick.id)return;const m=60;this.stick.dx=Math.max(-1,Math.min(1,(_.clientX-this.stick.x0)/m)),this.stick.dy=Math.max(-1,Math.min(1,(_.clientY-this.stick.y0)/m)),e.style.transform=`translate(${this.stick.dx*40}px, ${this.stick.dy*40}px)`});const u=()=>{this.stick={active:!1,id:-1,x0:0,y0:0,dx:0,dy:0},e.style.transform=""};t.addEventListener("pointerup",u),t.addEventListener("pointercancel",u),i.addEventListener("input",()=>this.state.throttle=Number(i.value)/100),window.addEventListener("pointermove",_=>{!this.mouseAim||_.pointerType!=="mouse"||_.altKey||(this.aimMove.yaw+=_.movementX*ku,this.aimMove.pitch-=_.movementY*ku)}),r.addEventListener("contextmenu",_=>_.preventDefault()),r.addEventListener("pointerdown",_=>{if(this.mouseAim&&_.pointerType==="mouse"&&!_.altKey){_.button===0&&(this.mouseGun=!0),_.button===2&&(this.missileQueued=!0),document.pointerLockElement!==r&&r.requestPointerLock?.()?.catch?.(()=>{});return}this.lookPointer.id===-1&&(this.lookPointer={id:_.pointerId,x:_.clientX,y:_.clientY},r.setPointerCapture(_.pointerId))}),r.addEventListener("pointermove",_=>{_.pointerId===this.lookPointer.id&&(this.look.yaw+=(_.clientX-this.lookPointer.x)*Fu,this.look.pitch-=(_.clientY-this.lookPointer.y)*Fu,this.lookPointer.x=_.clientX,this.lookPointer.y=_.clientY)});const d=_=>{_.pointerType==="mouse"&&_.button===0&&(this.mouseGun=!1),_.pointerId===this.lookPointer.id&&(this.lookPointer={id:-1,x:0,y:0})};r.addEventListener("pointerup",d),r.addEventListener("pointercancel",d),a.addEventListener("pointerdown",_=>{_.preventDefault(),this.gunTouch=!0,a.setPointerCapture(_.pointerId)});const f=()=>this.gunTouch=!1;a.addEventListener("pointerup",f),a.addEventListener("pointercancel",f),h.addEventListener("pointerdown",_=>{_.preventDefault(),this.mrmQueued=!0}),c.addEventListener("pointerdown",_=>{_.preventDefault(),this.radarOn=!this.radarOn}),l.addEventListener("pointerdown",_=>{_.preventDefault(),this.flareTouch=!0,l.setPointerCapture(_.pointerId)});const v=()=>this.flareTouch=!1;l.addEventListener("pointerup",v),l.addEventListener("pointercancel",v),o.addEventListener("pointerdown",_=>{_.preventDefault(),this.missileQueued=!0}),s.addEventListener("pointerdown",_=>{_.preventDefault(),this.padlockLatched=!this.padlockLatched})}state={pitch:0,roll:0,throttle:.6};keys=new Set;stick={active:!1,id:-1,x0:0,y0:0,dx:0,dy:0};invertPitch=!1;sensitivity=1;padlockLatched=!1;look={yaw:0,pitch:0};lookPointer={id:-1,x:0,y:0};stickLooking=!1;padLocked=!1;gunTouch=!1;flareTouch=!1;padFlare=!1;padGun=!1;missileQueued=!1;padMissileWas=!1;radarOn=!0;padRadarWas=!1;mrmQueued=!1;orderQueued=null;weaponsToggleQueued=!1;padDpadWas=[!1,!1,!1,!1,!1];padMrmWas=!1;mouseAim=!1;aimMove={yaw:0,pitch:0};mouseGun=!1;padFlying=!1;xr=null;get gun(){return this.keys.has("KeyF")||this.gunTouch||this.padGun||this.mouseGun||!!this.xr?.gun}get flare(){return this.keys.has("KeyC")||this.flareTouch||this.padFlare||!!this.xr?.flare}takeDroneOrder(){const t=this.orderQueued;return this.orderQueued=null,t}takeWeaponsToggle(){const t=this.weaponsToggleQueued;return this.weaponsToggleQueued=!1,t}queueOrder(t){t==="weapons"?this.weaponsToggleQueued=!0:this.orderQueued=t}takeRadarMissile(){const t=this.mrmQueued;return this.mrmQueued=!1,t}takeMissile(){const t=this.missileQueued;return this.missileQueued=!1,t}get padlock(){return this.keys.has("Space")||this.padlockLatched||this.padLocked}get looking(){return this.lookPointer.id!==-1||this.stickLooking}takeAim(){const t=this.aimMove;return this.aimMove={yaw:0,pitch:0},t}get manualActive(){const t=this.keys;return["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].some(i=>t.has(i))||this.stick.active||this.padFlying||!!this.xr&&(this.xr.pitch!==0||this.xr.roll!==0)}takeLook(){const t=this.look;return this.look={yaw:0,pitch:0},t}resetView(){this.padlockLatched=!1,this.radarOn=!0,this.mrmQueued=!1,this.missileQueued=!1,this.gunTouch=!1,this.flareTouch=!1,this.mouseGun=!1,this.aimMove={yaw:0,pitch:0},this.look={yaw:0,pitch:0},this.lookPointer={id:-1,x:0,y:0}}update(t,e=null){const i=this.keys;let r=(i.has("KeyS")||i.has("ArrowDown")?1:0)-(i.has("KeyW")||i.has("ArrowUp")?1:0),s=(i.has("KeyD")||i.has("ArrowRight")?1:0)-(i.has("KeyA")||i.has("ArrowLeft")?1:0);const a=(i.has("ShiftLeft")||i.has("ShiftRight")?1:0)-(i.has("ControlLeft")||i.has("ControlRight")?1:0);e&&(e.roll!==0||e.pitch!==0)&&(r=e.pitch,s=e.roll),this.stick.active&&(r=this.stick.dy,s=this.stick.dx);const o=navigator.getGamepads?.().find(h=>h&&h.connected);if(o||(this.padFlying=!1,this.stickLooking=!1,this.padLocked=!1,this.padGun=!1,this.padFlare=!1),o){const h=R=>Math.abs(R)<.12?0:R,u=h(o.axes[0]??0),d=h(o.axes[1]??0);this.padFlying=u!==0||d!==0,(u||d)&&(s=u,r=d);const f=h(o.axes[2]??0),v=h(o.axes[3]??0);this.stickLooking=f!==0||v!==0,this.look.yaw+=f*Bu*t,this.look.pitch-=v*Bu*t,this.padLocked=o.buttons[11]?.pressed??!1,this.padGun=o.buttons[0]?.pressed??!1,this.padFlare=o.buttons[3]?.pressed??!1;const _=o.buttons[2]?.pressed??!1;_&&!this.padRadarWas&&(this.radarOn=!this.radarOn),this.padRadarWas=_;const m=[12,13,14,15,8].map(R=>o.buttons[R]?.pressed??!1),p=["attack","rejoin","screen","scout"];m.forEach((R,E)=>{R&&!this.padDpadWas[E]&&(E<4?this.orderQueued=p[E]:this.weaponsToggleQueued=!0)}),this.padDpadWas=m;const A=o.buttons[5]?.pressed??!1;A&&!this.padMrmWas&&(this.mrmQueued=!0),this.padMrmWas=A;const b=o.buttons[1]?.pressed??!1;b&&!this.padMissileWas&&(this.missileQueued=!0),this.padMissileWas=b;const M=o.buttons[7]?.value??0,D=o.buttons[6]?.value??0;(M||D)&&(this.state.throttle=Math.max(0,Math.min(1,this.state.throttle+(M-D)*t*.6)))}const l=this.xr;l&&((l.pitch||l.roll)&&(r=l.pitch,s=l.roll),l.throttleRate&&(this.state.throttle=Math.max(0,Math.min(1,this.state.throttle+l.throttleRate*t*.5))),l.missile&&(this.missileQueued=!0),l.radarMissile&&(this.mrmQueued=!0),l.radarToggle&&(this.radarOn=!this.radarOn),l.weaponsToggle&&(this.weaponsToggleQueued=!0)),a&&(this.state.throttle=Math.max(0,Math.min(1,this.state.throttle+a*t*.5))),this.throttleEl.value=String(Math.round(this.state.throttle*100));const c=h=>Math.sign(h)*Math.abs(h)**1.5*this.sensitivity;return this.state.pitch=Math.max(-1,Math.min(1,c(r)*(this.invertPitch?-1:1))),this.state.roll=Math.max(-1,Math.min(1,c(s))),this.state}}class fM{ctx=null;master=null;suit=null;noise=null;nextBreath=0;exhale=!1;muted=!1;start(){try{if(!this.ctx){const t=window.AudioContext??window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.6,this.master.connect(this.ctx.destination),this.noise=this.makeNoise(this.ctx),this.suit=this.startSuitHiss(this.ctx,this.master,this.noise)}this.ctx.resume()}catch{this.ctx=null}}setMuted(t){this.muted=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?0:.6,this.ctx.currentTime,.05)}update(t,e,i){const r=this.ctx;if(!r||!this.master||!this.suit||!this.noise)return;const s=r.currentTime,a=i&&e,o=a?Math.min(1,Math.max(0,(t-3)/6)):0;if(this.suit.gain.setTargetAtTime(o*.35,s,.15),!a){this.nextBreath=s+.5;return}if(s<this.nextBreath)return;const l=Math.min(1,Math.max(0,(t-1.5)/7)),c=3.2-2.2*l;this.breath(r,this.master,this.noise,s,this.exhale,l),this.exhale=!this.exhale,this.nextBreath=s+c*(this.exhale?.45:.55)}breath(t,e,i,r,s,a){const o=t.createBufferSource();o.buffer=i;const l=t.createBiquadFilter();l.type="bandpass",l.frequency.value=s?700+a*300:1200+a*500,l.Q.value=1.2;const c=t.createGain(),h=.35+(1-a)*.45,u=.05+a*.25;c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(u,r+h*.3),c.gain.linearRampToValueAtTime(0,r+h),o.connect(l).connect(c).connect(e),o.start(r,Math.random()*1.5),o.stop(r+h+.05)}startSuitHiss(t,e,i){const r=t.createBufferSource();r.buffer=i,r.loop=!0;const s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=450;const a=t.createGain();return a.gain.value=0,r.connect(s).connect(a).connect(e),r.start(),a}makeNoise(t){const e=t.sampleRate*2,i=t.createBuffer(1,e,t.sampleRate),r=i.getChannelData(0);for(let s=0;s<e;s++)r[s]=Math.random()*2-1;return i}}const zu=n=>{const t=Math.hypot(n.x,n.y,n.z)||1;return{x:n.x/t,y:n.y/t,z:n.z/t}},pM=(n,t)=>({x:n.y*t.z-n.z*t.y,y:n.z*t.x-n.x*t.z,z:n.x*t.y-n.y*t.x}),Gu=(n,t)=>n.x*t.x+n.y*t.y+n.z*t.z,Jo=n=>Math.max(-1,Math.min(1,n)),Zo={maxRoll:.6,maxPitch:.45,deadzone:.04};function mM(n,t,e){const i=e*Math.PI/180,r={x:Math.cos(i),y:-Math.sin(i),z:0},s={x:0,y:0,z:1},a=pM(zu(n),zu(t)),o=Math.asin(Jo(Gu(a,s))),l=-Math.asin(Jo(Gu(a,r))),c=(h,u)=>{const d=Jo(h/u);return Math.abs(d)<Zo.deadzone?0:d};return{roll:c(o,Zo.maxRoll),pitch:c(l,Zo.maxPitch)}}class gM{g=null;g0=null;listening=!1;enabled=!1;async requestPermission(){try{const t=window.DeviceMotionEvent;return t?.requestPermission?await t.requestPermission()==="granted":typeof window.DeviceMotionEvent<"u"}catch{return!1}}listen(){this.listening||(this.listening=!0,window.addEventListener("devicemotion",t=>{const e=t.accelerationIncludingGravity;e&&e.x!==null&&e.y!==null&&e.z!==null&&(this.g={x:e.x,y:e.y,z:e.z})}))}recenter(){this.g0=this.g}read(){if(!this.enabled||!this.g)return null;this.g0||(this.g0=this.g);const t=screen.orientation?.angle??window.orientation??0;return mM(this.g0,this.g,(t%360+360)%360)}}let Lr=null;const Wa=new Set;function Hu(){return window.matchMedia?.("(display-mode: standalone)").matches||window.matchMedia?.("(display-mode: fullscreen)").matches||navigator.standalone===!0}function vM(){return/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}function _M(){return Lr!==null}function xM(n){Wa.add(n)}async function yM(){if(!Lr)return!1;const n=Lr;Lr=null,await n.prompt();const t=await n.userChoice;return Wa.forEach(e=>e()),t.outcome==="accepted"}function MM(){window.addEventListener("beforeinstallprompt",n=>{n.preventDefault(),Lr=n,Wa.forEach(t=>t())}),window.addEventListener("appinstalled",()=>{Lr=null,Wa.forEach(n=>n())})}const SM=600*1e3;function EM(n){let t=!1;const e=async()=>{if(t)return;const i=await Nf();if(!i.available)return;t=!0;const r=document.createElement("div");r.id="update",r.setAttribute("role","status"),r.innerHTML=`<span>Update ready${i.latest?` (v${i.latest})`:""}</span><button class="primary" data-update="reload">Update now</button><button class="ghost" data-update="later" aria-label="Later">✕</button>`,r.addEventListener("click",s=>{const a=s.target.closest("[data-update]");if(a){if(a.dataset.update==="later"){r.remove();return}n.isFlying()||(n.beforeReload(),location.reload())}}),document.body.appendChild(r)};e(),setInterval(()=>void e(),SM),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&e()})}const Z=n=>{const t=document.getElementById(n);if(!t)throw new Error(`#${n} missing`);return t},ro=new Af;let yt=ro.load();const ie=new jy(Z("view"),yt.settings.quality!=="low"),wM=new om,Ae=new Zd(ie),bM=new sM;let mi=null,Yr=null,Vu="none";const Qd=new uM,TM=Z("padlock"),zc=new fM,Dr=new gM;let Ir=!1,Xa=0,Ur=0,Er=null;const Wu=()=>({x:Math.sin(Xa)*Math.cos(Ur),y:Math.sin(Ur),z:-Math.cos(Xa)*Math.cos(Ur)}),Qo=["full","combat","minimal"],AM={trainee:"Trainee",rookie:"Rookie",veteran:"Veteran",ace:"Ace"};let tl=0;const oe=new dM(Z("stick"),Z("stick-knob"),Z("throttle"),Z("look"),Z("padlock"),Z("fire"),Z("missile"),Z("flare"),Z("radar"),Z("mrm"));let zi=_c();const RM={trainee:0,rookie:1,veteran:2,ace:2},tf={trainee:{jetsB:1,dronesB:0,jetsGunOnly:!0},rookie:{jetsB:1,dronesB:1,jetsGunOnly:!1},veteran:{jetsB:2,dronesB:1,jetsGunOnly:!1},ace:{jetsB:2,dronesB:2,jetsGunOnly:!1}};let rn="duel",te=null,Pa=[],cc="",ef=new Set,ps=0;const ti=()=>(rn==="academy"||rn==="campaign")&&te!==null,nf=()=>rn==="campaign"?Is:Ja;let it=sf(1),hc=new ll(1),Oe="ai",dt="a",Ne="b",sn=null,Ki={input:{pitch:0,roll:0,throttle:.6},fire:!1},Gi=0;const Xu=1/30,Sr={fireMissile:!1,fireRadarMissile:!1},Ar={scored:!1,took:!1};let el=[],qn=-1;function CM(){const n=td();return ja(1,ni(n,un,Ka),ni(af(n),Rs,Ls))}function rf(){return Fa(yt,yt.settings.jet)?yt.settings.jet:"warden"}function sf(n){const t=td();if(ti())return te.lesson.setup(n);const e=rf(),i=Sc[e].drones,r=rn==="skirmish"?{dronesA:i,...tf[yt.settings.difficulty],kind:"skirmish"}:{dronesA:i,dronesB:RM[yt.settings.difficulty]};return ja(n,pl(e,t),ni(af(t),Rs,Ls),r)}function af(n){const t=Ms(n).heading;return ji({x:n.x+Math.sin(t)*2e4+600,y:Math.max(2e3,n.y+300),z:n.z-Math.cos(t)*2e4,heading:t+Math.PI,speed:250})}let Qt=!1,qa=0,xs=performance.now();const PM={Digit1:"assisted",Digit2:"standard",Digit3:"manual"},hs=1/120;let ys=0;function Nr(){oe.invertPitch=yt.settings.invertPitch,oe.sensitivity=yt.settings.sensitivity,Qd.reducedMotion=yt.settings.reducedMotion,oe.state.assist=yt.settings.assist,zc.setMuted(!yt.settings.sound),Dr.enabled=yt.settings.gyro,Dr.enabled&&Dr.listen(),document.body.classList.toggle("layout-mirrored",yt.settings.touchLayout==="mirrored"),oe.mouseAim=yt.settings.mouseAim,document.body.classList.toggle("hud-combat",yt.settings.hudMode==="combat"),document.body.classList.toggle("hud-minimal",yt.settings.hudMode==="minimal"),ie.setQuality(yt.settings.quality),Fs()}function Fs(){Ae.presenting||ie.resize(window.innerWidth,window.innerHeight)}function En(){ro.write(yt)}function Gc(){return fl.filter(n=>Fa(yt,n))}function of(n){const t=Gc().filter(e=>!n.includes(e));for(const e of t)yt.unlocks.includes(e)||yt.unlocks.push(e);return t.length&&En(),t.length?` New jet unlocked: ${t.map(e=>Ei[e].name).join(", ")} (choose it in Settings).`:""}function Hc(n,t="duel"){yt.stats.flights+=1,yt.stats.flightSeconds+=Math.round(qa),yt.pilot.xp+=Math.floor(qa/10)+(n==="won"?50:0),yt.pilot.level=1+Math.floor(yt.pilot.xp/100),t==="duel"&&n==="won"&&(yt.stats.duelsWon+=1),t==="duel"&&n==="lost"&&(yt.stats.duelsLost+=1),t==="skirmish"&&n==="won"&&(yt.stats.skirmishesWon+=1),t==="skirmish"&&n==="lost"&&(yt.stats.skirmishesLost+=1),En()}function so(){Qt&&Hc("none"),Qt=!1,sn&&(sn.close(),sn=null),Oe="ai",Ai(!1),qn=-1,Yr=null,Z("result").hidden=!0,document.body.classList.remove("in-flight"),Ti()}function LM(n){Qt=!1;const t=n.complete,e=n.lesson,i=rn==="campaign",r=i?yt.campaign:yt.academy,s=t&&!r.includes(e.id),a=Gc();s&&r.push(e.id);const o=i?60:30;s&&(yt.pilot.xp+=o),Hc("none",i?"campaign":"academy");const l=of(a),c=nf(),h=c[c.indexOf(e)+1],u=i?"MISSION":"LESSON";Z("result-title").textContent=t?`${u} COMPLETE`:i?"MISSION FAILED":"TRY AGAIN",Z("result-detail").textContent=(t?`${e.title}: done.${s?` +${o} XP.`:""} ${h?`Next: ${h.title}.`:i?"You have finished the Lantern arc.":"You have finished the Academy."}`:`${e.title}: ${n.failure??""}`)+l,Z("result").className=t?"win":"loss",Z("again").textContent=t?h?i?"Next mission":"Next lesson":"Fly a Duel":"Try again",Z("again").hidden=!1,Z("result").hidden=!1,Yr={title:t?`${u} COMPLETE`:"TRY AGAIN",win:t,hint:t?h?`A: NEXT ${u}    B: LEAVE VR`:"A: DUEL    B: LEAVE VR":"A: TRY AGAIN    B: LEAVE VR"},hf(),cf()}function DM(n){const t=n.lesson;if(n.complete)return`${t.title} · done
`;const e=t.steps[n.step];return`${t.title} · ${n.step+1}/${t.steps.length}: ${e.text}
${e.how}`}function lf(){if(ti()&&te){const n=nf(),t=n[n.indexOf(te.lesson)+1];if(te.complete)if(t)te=new Za(t);else{te=null,wn("ai","duel");return}wn("ai",rn);return}wn("ai")}function IM(n){const t=tm(n);t&&(te=new Za(t),Z("academy").hidden=!0,wn("ai","academy"))}function UM(n){const t=em(n);t&&(te=new Za(t),Z("campaign").hidden=!0,wn("ai","campaign"))}function cf(){Z("campaign-list").replaceChildren(...Is.map((t,e)=>{const i=document.createElement("button"),r=nm(yt.campaign,e);return i.className="lesson",i.disabled=!r,i.textContent=`${yt.campaign.includes(t.id)?"✓ ":r?"":"🔒 "}${e+1}. ${t.title}: ${t.summary}`,i.addEventListener("click",()=>{Z("campaign-brief-title").textContent=`${e+1}. ${t.title}`,Z("campaign-brief-text").textContent=t.briefing,Z("campaign-brief").hidden=!1,Z("campaign-fly").onclick=()=>UM(t.id)}),i}))}function hf(){Z("academy-list").replaceChildren(...Ja.map((t,e)=>{const i=document.createElement("button");return i.className="lesson",i.textContent=`${yt.academy.includes(t.id)?"✓ ":""}${e+1}. ${t.title}: ${t.summary}`,i.addEventListener("click",()=>IM(t.id)),i}))}function NM(){if(ti()&&te){LM(te);return}const n=it.result;if(!n)return;Qt=!1;const t=n.winner===dt,e=n.winner===Ne||n.winner===null&&n.reason!=="timeout",i=Oe==="ai"?dh:dt==="a"?`friend's ${dh}`:`friend's ${Up}`,r=Gc();Hc(t?"won":e?"lost":"none",it.kind);const s=of(r),a=Math.round(n.time),o=n.reason==="missile"?"with a missile":"with the gun";let l,c;if(it.kind==="skirmish"){const h=it.drones.filter(d=>d.side===Ne&&!Me(it,d.id)).length+(Ss(it[Ne])?0:1),u=it.drones.filter(d=>d.side===Ne).length+1;l=t?"SQUADRON DOWN":n.reason==="crash"&&n.winner===Ne?"CRASHED":"SHOT DOWN",c=`${h} of ${u} enemy aircraft down in ${a} s.`}else t?(l="VICTORY",c=n.reason==="crash"?`The ${i} flew into the sea after ${a} s.`:`The ${i} is down, ${o}, in ${a} s.`):n.winner===Ne?(l=n.reason==="crash"?"CRASHED":"SHOT DOWN",c=n.reason==="crash"?`You flew into the sea after ${a} s.`:`The ${i} got you ${o} after ${a} s.`):(l="DRAW",c=`Both jets went down after ${a} s.`);Z("result-title").textContent=l,Z("result-detail").textContent=`${c} Record: ${yt.stats.duelsWon} won, ${yt.stats.duelsLost} lost.${s}`,Z("result").className=t?"win":"loss",Z("again").hidden=Oe!=="ai",Z("again").textContent="Fight again",Yr={title:l,win:t,hint:Oe==="ai"?"A: FLY AGAIN    B: LEAVE VR":"B: LEAVE VR"},Z("result").hidden=!1}function wn(n="ai",t=n==="ai"?rn:"duel"){rn=t,ti()&&(te=new Za(te.lesson)),ef=new Set,ps=0,ie.setNight(rn==="campaign"&&!!te?.lesson?.night),Pa=[],cc="",zc.start(),Oe=n,dt=n==="guest"?"b":"a",Ne=dt==="a"?"b":"a";const e=yt.stats.flights+1;it=n==="ai"?sf(e):CM(),Ki={input:{pitch:0,roll:0,throttle:.6},fire:!1},Gi=0,hc=new ll(e,lh[yt.settings.difficulty]),qn=-1,Yr=null,Z("result").hidden=!0,ie.setBogeyVisible(!0),zi=_c(),oe.resetView(),ti()&&te?.lesson.radarOff&&(oe.radarOn=!1),rn==="campaign"&&te&&(hc=new ll(e,lh[yt.settings.difficulty==="trainee"?"trainee":te.lesson.skill])),Dr.recenter(),Xa=Ms(it[dt].state).heading,Ur=0,Er=null,Ai(!1),qa=0,Qt=!0,ys=0,xs=performance.now(),document.body.classList.add("in-flight"),yf(),OM()&&document.documentElement.requestFullscreen?.().catch(()=>{})}function OM(){return matchMedia("(pointer: coarse)").matches}function Ti(){Z("pilot").textContent=`${yt.pilot.callsign} · level ${yt.pilot.level} · ${yt.stats.flights} flights · duels ${yt.stats.duelsWon}–${yt.stats.duelsLost} · skirmishes ${yt.stats.skirmishesWon}–${yt.stats.skirmishesLost} · Academy ${yt.academy.length}/${Ja.length} · campaign ${yt.campaign.length}/${Is.length}`,Z("fly").textContent=`Duel · ${AM[yt.settings.difficulty]} · ${Ei[rf()].name}`;const n=tf[yt.settings.difficulty];Z("skirmish").textContent=`Skirmish · ${1+n.jetsB} jets, ${n.dronesB} drone${n.dronesB===1?"":"s"}`,Z("version").textContent=`v${Uf}`,Z("install").hidden=Hu()||!_M(),Z("install-ios").hidden=Hu()||!vM(),Z("reminder").hidden=!Cf(yt),Z("save-warning").hidden=ro.problem!=="future"}function FM(){const n=new Blob([wf(yt)],{type:"application/json"}),t=document.createElement("a");t.href=URL.createObjectURL(n),t.download=`sixthsky-save-${new Date().toISOString().slice(0,10)}.json`,t.click(),URL.revokeObjectURL(t.href),yt.stats.lastExportAt=new Date().toISOString(),En(),Ti()}async function kM(n){Vc(bf(await n.text()),"file")}function Vc(n,t){return n.ok?confirm(`Replace your progress with this save (${n.save.pilot.callsign}, level ${n.save.pilot.level})?`)?(yt=n.save,ro.replace(yt),Nr(),Ti(),!0):!1:(alert(n.reason==="future"?"This save comes from a newer version. Update the game first.":t==="file"?"This file is not a Sixth Sky save.":"This is not a Sixth Sky save code (or it was cut short)."),!1)}async function BM(){const n=await Df(yt),t=If(location.href,n);Z("transfer-qr").src=Wc(t),Z("transfer-code").value=t,Z("transfer-input").value="",Z("transfer-status").textContent="",yt.stats.lastExportAt=new Date().toISOString(),En(),Ti(),Z("transfer").hidden=!1}async function zM(n){const t=Qu(n);if(!t)return Z("transfer-status").textContent='Paste a code or link that contains "#save=SX".',!1;const e=Vc(await Zu(t),"code");return e&&(Z("transfer").hidden=!0),e}async function GM(){const n=Qu(location.hash);n&&(history.replaceState(null,"",location.pathname+location.search),Vc(await Zu(n),"code"))}let uc=0;function HM(n){uc=n-xs;const t=Math.max(0,Math.min(.1,(n-xs)/1e3));xs=n;let e=!1,i=!1;const r=Ae.presenting?Ae.pads():null;if(mi=r?bM.read(r.left,r.right,t):null,oe.xr=Qt?mi:null,mi&&!Qt&&(mi.confirm&&(Oe==="ai"||!Yr)?lf():mi.back&&(so(),Ae.exit())),Qt&&(!Ir||Oe!=="ai")){const y=Ae.presenting?null:wM.sample(uc);y!==null&&(ie.setRenderScale(y),Fs());const w=oe.update(t,Dr.read()),I=oe.takeAim();if(yt.settings.mouseAim&&!Ae.presenting){Xa+=I.yaw,Ur=Math.max(-1.45,Math.min(1.45,Ur+I.pitch));const V=Wu(),ot=Er?Math.acos(Math.min(1,V.x*Er.x+V.y*Er.y+V.z*Er.z))/Math.max(t,.001):0;Er=V,oe.manualActive||Object.assign(w,cd(it[dt].state,it[dt].airframe,V,ot,w.assist??"assisted"))}const U=Ae.presenting?ie.viewDirection():Math.abs(zi.yaw)+Math.abs(zi.pitch)>.05?ap(it[dt].state,zi):void 0,N=oe.takeDroneOrder()??(mi?.nextOrder?aM(it.orders[dt].order):mi?.prevOrder?oM(it.orders[dt].order):null),H=oe.takeWeaponsToggle(),$={input:w,fire:oe.gun,fireMissile:oe.takeMissile(),fireRadarMissile:oe.takeRadarMissile(),dropFlare:oe.flare,radar:oe.radarOn,cue:U,droneOrder:N??void 0,droneWeaponsFree:H?!it.orders[dt].weaponsFree:void 0};if(Oe==="guest")Sr.fireMissile||=!!$.fireMissile,Sr.fireRadarMissile||=!!$.fireRadarMissile,Gi+=t,Gi>=Xu&&sn&&(Gi=0,sn.send({t:"cmd",c:{...$,fireMissile:Sr.fireMissile,fireRadarMissile:Sr.fireRadarMissile}}),Sr.fireMissile=Sr.fireRadarMissile=!1),Ar.scored&&(e=!0),Ar.took&&(i=!0),Ar.scored=Ar.took=!1;else{for(ys+=t;ys>=hs;){const V=(rn==="academy"||rn==="campaign")&&te?.lesson.enemy,ot=Oe==="host"?Ki:V?V(it):hc.decide(it[Ne],Me(it,it[Ne].targetId)??it[dt],hs,Hi(it,Ne));Wp(it,$,ot,hs),ti()&&te&&(Pa.push(...it.events),te.lesson.script?.(it)),Oe==="host"&&(Ki={...Ki,fireMissile:!1,fireRadarMissile:!1},el.push(...it.events)),it.result&&Ss(it[dt])&&(it[dt].state=Ma(it[dt].state,w,hs,it[dt].airframe)),$.fireMissile=!1,$.fireRadarMissile=!1,$.droneOrder=void 0,$.droneWeaponsFree=void 0;for(const ht of it.events){if(ht.type==="drone-down"){const xt=it.drones.find(Ft=>Ft.id===ht.id);xt&&ie.explode(xt.f.state),ht.side!==dt&&(e=!0)}if((ht.type==="gun-hit"||ht.type==="missile-hit")&&(ht.by===dt?e=!0:i=!0),ht.type==="kill"){const xt=ht.by===dt?it[Ne]:it[dt];ie.explode(xt.state),ht.by===dt&&ie.setBogeyVisible(!1)}}ys-=hs}Oe==="host"&&sn&&(Gi+=t,Gi>=Xu&&(Gi=0,sn.send({t:"snap",s:{...Xp(it),events:el}}),el=[]))}qa+=t,ti()&&te&&(te.check({d:it,padlock:oe.padlock,events:Pa}),Pa=[],it.result&&!te.complete&&!te.failure&&(te.failure=it.result.winner===dt?"He went down before the lesson was done.":"You went down."),(te.complete||te.failure)&&qn<0&&(qn=1)),it.result&&qn<0&&(qn=1.5)}qn>=0&&(!Ir||Oe!=="ai")&&(qn-=t,qn<0&&Qt&&NM());const s=it[dt].state;ie.update(s),ie.setBogey(it[Ne].state),ie.setMissiles(it.missiles),ie.setFlares(it.flares),ie.setDrones(it.drones.map(y=>Me(it,y.id)?{state:y.f.state,enemy:y.side!==dt,jet:!!y.jet}:null)),ie.tickEffects(t);const a=oe.padlock&&Qt,o=Me(it,it[dt].targetId)??it[Ne],l=o.health>0&&!o.state.crashed,c=Yi(it[dt].track),h=l&&(c==="tracked"||c==="weapons"),u=a&&h?sp(rp(s,ie.directionTo(it[dt].track.pos))):null,d=lp(zi,{padlock:u,look:oe.takeLook(),looking:oe.looking},t);zi=Ae.presenting?_c():d.head;const f=s.gLoad;tl+=t;const v=yt.settings.reducedMotion||!Qt||Ae.presenting?0:Math.max(0,f-6)*.0012+(s.stalled?.004:0),_={yaw:v*Math.sin(tl*37),pitch:v*Math.sin(tl*53+1)};ie.setHead(zi,yt.settings.reducedMotion||Ae.presenting?0:Math.min(.08,Math.max(0,f-1)*.01),_),zc.update(f,nd(it[dt].body),Qt&&!Ir);const m=a?!h||!d.padlockInLimits?"out":"locked":"off";TM.classList.toggle("on",oe.padlockLatched);const p=window.innerWidth,A=window.innerHeight,b=h?ie.pointOnScreen(it[dt].track.pos,p,A):null,M=b?{x:b.x,y:b.y,dist:b.dist}:null,D=l&&c==="suspected"?ie.pointOnScreen(it[dt].track.pos,p,A,ol(it[dt].track,1e3)):null;D&&(D.radiusPx=ie.pointOnScreen(it[dt].track.pos,p,A,ol(it[dt].track,D.dist))?.radiusPx??40);const R=M!==null&&M.dist<Ln.range*1.6;if(Qd.update({flight:s,throttle:oe.state.throttle,assist:yt.settings.assist,bogey:M&&{...M,health:o.health},fpm:ie.pathOnScreen(p,A),padlock:m,pipper:R?ie.dirOnScreen(id(s,o.state),p,A):null,health:it[dt].health,ammo:it[dt].ammo,missiles:it[dt].missiles,flares:it[dt].flares,chaff:it[dt].chaff,radarMissiles:it[dt].radarMissiles,trackRange:c!=="none"?Math.hypot(it[dt].track.pos.x-s.x,it[dt].track.pos.y-s.y,it[dt].track.pos.z-s.z):null,mrmInRange:l&&it[dt].radarOn&&c==="weapons"&&it[dt].radarMissiles>0&&Math.hypot(it[dt].track.pos.x-s.x,it[dt].track.pos.y-s.y,it[dt].track.pos.z-s.z)<=Ua(s,it[dt].track.pos,it[dt].track.vel).rmax,seeker:Ds(it[dt])?"locked":it[dt].lockTime>0?"tracking":"none",missileWarning:Qt&&Hi(it,dt).incoming.length>0,scoredHit:e,tookHit:i,vision:sl(it[dt].body),aim:yt.settings.mouseAim&&Qt?ie.dirOnScreen(Wu(),p,A):null,threatArrow:Qt&&l&&c!=="none"?ie.edgeArrow(ie.directionTo(it[dt].track.pos),p,A):null,contact:D?{x:D.x,y:D.y,radiusPx:D.radiusPx}:null,track:l?c:"none",targetIsDrone:!!it.drones.find(y=>y.id===it[dt].targetId&&!y.jet),enemiesLeft:it.kind==="skirmish"?Fr(it,dt).filter(y=>y===Ne||it.drones.some(w=>w.id===y&&w.jet)).length-(Ss(it[Ne])?0:1):null,zone:l&&c!=="none"&&it[dt].radarMissiles>0?Ua(s,it[dt].track.pos,it[dt].track.vel):null,radarOn:it[dt].radarOn,spiked:Qt&&!!Hi(it,dt).spiked,drones:Qt&&it.drones.some(y=>y.side===dt)?{marks:it.drones.filter(y=>y.side===dt).map(y=>Me(it,y.id)?ie.pointOnScreen(y.f.state,p,A):null),alive:it.drones.filter(y=>y.side===dt&&Me(it,y.id)).length,order:it.orders[dt].order,weaponsFree:it.orders[dt].weaponsFree}:null},t),rn==="campaign"&&te&&Qt){const y=im(te.lesson,it.t,te.step,ef),w=y[y.length-1];w&&(Z("radio").textContent=`${w.from}: ${w.text}`,ps=7)}ps=Math.max(0,ps-t),Z("radio").hidden=ps<=0||!Qt;const E=ti()&&Qt?DM(te):"";if(E!==cc){cc=E,Z("lesson").hidden=!E,document.body.classList.toggle("guided",!!E);const[y,w]=E.split(`
`);Z("lesson-step").textContent=y??"",Z("lesson-how").textContent=w??""}const C=it[dt],x=[];for(const y of Fr(it,dt)){const w=y===C.targetId?C.track:C.tracks[y],I=w?Yi(w):"none";w&&I!=="none"&&x.push({kind:"enemy",pos:w.pos,level:I})}for(const y of it.drones)y.side===dt&&Me(it,y.id)&&x.push({kind:"drone",pos:y.f.state});for(const y of it.missiles)y.done||x.push({kind:y.owner===dt?"missile-out":"missile-in",pos:y});const g=sl(C.body);ie.cockpit.update({stick:{pitch:oe.state.pitch,roll:oe.state.roll},throttle:oe.state.throttle,speedKt:s.speed*1.94384,altFt:s.y*3.28084,g:s.gLoad,alphaDeg:s.alpha*180/Math.PI,health:C.health,gun:C.ammo,msl:C.missiles,mrm:C.radarMissiles,flr:C.flares,chf:C.chaff,radarOn:C.radarOn,track:{none:"NO CONTACT",suspected:"SUSP",tracked:"TRK",weapons:"WPN"}[l?c:"none"],rangeKm:c!=="none"&&l?Math.hypot(C.track.pos.x-s.x,C.track.pos.y-s.y,C.track.pos.z-s.z)/1e3:null,wingmen:it.drones.some(y=>y.side===dt)?`${it.drones.filter(y=>y.side===dt&&Me(it,y.id)).length} WISP ${it.orders[dt].order.toUpperCase()} ${it.orders[dt].weaponsFree?"FREE":"HOLD"}`:null,picture:Jp(s,x,4e4),pictureRangeKm:40,alert:Hi(it,dt).incoming.length>0?"MISSILE":s.stalled?"STALL":g.warning?"G-LOC RISK":Hi(it,dt).spiked?"SPIKE":null},t),Ae.presenting&&VM(s,o,c,R,e,i,t),ie.render()}function VM(n,t,e,i,r,s,a){const o=it[dt],l=Hi(it,dt),c=t.health>0&&!t.state.crashed,h=Math.hypot(o.track.pos.x-n.x,o.track.pos.y-n.y,o.track.pos.z-n.z),u=Ds(o)?"locked":o.lockTime>0?"tracking":"none";u==="locked"&&Vu!=="locked"&&Ae.pulse("right",.3,40),Vu=u,r&&Ae.pulse("right",.6,60),s&&(Ae.pulse("left",1,150),Ae.pulse("right",1,150));const d=sl(o.body),f=e!=="none"&&c;Ae.update({speedKt:n.speed*1.94384,altFt:n.y*3.28084,g:n.gLoad,alphaDeg:n.alpha*180/Math.PI,throttle:oe.state.throttle,gun:o.ammo,msl:o.missiles,mrm:o.radarMissiles,cm:o.flares+o.chaff,radarOn:o.radarOn,track:{none:"NO CONTACT",suspected:"SUSP",tracked:"TRK",weapons:"WPN"}[f?e:"none"],rangeKm:f?h/1e3:null,seeker:u,mrmInRange:c&&o.radarOn&&e==="weapons"&&o.radarMissiles>0&&h<=Ua(n,o.track.pos,o.track.vel).rmax,inNez:c&&o.radarOn&&e==="weapons"&&o.radarMissiles>0&&h<=Ua(n,o.track.pos,o.track.vel).nez,alert:Qt?l.incoming.length>0?"MISSILE":n.stalled?"STALL":d.warning?"G-LOC RISK":l.spiked?"SPIKE":null:null,hit:r,lesson:ti()&&te&&Qt&&!te.complete?te.lesson.steps[te.step].text.toUpperCase():null,wingmen:it.drones.some(v=>v.side===dt)?`${it.drones.filter(v=>v.side===dt&&Me(it,v.id)).length} WISP ${it.orders[dt].order.toUpperCase()} ${it.orders[dt].weaponsFree?"FREE":"HOLD"}`:null,grabbing:!!mi?.grabbing,result:Qt?null:Yr??{title:"SIXTH SKY",win:!0,hint:"A: DUEL    B: LEAVE VR"},marker:f?{dir:ie.directionTo(o.track.pos),level:e,spreadRad:ol(o.track,h)/Math.max(h,1)}:null,pipper:i&&Qt?id(n,t.state):null,vision:yt.settings.reducedMotion?{grey:d.grey*.5,black:d.black,red:d.red*.5}:{grey:d.grey,black:d.black,red:d.red}},a)}async function uf(){if(!await Ae.enter(yt.settings.quality==="low")){alert("VR could not start on this device.");return}Qt||wn("ai")}Ae.onEnd=()=>{Qt&&Oe==="ai"&&Ai(!0),Fs()};Ae.onVisible=n=>{Qt&&Oe==="ai"&&Ai(!n)};Zd.supported().then(n=>{Z("fly-vr").hidden=!n,document.body.classList.toggle("xr-ok",n)});function Ai(n){Ir=n&&Qt,Z("paused").hidden=!Ir,xs=performance.now(),ys=0}function WM(){Z("jet-select").replaceChildren(...fl.map(t=>{const e=document.createElement("option"),i=Fa(yt,t);return e.value=t,e.disabled=!i,e.textContent=`${Ei[t].name}: ${Ei[t].role}${i?"":` (locked: ${sm[t]})`}`,e}));for(const t of fl)Fa(yt,t)&&!yt.unlocks.includes(t)&&yt.unlocks.push(t)}function df(){WM();const n=Z("settings-form"),t=yt.settings;for(const[e,i]of Object.entries(t)){const r=n.elements.namedItem(e);r&&(r instanceof HTMLInputElement&&r.type==="checkbox"?r.checked=!!i:r.value=String(i))}Z("gyro-note").hidden=!0,Z("settings").hidden=!1}async function XM(n){const t=yt.settings,e=n.name;if(e in t){if(n instanceof HTMLInputElement&&n.type==="checkbox"){if(e==="gyro"&&n.checked&&!await Dr.requestPermission()){n.checked=!1,Z("gyro-note").hidden=!1;return}t[e]=n.checked}else n instanceof HTMLInputElement&&n.type==="range"?t[e]=Number(n.value):t[e]=n.value;Nr(),En(),Ti()}}Z("fly").addEventListener("click",()=>wn("ai","duel"));Z("skirmish").addEventListener("click",()=>wn("ai","skirmish"));Z("fly-vr").addEventListener("click",()=>void uf());Z("vr").addEventListener("click",()=>void uf());Z("pause").addEventListener("click",()=>Ai(!0));Z("resume").addEventListener("click",()=>Ai(!1));Z("quit").addEventListener("click",so);Z("open-settings").addEventListener("click",df);Z("pause-settings").addEventListener("click",df);Z("close-settings").addEventListener("click",()=>Z("settings").hidden=!0);Z("settings-form").addEventListener("change",n=>void XM(n.target));const ke=n=>Z("p2p-status").textContent=n;function Wc(n){const t=Bf(0,"L");return t.addData(n),t.make(),t.createDataURL(4,8)}async function Xc(n){try{await navigator.clipboard.writeText(n),ke("Copied.")}catch{ke("Copy did not work here: select the code and copy it by hand.")}}function ff(n,t){sn=n,n.onState=e=>{e==="open"&&(ke("Connected. Checking versions..."),t==="guest"&&n.send({t:"hello",build:us})),e==="closed"&&sn===n&&(Qt&&Oe!=="ai"?(so(),alert("The connection to your friend was lost.")):ke("Not connected."))},n.onMessage=e=>{if(e.t==="hello")if(t==="host"){const i=e.build===us;if(n.send({t:"hello",build:us,ok:i}),!i)return ke("Your friend runs a different version of the game: both of you, reload to update, then try again.");Z("p2p").hidden=!0,wn("host")}else{if(!e.ok||e.build!==us)return ke("The host runs a different version of the game: both of you, reload to update, then try again.");Z("p2p").hidden=!0,wn("guest")}else if(e.t==="cmd"&&t==="host")Ki={...e.c,fireMissile:e.c.fireMissile||Ki.fireMissile,fireRadarMissile:e.c.fireRadarMissile||Ki.fireRadarMissile};else if(e.t==="snap"&&t==="guest"){qp(it,e.s);for(const i of e.s.events)(i.type==="gun-hit"||i.type==="missile-hit")&&(i.by===dt?Ar.scored=!0:Ar.took=!0),i.type==="kill"&&(ie.explode((i.by===dt?it[Ne]:it[dt]).state),i.by===dt&&ie.setBogeyVisible(!1))}else e.t==="bye"&&n.close()}}function pf(){sn?.close(),sn=null;for(const n of["p2p-host-box","p2p-join-box","p2p-reply-box","p2p-video"])Z(n).hidden=!0;Z("p2p-choose").hidden=!1,Z("p2p-host-reply").value="",Z("p2p-join-code").value="",Z("p2p-scan").hidden=!("BarcodeDetector"in window),ke("")}Z("open-p2p").addEventListener("click",()=>{pf(),Z("p2p").hidden=!1});Z("p2p-close").addEventListener("click",()=>{pf(),Z("p2p").hidden=!0});Z("p2p-host").addEventListener("click",async()=>{Z("p2p-choose").hidden=!0,ke("Making the invite...");try{const{link:n,code:t}=await Es.host();ff(n,"host"),Z("p2p-host-code").value=t,Z("p2p-host-qr").src=Wc(t),Z("p2p-host-box").hidden=!1,ke("Waiting for the reply code.")}catch{ke("This browser cannot open a direct connection (WebRTC).")}});Z("p2p-copy-host").addEventListener("click",()=>void Xc(Z("p2p-host-code").value));Z("p2p-connect").addEventListener("click",async()=>{if(!sn)return;const n=await sn.accept(Z("p2p-host-reply").value);ke(n?"Connecting...":"That is not a reply code. It starts with S6 and comes from your friend.")});Z("p2p-join").addEventListener("click",()=>{Z("p2p-choose").hidden=!0,Z("p2p-join-box").hidden=!1});Z("p2p-make-reply").addEventListener("click",async()=>{ke("Making your reply...");const n=await Es.join(Z("p2p-join-code").value).catch(()=>null);if(!n)return ke("That is not an invite code. It starts with S6 and comes from the host.");ff(n.link,"guest"),Z("p2p-join-reply").value=n.code,Z("p2p-join-qr").src=Wc(n.code),Z("p2p-reply-box").hidden=!1,ke("Send the reply to the host, then wait: the fight starts when the host connects.")});Z("p2p-copy-join").addEventListener("click",()=>void Xc(Z("p2p-join-reply").value));Z("p2p-scan").addEventListener("click",async()=>{const n=Z("p2p-video");try{const t=window.BarcodeDetector,e=new t({formats:["qr_code"]}),i=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}});n.srcObject=i,n.hidden=!1,await n.play();const r=()=>{i.getTracks().forEach(a=>a.stop()),n.hidden=!0},s=async()=>{if(n.hidden)return;const o=(await e.detect(n).catch(()=>[])).find(l=>l.rawValue.startsWith("S6"));o?(Z("p2p-join-code").value=o.rawValue,r(),ke("Invite scanned. Make your reply.")):setTimeout(()=>void s(),300)};s()}catch{ke("The camera is not available: paste the code instead.")}});Z("orders").addEventListener("pointerdown",n=>{n.preventDefault(),Z("order-bar").hidden=!Z("order-bar").hidden});Z("order-bar").addEventListener("pointerdown",n=>{const t=n.target.closest("[data-order]");t&&(n.preventDefault(),oe.queueOrder(t.dataset.order),Z("order-bar").hidden=!0)});Z("again").addEventListener("click",lf);Z("open-transfer").addEventListener("click",()=>void BM());Z("transfer-close").addEventListener("click",()=>Z("transfer").hidden=!0);Z("transfer-copy").addEventListener("click",()=>void Xc(Z("transfer-code").value));Z("transfer-load").addEventListener("click",()=>void zM(Z("transfer-input").value));Z("open-campaign").addEventListener("click",()=>{cf(),Z("campaign-brief").hidden=!0,Z("campaign").hidden=!1});Z("campaign-close").addEventListener("click",()=>Z("campaign").hidden=!0);Z("open-academy").addEventListener("click",()=>{hf(),Z("academy").hidden=!1});Z("academy-close").addEventListener("click",()=>Z("academy").hidden=!0);Z("to-menu").addEventListener("click",so);Z("install").addEventListener("click",()=>void yM().then(Ti));Z("export").addEventListener("click",FM);Z("import").addEventListener("click",()=>Z("import-file").click());Z("import-file").addEventListener("change",n=>{const t=n.target.files?.[0];t&&kM(t),n.target.value=""});window.addEventListener("keydown",n=>{n.code==="Escape"&&(Z("settings").hidden?Qt&&Ai(!Ir):Z("settings").hidden=!0),n.code==="KeyH"&&(yt.settings.hudMode=Qo[(Qo.indexOf(yt.settings.hudMode)+1)%Qo.length]??"full",Nr(),En()),n.code==="KeyM"&&(yt.settings.sound=!yt.settings.sound,Nr(),En()),n.code==="Enter"&&!Qt&&Z("result").hidden&&wn();const t=PM[n.code];t&&Qt&&(yt.settings.assist=t,Nr(),En())});window.addEventListener("resize",Fs);document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&(Qt&&Oe==="ai"&&Ai(!0),En())});window.addEventListener("pagehide",En);MM();xM(Ti);EM({isFlying:()=>Qt,beforeReload:En});"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});window.__sixthskyStats=()=>({...ie.stats(),frameMs:uc,vr:Ae.presenting,flying:Qt,ammo:it[dt].ammo,throttle:oe.state.throttle,roll:oe.state.roll,pitch:oe.state.pitch,radarOn:it[dt].radarOn});Nr();Fs();Ti();GM();ie.renderer.setAnimationLoop(HM);
