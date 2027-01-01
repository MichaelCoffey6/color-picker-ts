var rt=`/* ColorPicker/ColorPicker.css */
#cont[type=HSVA] {
  #hsv-sliders {
    display: flex;
  }
  #sliders {
    --alpha-dyn: 1;
    --lum-dyn: 50%;
  }
}
#cont[type=HSLA] {
  #hsl-sliders {
    display: flex;
  }
  #sliders {
    --alpha-dyn: var(--alpha);
    --lum-dyn: var(--lum);
  }
}
#cont {
  width: var(--picker-width);
  background-color: #333;
  font-family: monospace;
  font-size: 16px;
  display: flex;
  flex-direction: column;
  --alpha: 1;
  --hue-num: 0;
  --hue: var(--hue-num);
  --hsv-sat: 100;
  --hsl-sat-num: 100;
  --hsl-sat: calc(1% * var(--hsl-sat-num));
  --val: 100;
  --lum-num: 50;
  --lum: calc(var(--lum-num) * 1%);
  --solid-color: hsl(var(--hue), var(--hsl-sat), var(--lum));
  --color: rgb(from var(--solid-color) r g b / var(--alpha));
  --bg-grid: url(data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%20-0.5%204%204%22%20shape-rendering%3D%22crispEdges%22%3E%0A%3Cmetadata%3EMade%20with%20Pixels%20to%20Svg%20https%3A%2F%2Fcodepen.io%2Fshshaw%2Fpen%2FXbxvNj%3C%2Fmetadata%3E%0A%3Cpath%20stroke%3D%22%23595959%22%20d%3D%22M1%200h1M3%200h1M0%201h1M2%203h1%22%20%2F%3E%0A%3Cpath%20stroke%3D%22%23585859%22%20d%3D%22M2%201h1M0%203h1%22%20%2F%3E%0A%3Cpath%20stroke%3D%22%23585958%22%20d%3D%22M1%202h1%22%20%2F%3E%0A%3Cpath%20stroke%3D%22%23595858%22%20d%3D%22M3%202h1%22%20%2F%3E%0A%3C%2Fsvg%3E);
  * {
    box-sizing: border-box;
  }
}
#sliders {
  display: flex;
  flex-direction: column;
  --hue-color:
    hsla(0, 100%, var(--lum-dyn), var(--alpha-dyn)),
    hsla(60, 100%, var(--lum-dyn), var(--alpha-dyn)),
    hsla(120, 100%, var(--lum-dyn), var(--alpha-dyn)),
    hsla(180, 100%, var(--lum-dyn), var(--alpha-dyn)),
    hsla(240, 100%, var(--lum-dyn), var(--alpha-dyn)),
    hsla(300, 100%, var(--lum-dyn), var(--alpha-dyn)),
    hsla(0, 100%, var(--lum-dyn), var(--alpha-dyn));
}
#hsv-sliders,
#hsl-sliders {
  display: none;
  flex-direction: column;
}
#sat-val-slider {
  position: relative;
  width: var(--picker-width);
  height: 180px;
  touch-action: none;
  background:
    linear-gradient(
      to top,
      rgba(0, 0, 0, var(--alpha)),
      transparent),
    linear-gradient(
      to left,
      hsla(var(--hue), 100%, 50%, var(--alpha)),
      rgba(255, 255, 255, var(--alpha))),
    var(--bg-grid);
  background-size:
    auto,
    auto,
    17px;
  .slider-thumb {
    left: calc(1% * var(--hsv-sat));
    bottom: calc(1% * var(--val));
    transform: translate(-10px, 10px);
    background-color: var(--color);
  }
}
#hue-sat-slider {
  position: relative;
  width: var(--picker-width);
  height: 180px;
  touch-action: none;
  background:
    linear-gradient(
      to top,
      hsla(0, 0%, var(--lum), var(--alpha)),
      rgba(0, 0, 0, 0)),
    linear-gradient(to right, var(--hue-color)),
    var(--bg-grid);
  background-size:
    auto,
    auto,
    17px;
  .slider-thumb {
    left: calc(100% / 360 * var(--hue));
    bottom: var(--hsl-sat);
    transform: translate(-10px, 10px);
    background-color: var(--color);
  }
}
#hue-slider,
#lum-slider,
#alpha-slider {
  touch-action: none;
  margin: 0 15px;
  height: 20px;
  border-radius: 10px;
  position: relative;
}
#hue-slider {
  margin-top: 1em;
  background: linear-gradient(to right, var(--hue-color));
  .slider-thumb {
    left: calc(100% / 360 * var(--hue));
    background-color: hsl(var(--hue), 100%, 50%);
  }
}
#lum-slider {
  margin-top: 1em;
  background:
    linear-gradient(
      to right,
      hsl(0, 0%, 0%),
      hsl(var(--hue), var(--hsl-sat), 50%),
      hsl(0, 0%, 100%));
  .slider-thumb {
    left: var(--lum);
    background-color: var(--solid-color);
  }
}
#alpha-slider {
  margin-top: calc(0.5em - 2px);
  background:
    linear-gradient(
      to right,
      transparent,
      var(--solid-color)),
    var(--bg-grid);
  background-size: auto, 17px;
  .slider-thumb {
    left: calc(100% * var(--alpha));
    background-color: var(--color);
  }
}
.slider-thumb {
  position: absolute;
  transform: translateX(-10px);
  height: 20px;
  width: 20px;
  border-radius: 10px;
  border: 2px solid #fff;
  box-shadow: 0 0 4px 0 #444;
}
#inputs {
  position: relative;
}
#formats {
  position: absolute;
  top: 0;
  left: 50%;
  display: flex;
  gap: 8px;
  transform: translate(-50%, calc(0.5em - 2px));
  justify-content: center;
}
#formats label {
  padding: 2px 8px;
  border-radius: 5px;
  font-weight: bold;
  color: lightgrey;
  background-color: #333;
  transition: color 0.5s, background-color 0.5s;
  &:has(input:checked) {
    color: #fff;
    background-color: grey;
  }
}
#color-text {
  border: 1px solid grey;
  margin: 15px;
  margin-top: 1em;
  padding: 0.7em;
  text-align: center;
  border-radius: 5px;
  display: block;
}
#color-input {
  color: #fff;
  border: none;
  outline: none;
  background-color: transparent;
  text-align: center;
  font-family: monospace;
  font-size: 12px;
}
`;var at=`<div id="cont">
  <section id="sliders">
    <div id="hsv-sliders">
      <div id="sat-val-slider" role="slider" aria-valuemin="0,0" aria-valuemax="100,100" aria-valuenow="100,100">
        <div id="sat-val-thumb" class="slider-thumb"></div>
      </div>
  
      <div id="hue-slider" role="slider" aria-valuemin="0" aria-valuemax="360" aria-valuenow="0">
        <div id="hue-thumb" class="slider-thumb"></div>
      </div>
    </div>

    <div id="hsl-sliders">
      <div id="hue-sat-slider" role="slider" aria-valuemin="0,0" aria-valuemax="360,100" aria-valuenow="0,100">
        <div id="hue-sat-thumb" class="slider-thumb"></div>
      </div>
  
      <div id="lum-slider" role="slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">
        <div id="lum-thumb" class="slider-thumb"></div>
      </div>
    </div>
    
    <div id="alpha-slider" role="slider" aria-valuemin="0" aria-valuemax="1" aria-valuenow="1">
      <div id="alpha-thumb" class="slider-thumb"></div>
    </div>
  </section>
  
  <section id="inputs">
    <div id="formats" role="radiogroup"></div>

    <label id="color-text">
      <input type="text" id="color-input" value="255, 0, 0, 0.5" />
    </label>
  </section>
</div>`;var D=(N,a=document)=>a.querySelector(N),ut="[0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-9][0-9]|3[0-5][0-9]|360",Z="[0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5]",st="[0-9]|[1-9][0-9]|100",ot="0.([1-9]|[0-9][1-9]|[1-9][0-9])|1",z=["0","0","0","0"],y={HSLA:"HSLA",HSVA:"HSVA",RGBA:"RGBA",HEX:"HEX"},f={[y.HSLA]:y.HSLA,[y.HSVA]:y.HSVA},O={[y.RGBA]:y.RGBA,[y.HEX]:y.HEX,[y.HSLA]:y.HSLA},G={string:"string",array:"array",object:"object"},U=class N extends HTMLElement{static tagName="color-picker";static globalStyleSheet=new CSSStyleSheet;static styleSheet=new CSSStyleSheet;static colorCheckers={HSLA:new RegExp(`^(${ut})(,(\\s+)?|\\s+)(${st})(%)?(,(\\s+)?|\\s+)(${st})(%)?((,(\\s+)?|\\s+)(${ot}))?$`),RGBA:new RegExp(`^(${Z})(,(\\s+)?|\\s+)(${Z})(,(\\s+)?|\\s+)(${Z})((,(\\s+)?|\\s+)(${ot}))?$`),HEX:/^#?([a-f0-9]{8}|[a-f0-9]{6}|[a-f0-9]{4}|[a-f0-9]{3})$/i};static convertions={HSVA2RGBA:((a,t,n,s)=>{t/=100,n/=100;let e=n*t,l=e*(1-Math.abs(a/60%2-1)),r=n-e,o=0,u=0,d=0;return a<60?(o=e,u=l):a<120?(o=l,u=e):a<180?(u=e,d=l):a<240?(u=l,d=e):a<300?(o=l,d=e):(o=e,d=l),[Math.round((o+r)*255),Math.round((u+r)*255),Math.round((d+r)*255),s]}),HSVA2HSLA:((a,t,n,s)=>{let e=(200-t)*n/100;return[a,e===0||e===200?0:Math.round(t*n/(e<=100?e:200-e)),Math.round(e/2),s]}),HSLA2HSVA:((a,t,n,s)=>{let e=t*(n<50?n:100-n),l=n+e/100;return[a,Math.round(n===0?t:2*e/l),Math.round(l),s]}),HSLA2RGBA:((a,t,n,s)=>{if(a/=360,t/=100,n/=100,t===0){let o=Math.round(n*255);return[o,o,o,s]}let e=[0,0,0],l=n<.5?n*(1+t):n+t-n*t,r=2*n-l;for(let o=0;o<3;o++){let u=0,d=a+1/3*(o+1);d<0&&d++,d>1&&d--,6*d<1?u=r+(l-r)*6*d:2*d<1?u=l:3*d<2?u=r+(l-r)*(2/3-d)*6:u=r,e[o]=Math.round(u*255)}return[e[0],e[2],e[1],s]}),RGBA2HSLA:((a,t,n,s)=>{a/=255,t/=255,n/=255;let e=Math.min(a,t,n),l=Math.max(a,t,n),r=l-e,o=0,u=0;switch(l){case e:{o=0;break}case a:{o=(t-n)/r;break}case t:{o=2+(n-a)/r;break}case n:{o=4+(a-t)/r;break}}let d=Math.min(o*60,360);d<0&&(d+=360);let m=(e+l)/2;return l===e?u=0:m<=.5?u=r/(l+e):u=r/(2-l-e),[Math.round(d),Math.round(u*100),Math.round(m*100),s]}),RGBA2HSVA:((a,t,n,s)=>{let e=0,l=0,r=a/255,o=t/255,u=n/255,d=Math.max(r,o,u),m=d-Math.min(r,o,u),i=c=>(d-c)/6/m+1/2,A=c=>Math.round(Math.round(c*100)/100);if(m==0)e=l=0;else{l=m/d;let c=i(r),g=i(o),V=i(u);r===d?e=V-g:o===d?e=1/3+c-V:u===d&&(e=2/3+g-c),e<0?e+=1:e>1&&(e-=1)}return[Math.round(e*360),A(l*100),A(d*100),s]}),HEX2RGBA:a=>{let t=a.startsWith("#")?0:1,n=a.length===4-t;if(n||a.length===7-t){let o=(a.match(n?/[0-9a-f]/gi:/[0-9a-f]{2}/gi)??z).map(u=>u.padEnd(2,u));return[...o.map(u=>Number.parseInt(u,16)),1,`#${o.join("")}ff`.toLowerCase()]}let[s,e,l,r]=(a.match(a.length===5-t?/[0-9a-f]/gi:/[0-9a-f]{2}/gi)??z).map(o=>o.padEnd(2,o));return[Number.parseInt(s,16),Number.parseInt(e,16),Number.parseInt(l,16),+(1/255*Number.parseInt(r,16)).toFixed(2),`#${s}${e}${l}${r}`.toLowerCase()]}};static strToRound=a=>Math.round(+a);static numToHex=a=>a.toString(16).padStart(2,"0");#o={h:0,s:0,v:0,l:0,a:0};#r=null;#a=O.HSLA;#s=f.HSLA;#t="";#n=Promise.withResolvers();constructor(){super();let{styleSheet:a,globalStyleSheet:t,tagName:n}=N,s=this.attachShadow({mode:"open"}),e=this.getAttribute("type")?.toUpperCase()??f.HSLA,l=e===f.HSLA||e===f.HSVA?e:f.HSLA;this.#s=l,s.innerHTML=at,s.lastElementChild?.setAttribute("type",l),document.adoptedStyleSheets.includes(t)||(document.adoptedStyleSheets.push(t),t.replaceSync(`${n} {
        --picker-width: 280px; 
        width: var(--picker-width);
        display: inline-block;
      }`)),a.replaceSync(rt),s.adoptedStyleSheets.push(a),s.lastElementChild?.clientHeight,this.#l()}getColor(a,t=G.string){let n=this.#s,{h:s,s:e,l,v:r,a:o}=this.#o,{convertions:u,numToHex:d}=N;if(a===y.HSVA){let[,c,g]=n===f.HSVA?[0,e,r]:u.HSLA2HSVA(s,e,l,o);return t===G.object?{h:s,s:c,v:g,a:o}:t===G.array?[s,c,g,o]:`hsva(${s}, ${c}%, ${g}%, ${o})`}if(a===y.HSLA){let[,c,g]=n===f.HSLA?[0,e,l]:u.HSVA2HSLA(s,e,r,o);return t===G.object?{h:s,s:c,l:g,a:o}:t===G.array?[s,c,g,o]:`hsla(${s}, ${c}%, ${g}%, ${o})`}let[m,i,A]=n===f.HSLA?u.HSLA2RGBA(s,e,l,o):u.HSVA2RGBA(s,e,r,o);if(a===y.RGBA)return t===G.object?{r:m,g:i,b:A,a:o}:t===G.array?[m,i,A,o]:`rgba(${m}, ${i}, ${A}, ${o})`;if(a===y.HEX)return"#"+[m,i,A,Math.round(o*255)].map(d).join("");throw new Error("Invalid color format. Input: "+a)}setColor(a,t){let{convertions:n}=N,s=this.#r;if(a===y.HEX){let d=new CustomEvent("set-change",{detail:a});s.value=String(t),s.dispatchEvent(d);return}if(typeof t=="string"&&(t=(t.match(/(0\.\d+|\d+)/g)??z).map(Number)),a===y.RGBA){t=t;let[d,m,i,A]=t instanceof Array?t.map(Number):[t.r,t.g,t.b,t.a],c=new CustomEvent("set-change",{detail:a});s.value=`${d}, ${m}, ${i}, ${A}`,s.dispatchEvent(c);return}if(a!==y.HSLA&&a!==y.HSVA)throw new Error("Invalid color format. Input: "+a);if(a===y.HSVA){t=t;let[d,m,i,A]=t instanceof Array?t.map(Number):[t.h,t.s,t.v,t.a],[,c,g]=n.HSVA2HSLA(d,m,i,A);t=[d,c,g,A]}t=t;let[e,l,r,o]=t instanceof Array?t.map(Number):[t.h,t.s,t.l,t.a],u=new CustomEvent("set-change",{detail:O.HSLA});s.value=`${e}, ${l}%, ${r}%, ${o}`,s.dispatchEvent(u)}#e(a,t,n,s){let{convertions:e,numToHex:l}=N,r=this.#r,o=this.#a;if(o===O.HSLA){let[i,A,c]=[a,t,n].map(Math.round);r.value=this.#t=`${i}, ${A}%, ${c}%, ${s}`;return}let[u,d,m]=e.HSLA2RGBA(a,t,n,s);if(o===O.RGBA){r.value=this.#t=`${u}, ${d}, ${m}, ${s}`;return}r.value=this.#t="#"+[u,d,m,Math.round(255*s)].map(l).join("")}#l(){let{colorCheckers:a,convertions:t,strToRound:n}=N,s=this,e=this.shadowRoot,l=this.#s,r=this.#o,o=l===f.HSVA?"sat-val":"hue-sat",u=l===f.HSVA?"hue":"lum",d=u[0],m=s.#r=D("#color-input",e),i=D("#cont",e),A=D("#formats",e),c=D(`#${o}-slider`,e),g=D(`#${u}-slider`,e),V=D("#alpha-slider",e),T={bigSliderRect:(()=>{let{width:p,height:h,x:v,y:b}=c.getBoundingClientRect(),{ariaValueMin:S,ariaValueMax:M,ariaValueNow:H}=c,L=(H??"0,0").split(","),w={width:p,height:h,x:v,y:b,min:(S??"0,0").split(",").map(n),max:(M??"0,0").split(",").map(n)};if(l===f.HSLA){let[k,j]=L;return r.h=+k,r.s=+j,i.style.setProperty("--hue-num",k),i.style.setProperty("--hsl-sat-num",j),w}let[x,B]=L.map(n),[,E,R]=t.HSVA2HSLA(360,x,B,1);return r.s=x,r.v=B,i.style.setProperty("--hsl-sat-num",String(E)),i.style.setProperty("--lum-num",String(R)),i.style.setProperty("--hsv-sat",String(x)),i.style.setProperty("--val",String(B)),w})(),[g.id]:(()=>{let{width:p,x:h}=g.getBoundingClientRect(),{ariaValueMin:v,ariaValueMax:b,ariaValueNow:S}=g;return i.style.setProperty(`--${u}-num`,String(r[d]=+(S??"0"))),{width:p,x:h,min:+(v??"0"),max:+(b??"0")}})(),[V.id]:(()=>{let{width:p,x:h}=V.getBoundingClientRect(),{ariaValueMin:v,ariaValueMax:b,ariaValueNow:S}=V;return i.style.setProperty("--alpha",String(r.a=+(S??"0"))),{width:p,x:h,min:+(v??"0"),max:+(b??"0")}})()},W=()=>{let{h:p,s:h,v,l:b,a:S}=r;if(l===f.HSLA){s.#e(p,h,b,S);return}let[,M,H]=t.HSVA2HSLA(p,h,v,S);s.#e(p,M,H,S)},Y=p=>{let{value:h}=m,v=p instanceof CustomEvent?p.detail:s.#a,b=a[v],S=s.#t;if(!b.test(h))throw m.value=S,new Error("Invalid color format. Input: "+h);if(v===O.HSLA){let[$,C,P,q="1"]=h.match(/(0.\d+|\d+)/g)??z,F=String(+(+q).toFixed(2));if(m.value=s.#t=`${$}, ${C}%, ${P}%, ${F}`,V.ariaValueNow=F,i.style.setProperty("--hue-num",$),i.style.setProperty("--hsl-sat-num",C),i.style.setProperty("--lum-num",P),i.style.setProperty("--alpha",F),r.h=+$,r.s=+C,r.l=+P,r.a=+F,l===f.HSVA){let[,I,X]=t.HSLA2HSVA(+$,+C,+P,+F);i.style.setProperty("--hsv-sat",String(I)),i.style.setProperty("--val",String(X)),c.ariaValueNow=`${I},${X}`,g.ariaValueNow=$,r.s=I,r.v=X;return}c.ariaValueNow=`${$},${C}`,g.ariaValueNow=P;return}let M=v===O.HEX,[H,L,w,x=1,B]=M?t.HEX2RGBA(h):(h.match(/(0\.\d+|\d+)/g)??z).map(Number),E=+x.toFixed(2),[R,k,j]=t.RGBA2HSLA(H,L,w,E);if(V.ariaValueNow=String(E),m.value=s.#t=M?B:`${H}, ${L}, ${w}, ${E}`,r.h=R,r.s=k,r.l=j,r.a=E,i.style.setProperty("--hue-num",String(R)),i.style.setProperty("--hsl-sat-num",String(k)),i.style.setProperty("--lum-num",String(j)),i.style.setProperty("--alpha",String(E)),l===f.HSVA){let[,$,C]=t.RGBA2HSVA(H,L,w,E);c.ariaValueNow=`${$},${C}`,g.ariaValueNow=String(R),r.s=$,r.v=C,i.style.setProperty("--hsv-sat",String($)),i.style.setProperty("--val",String(C));return}c.ariaValueNow=`${R},${k}`,g.ariaValueNow=String(j)},_=({target:p})=>{let h=p.closest("[role=slider]"),{width:v,x:b}=h.getBoundingClientRect();T[h.id].width=v,T[h.id].x=b},tt=p=>{let{clientX:h,currentTarget:v}=p,{[v.id]:b}=T,{width:S,x:M,max:H,min:L}=b,w=Math.max(Math.min(H/S*(h-M),H),L);if(v===g){let x=String(r[d]=Math.round(w));v.ariaValueNow=x,i.style.setProperty(`--${u}-num`,x)}else{let x=String(r.a=+w.toFixed(2));v.ariaValueNow=x,i.style.setProperty("--alpha",x)}W()},nt=()=>{let{width:p,height:h,x:v,y:b}=c.getBoundingClientRect();T.bigSliderRect.width=p,T.bigSliderRect.height=h,T.bigSliderRect.x=v,T.bigSliderRect.y=b},lt=({clientX:p,clientY:h})=>{let{bigSliderRect:v}=T,{width:b,height:S,x:M,y:H,max:L,min:w}=v,{h:x,l:B,a:E}=r;if(l===f.HSLA){let[I,X]=w,[et,J]=L,K=r.h=Math.round(Math.max(Math.min(et/b*(p-M),et),I)),Q=r.s=Math.round(J-Math.max(Math.min(J/S*(h-H),J),X));c.ariaValueNow=`${K},${Q}`,i.style.setProperty("--hue-num",String(K)),i.style.setProperty("--hsl-sat-num",String(Q)),s.#e(K,Q,B,E);return}let[R,k]=L,[j,$]=w,C=r.s=Math.round(Math.max(Math.min(R/b*(p-M),R),j)),P=r.v=Math.round(k-Math.max(Math.min(k/S*(h-H),k),$)),[,q,F]=t.HSVA2HSLA(x,C,P,E);c.ariaValueNow=`${C},${P}`,i.style.setProperty("--hsv-sat",String(C)),i.style.setProperty("--val",String(P)),i.style.setProperty("--hsl-sat-num",String(q)),i.style.setProperty("--lum-num",String(F)),s.#e(x,q,F,E)};Object.values(O).forEach((p,h)=>{let v=document.createElement("label"),b=Object.assign(document.createElement("input"),{type:"radio",name:"color-format",id:`${p}-input`,hidden:!0,checked:h===1});v.append(b,p),b.addEventListener("change",()=>{b.checked&&(s.#a=p,W())}),A.append(v),b.dispatchEvent(new Event("change"))}),m.addEventListener("change",Y),m.addEventListener("set-change",Y),g.addEventListener("pointerdown",_),g.addEventListener("pointermove",tt),V.addEventListener("pointerdown",_),V.addEventListener("pointermove",tt),c.addEventListener("pointerdown",nt),c.addEventListener("pointermove",lt),W(),s.dispatchEvent(new Event("color-picker-load")),s.#n.resolve()}get load(){return this.#n.promise}};customElements.define(U.tagName,U);export{y as AllColorFormats,O as ColorFormats,U as ColorPicker,G as ColorTypes};
