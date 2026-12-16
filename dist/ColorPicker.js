var rt=`#cont[type="HSVA"] {
  #hsv-sliders {
    display: flex;
  }

  #sliders {
    --alpha-dyn: 1;
    --lum-dyn: 50%;
  }
}

#cont[type="HSLA"] {
  #hsl-sliders {
    display: flex;
  }

  #sliders {
    --alpha-dyn: var(--alpha);
    --lum-dyn: var(--lum);
  }
}

#cont {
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
  --bg-grid: url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%20-0.5%204%204%22%20shape-rendering%3D%22crispEdges%22%3E%0A%3Cmetadata%3EMade%20with%20Pixels%20to%20Svg%20https%3A%2F%2Fcodepen.io%2Fshshaw%2Fpen%2FXbxvNj%3C%2Fmetadata%3E%0A%3Cpath%20stroke%3D%22%23595959%22%20d%3D%22M1%200h1M3%200h1M0%201h1M2%203h1%22%20%2F%3E%0A%3Cpath%20stroke%3D%22%23585859%22%20d%3D%22M2%201h1M0%203h1%22%20%2F%3E%0A%3Cpath%20stroke%3D%22%23585958%22%20d%3D%22M1%202h1%22%20%2F%3E%0A%3Cpath%20stroke%3D%22%23595858%22%20d%3D%22M3%202h1%22%20%2F%3E%0A%3C%2Fsvg%3E');
  * {
    box-sizing: border-box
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

#hsv-sliders, #hsl-sliders {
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
      transparent
    ),
    linear-gradient(
      to left,
      hsla(var(--hue), 100%, 50%, var(--alpha)),
      rgba(255, 255, 255, var(--alpha))
    ),
    var(--bg-grid);
  background-size: auto, auto, 17px;

  .slider-thumb {
    left: calc(1% * var(--hsv-sat));
    bottom: calc(1% * var(--val));
    transform: translate(-10px, 10px);
    background-color: var(--color)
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
      rgba(0, 0, 0, 0)
    ),
    linear-gradient(
      to right,
      var(--hue-color)
    ),
    var(--bg-grid);
  background-size: auto, auto, 17px;

  .slider-thumb {
    left: calc(100% / 360 * var(--hue));
    bottom: var(--hsl-sat);
    transform: translate(-10px, 10px);
    background-color: var(--color)
  }
}

#hue-slider, #lum-slider, #alpha-slider {
  touch-action: none;
  margin: 0 15px;
  height: 20px;
  border-radius: 10px;
  position: relative;
}

#hue-slider {
  margin-top: 1em;
  background: linear-gradient(
    to right,
    var(--hue-color)
  );

  .slider-thumb {
    left: calc(100% / 360 * var(--hue));
    background-color: hsl(var(--hue), 100%, 50%);
  }
}

#lum-slider {
  margin-top: 1em;
  background: linear-gradient(
    to right,
    hsl(0, 0%, 0%),
    hsl(var(--hue), var(--hsl-sat), 50%),
    hsl(0, 0%, 100%)
  );

  .slider-thumb {
    left: var(--lum);
    background-color: var(--solid-color);
  }
}

#alpha-slider {
  margin-top: calc(0.5em - 2px);
  background: 
    linear-gradient(to right, transparent, var(--solid-color)),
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
  display: block
}

#color-input {
  color: #fff;
  border: none;
  outline: none;
  background-color: transparent;
  text-align: center;
  font-family: monospace;
  font-size: 12px
}`;var at=`<div id="cont">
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
</div>`;var D=(N,a=document)=>a.querySelector(N),ut="[0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-9][0-9]|3[0-5][0-9]|360",Z="[0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5]",st="[0-9]|[1-9][0-9]|100",ot="0.([1-9]|[0-9][1-9]|[1-9][0-9])|1",z=["0","0","0","0"],y={HSLA:"HSLA",HSVA:"HSVA",RGBA:"RGBA",HEX:"HEX"},x={[y.HSLA]:y.HSLA,[y.HSVA]:y.HSVA},O={[y.RGBA]:y.RGBA,[y.HEX]:y.HEX,[y.HSLA]:y.HSLA},G={string:"string",array:"array",object:"object"},U=class N extends HTMLElement{static tagName="color-picker";static globalStyleSheet=new CSSStyleSheet;static styleSheet=new CSSStyleSheet;static colorCheckers={HSLA:new RegExp(`^(${ut})(,(\\s+)?|\\s+)(${st})(%)?(,(\\s+)?|\\s+)(${st})(%)?((,(\\s+)?|\\s+)(${ot}))?$`),RGBA:new RegExp(`^(${Z})(,(\\s+)?|\\s+)(${Z})(,(\\s+)?|\\s+)(${Z})((,(\\s+)?|\\s+)(${ot}))?$`),HEX:/^#?([a-f0-9]{8}|[a-f0-9]{6}|[a-f0-9]{4}|[a-f0-9]{3})$/i};static convertions={HSVA2RGBA:((a,t,o,s)=>{t/=100,o/=100;let r=o*t,n=r*(1-Math.abs(a/60%2-1)),e=o-r,l=0,u=0,i=0;return a<60?(l=r,u=n):a<120?(l=n,u=r):a<180?(u=r,i=n):a<240?(u=n,i=r):a<300?(l=n,i=r):(l=r,i=n),[Math.round((l+e)*255),Math.round((u+e)*255),Math.round((i+e)*255),s]}),HSVA2HSLA:((a,t,o,s)=>{let r=(200-t)*o/100;return[a,r===0||r===200?0:Math.round(t*o/(r<=100?r:200-r)),Math.round(r/2),s]}),HSLA2HSVA:((a,t,o,s)=>{let r=t*(o<50?o:100-o),n=o+r/100;return[a,Math.round(o===0?t:2*r/n),Math.round(n),s]}),HSLA2RGBA:((a,t,o,s)=>{if(a/=360,t/=100,o/=100,t===0){let l=Math.round(o*255);return[l,l,l,s]}let r=[0,0,0],n=o<.5?o*(1+t):o+t-o*t,e=2*o-n;for(let l=0;l<3;l++){let u=0,i=a+1/3*(l+1);i<0&&i++,i>1&&i--,6*i<1?u=e+(n-e)*6*i:2*i<1?u=n:3*i<2?u=e+(n-e)*(2/3-i)*6:u=e,r[l]=Math.round(u*255)}return[r[0],r[2],r[1],s]}),RGBA2HSLA:((a,t,o,s)=>{a/=255,t/=255,o/=255;let r=Math.min(a,t,o),n=Math.max(a,t,o),e=n-r,l=0,u=0;switch(n){case r:{l=0;break}case a:{l=(t-o)/e;break}case t:{l=2+(o-a)/e;break}case o:{l=4+(a-t)/e;break}}let i=Math.min(l*60,360);i<0&&(i+=360);let h=(r+n)/2;return n===r?u=0:h<=.5?u=e/(n+r):u=e/(2-n-r),[Math.round(i),Math.round(u*100),Math.round(h*100),s]}),RGBA2HSVA:((a,t,o,s)=>{let r=0,n=0,e=a/255,l=t/255,u=o/255,i=Math.max(e,l,u),h=i-Math.min(e,l,u),d=c=>(i-c)/6/h+1/2,S=c=>Math.round(Math.round(c*100)/100);if(h==0)r=n=0;else{n=h/i;let c=d(e),g=d(l),A=d(u);e===i?r=A-g:l===i?r=1/3+c-A:u===i&&(r=2/3+g-c),r<0?r+=1:r>1&&(r-=1)}return[Math.round(r*360),S(n*100),S(i*100),s]}),HEX2RGBA:a=>{let t=a.startsWith("#")?0:1,o=a.length===4-t;if(o||a.length===7-t){let l=(a.match(o?/[0-9a-f]/gi:/[0-9a-f]{2}/gi)??z).map(u=>u.padEnd(2,u));return[...l.map(u=>Number.parseInt(u,16)),1,`#${l.join("")}ff`.toLowerCase()]}let[s,r,n,e]=(a.match(a.length===5-t?/[0-9a-f]/gi:/[0-9a-f]{2}/gi)??z).map(l=>l.padEnd(2,l));return[Number.parseInt(s,16),Number.parseInt(r,16),Number.parseInt(n,16),+(1/255*Number.parseInt(e,16)).toFixed(2),`#${s}${r}${n}${e}`.toLowerCase()]}};static strToRound=a=>Math.round(+a);static numToHex=a=>a.toString(16).padStart(2,"0");#o={h:0,s:0,v:0,l:0,a:0};#r=null;#a=O.HSLA;#s=x.HSLA;#t="";constructor(){super();let{styleSheet:a,globalStyleSheet:t,tagName:o}=N,s=this.attachShadow({mode:"open"}),r=this.getAttribute("type")?.toUpperCase()??x.HSLA,n=r===x.HSLA||r===x.HSVA?r:x.HSLA;this.#s=n,s.innerHTML=at,s.lastElementChild?.setAttribute("type",n),document.adoptedStyleSheets.includes(t)||(document.adoptedStyleSheets.push(t),t.replaceSync(`${o} {
        --picker-width: 280px; 
        width: var(--picker-width)
      }`)),a.replaceSync(rt),s.adoptedStyleSheets.push(a),s.lastElementChild?.clientHeight,this.#n()}getColor(a,t=G.string){let o=this.#o,s=this.#s,{convertions:r,numToHex:n}=N,{h:e,s:l,l:u,v:i,a:h}=o;if(a===y.HSVA){let[,g,A]=s===x.HSVA?[0,l,i]:r.HSLA2HSVA(e,l,u,h);return t===G.object?{h:e,s:g,v:A,a:h}:t===G.array?[e,g,A,h]:`hsva(${e}, ${g}%, ${A}%, ${h})`}if(a===y.HSLA){let[,g,A]=s===x.HSLA?[0,l,u]:r.HSVA2HSLA(e,l,i,h);return t===G.object?{h:e,s:g,l:A,a:h}:t===G.array?[e,g,A,h]:`hsla(${e}, ${g}%, ${A}%, ${h})`}let[d,S,c]=s===x.HSLA?r.HSLA2RGBA(e,l,u,h):r.HSVA2RGBA(e,l,i,h);if(a===y.RGBA)return t===G.object?{r:d,g:S,b:c,a:h}:t===G.array?[d,S,c,h]:`rgba(${d}, ${S}, ${c}, ${h})`;if(a===y.HEX)return"#"+[d,S,c,Math.round(h*255)].map(n).join("");throw new Error("Invalid color format. Input: "+a)}setColor(a,t){let{convertions:o}=N,s=this.#r;if(a===y.HEX){let i=new CustomEvent("set-change",{detail:a});s.value=String(t),s.dispatchEvent(i);return}if(typeof t=="string"&&(t=(t.match(/(0\.\d+|\d+)/g)??z).map(Number)),a===y.RGBA){t=t;let[i,h,d,S]=Array.isArray(t)?t.map(Number):[t.r,t.g,t.b,t.a],c=new CustomEvent("set-change",{detail:a});s.value=`${i}, ${h}, ${d}, ${S}`,s.dispatchEvent(c);return}if(a!==y.HSLA&&a!==y.HSVA)throw new Error("Invalid color format. Input: "+a);if(a===y.HSVA){t=t;let[i,h,d,S]=Array.isArray(t)?t.map(Number):[t.h,t.s,t.v,t.a],[,c,g]=o.HSVA2HSLA(i,h,d,S);t=[i,c,g,S]}t=t;let[r,n,e,l]=Array.isArray(t)?t.map(Number):[t.h,t.s,t.l,t.a],u=new CustomEvent("set-change",{detail:O.HSLA});s.value=`${r}, ${n}%, ${e}%, ${l}`,s.dispatchEvent(u)}#e(a,t,o,s){let{convertions:r,numToHex:n}=N,e=this.#r,l=this.#a;if(l===O.HSLA){let[d,S,c]=[a,t,o].map(Math.round);e.value=this.#t=`${d}, ${S}%, ${c}%, ${s}`;return}let[u,i,h]=r.HSLA2RGBA(a,t,o,s);if(l===O.RGBA){e.value=this.#t=`${u}, ${i}, ${h}, ${s}`;return}e.value=this.#t="#"+[u,i,h,Math.round(255*s)].map(n).join("")}#n(){let{colorCheckers:a,convertions:t,strToRound:o}=N,s=this,r=this.shadowRoot,n=this.#s,e=this.#o,l=n===x.HSVA?"sat-val":"hue-sat",u=n===x.HSVA?"hue":"lum",i=u[0],h=s.#r=D("#color-input",r),d=D("#cont",r),S=D("#formats",r),c=D(`#${l}-slider`,r),g=D(`#${u}-slider`,r),A=D("#alpha-slider",r),P={bigSliderRect:(()=>{let{width:p,height:m,x:v,y:b}=c.getBoundingClientRect(),{ariaValueMin:f,ariaValueMax:L,ariaValueNow:C}=c,V=(C??"0,0").split(","),$={width:p,height:m,x:v,y:b,min:(f??"0,0").split(",").map(o),max:(L??"0,0").split(",").map(o)};if(n===x.HSLA){let[R,j]=V;return e.h=+R,e.s=+j,d.style.setProperty("--hue-num",R),d.style.setProperty("--hsl-sat-num",j),$}let[H,B]=V.map(o),[,E,k]=t.HSVA2HSLA(360,H,B,1);return e.s=H,e.v=B,d.style.setProperty("--hsl-sat-num",String(E)),d.style.setProperty("--lum-num",String(k)),d.style.setProperty("--hsv-sat",String(H)),d.style.setProperty("--val",String(B)),$})(),[g.id]:(()=>{let{width:p,x:m}=g.getBoundingClientRect(),{ariaValueMin:v,ariaValueMax:b,ariaValueNow:f}=g;return d.style.setProperty(`--${u}-num`,String(e[i]=+(f??"0"))),{width:p,x:m,min:+(v??"0"),max:+(b??"0")}})(),[A.id]:(()=>{let{width:p,x:m}=A.getBoundingClientRect(),{ariaValueMin:v,ariaValueMax:b,ariaValueNow:f}=A;return d.style.setProperty("--alpha",String(e.a=+(f??"0"))),{width:p,x:m,min:+(v??"0"),max:+(b??"0")}})()},W=()=>{let{h:p,s:m,v,l:b,a:f}=e;if(n===x.HSLA){s.#e(p,m,b,f);return}let[,L,C]=t.HSVA2HSLA(p,m,v,f);s.#e(p,L,C,f)},Y=p=>{let{value:m}=h,v=p instanceof CustomEvent?p.detail:s.#a,b=a[v],f=s.#t;if(!b.test(m))throw h.value=f,new Error("Invalid color format. Input: "+m);if(v===O.HSLA){let[M,w,T,q="1"]=m.match(/(0.\d+|\d+)/g)??z,F=String(+(+q).toFixed(2));if(h.value=s.#t=`${M}, ${w}%, ${T}%, ${F}`,A.ariaValueNow=F,d.style.setProperty("--hue-num",M),d.style.setProperty("--hsl-sat-num",w),d.style.setProperty("--lum-num",T),d.style.setProperty("--alpha",F),e.h=+M,e.s=+w,e.l=+T,e.a=+F,n===x.HSVA){let[,I,X]=t.HSLA2HSVA(+M,+w,+T,+F);d.style.setProperty("--hsv-sat",String(I)),d.style.setProperty("--val",String(X)),c.ariaValueNow=`${I},${X}`,g.ariaValueNow=M,e.s=I,e.v=X;return}c.ariaValueNow=`${M},${w}`,g.ariaValueNow=T;return}let L=v===O.HEX,[C,V,$,H=1,B]=L?t.HEX2RGBA(m):(m.match(/(0\.\d+|\d+)/g)??z).map(Number),E=+H.toFixed(2),[k,R,j]=t.RGBA2HSLA(C,V,$,E);if(A.ariaValueNow=String(E),h.value=s.#t=L?B:`${C}, ${V}, ${$}, ${E}`,e.h=k,e.s=R,e.l=j,e.a=E,d.style.setProperty("--hue-num",String(k)),d.style.setProperty("--hsl-sat-num",String(R)),d.style.setProperty("--lum-num",String(j)),d.style.setProperty("--alpha",String(E)),n===x.HSVA){let[,M,w]=t.RGBA2HSVA(C,V,$,E);c.ariaValueNow=`${M},${w}`,g.ariaValueNow=String(k),e.s=M,e.v=w,d.style.setProperty("--hsv-sat",String(M)),d.style.setProperty("--val",String(w));return}c.ariaValueNow=`${k},${R}`,g.ariaValueNow=String(j)},_=({target:p})=>{let m=p.closest("[role=slider]"),{width:v,x:b}=m.getBoundingClientRect();P[m.id].width=v,P[m.id].x=b},tt=p=>{let{clientX:m,currentTarget:v}=p,{[v.id]:b}=P,{width:f,x:L,max:C,min:V}=b,$=Math.max(Math.min(C/f*(m-L),C),V);if(v===g){let H=String(e[i]=Math.round($));v.ariaValueNow=H,d.style.setProperty(`--${u}-num`,H)}else{let H=String(e.a=+$.toFixed(2));v.ariaValueNow=H,d.style.setProperty("--alpha",H)}W()},nt=()=>{let{width:p,height:m,x:v,y:b}=c.getBoundingClientRect();P.bigSliderRect.width=p,P.bigSliderRect.height=m,P.bigSliderRect.x=v,P.bigSliderRect.y=b},lt=({clientX:p,clientY:m})=>{let{bigSliderRect:v}=P,{width:b,height:f,x:L,y:C,max:V,min:$}=v,{h:H,l:B,a:E}=e;if(n===x.HSLA){let[I,X]=$,[et,J]=V,K=e.h=Math.round(Math.max(Math.min(et/b*(p-L),et),I)),Q=e.s=Math.round(J-Math.max(Math.min(J/f*(m-C),J),X));c.ariaValueNow=`${K},${Q}`,d.style.setProperty("--hue-num",String(K)),d.style.setProperty("--hsl-sat-num",String(Q)),s.#e(K,Q,B,E);return}let[k,R]=V,[j,M]=$,w=e.s=Math.round(Math.max(Math.min(k/b*(p-L),k),j)),T=e.v=Math.round(R-Math.max(Math.min(R/f*(m-C),R),M)),[,q,F]=t.HSVA2HSLA(H,w,T,E);c.ariaValueNow=`${w},${T}`,d.style.setProperty("--hsv-sat",String(w)),d.style.setProperty("--val",String(T)),d.style.setProperty("--hsl-sat-num",String(q)),d.style.setProperty("--lum-num",String(F)),s.#e(H,q,F,E)};Object.values(O).forEach((p,m)=>{let v=document.createElement("label"),b=Object.assign(document.createElement("input"),{type:"radio",name:"color-format",id:`${p}-input`,hidden:!0,checked:m===1});v.append(b,p),b.addEventListener("change",()=>{b.checked&&(s.#a=p,W())}),S.append(v),b.dispatchEvent(new Event("change"))}),h.addEventListener("change",Y),h.addEventListener("set-change",Y),g.addEventListener("pointerdown",_),g.addEventListener("pointermove",tt),A.addEventListener("pointerdown",_),A.addEventListener("pointermove",tt),c.addEventListener("pointerdown",nt),c.addEventListener("pointermove",lt),W()}};customElements.define(U.tagName,U);export{y as AllColorFormats,O as ColorFormats,U as ColorPicker,G as ColorTypes};
