import{o as e}from"./rolldown-runtime-C0FnF6B9.js";import{B as t,Cr as n,Ct as r,En as i,Er as a,Fr as o,I as s,L as c,Mn as l,On as u,P as d,Q as f,R as p,St as m,Tn as h,Tr as g,_r as _,gr as v,hr as y,jn as b,kn as x,wr as S,yr as C,z as w}from"./useTranslation-DmJbnZ8A.js";import{n as T}from"./RtlProvider-CupUG13D.js";var E=e(o());a(),S();var D=e(y());l(),m();var O=f();w(),p(),d(),h(),u();function k(e){return x(`MuiLinearProgress`,e)}i(`MuiLinearProgress`,[`root`,`colorPrimary`,`colorSecondary`,`determinate`,`indeterminate`,`buffer`,`query`,`dashed`,`dashedColorPrimary`,`dashedColorSecondary`,`bar`,`barColorPrimary`,`barColorSecondary`,`bar1Indeterminate`,`bar1Determinate`,`bar1Buffer`,`bar2Indeterminate`,`bar2Buffer`]),_();var A=[`className`,`color`,`value`,`valueBuffer`,`variant`],j=e=>e,M,N,P,F,I,L,R=4,z=C(M||=j`
  0% {
    left: -35%;
    right: 100%;
  }

  60% {
    left: 100%;
    right: -90%;
  }

  100% {
    left: 100%;
    right: -90%;
  }
`),B=C(N||=j`
  0% {
    left: -200%;
    right: 100%;
  }

  60% {
    left: 107%;
    right: -8%;
  }

  100% {
    left: 107%;
    right: -8%;
  }
`),V=C(P||=j`
  0% {
    opacity: 1;
    background-position: 0 -23px;
  }

  60% {
    opacity: 0;
    background-position: 0 -23px;
  }

  100% {
    opacity: 1;
    background-position: -200px -23px;
  }
`),H=e=>{let{classes:t,variant:n,color:i}=e,a={root:[`root`,`color${c(i)}`,n],dashed:[`dashed`,`dashedColor${c(i)}`],bar1:[`bar`,`barColor${c(i)}`,(n===`indeterminate`||n===`query`)&&`bar1Indeterminate`,n===`determinate`&&`bar1Determinate`,n===`buffer`&&`bar1Buffer`],bar2:[`bar`,n!==`buffer`&&`barColor${c(i)}`,n===`buffer`&&`color${c(i)}`,(n===`indeterminate`||n===`query`)&&`bar2Indeterminate`,n===`buffer`&&`bar2Buffer`]};return r(a,k,t)},U=(e,t)=>t===`inherit`?`currentColor`:e.vars?e.vars.palette.LinearProgress[`${t}Bg`]:e.palette.mode===`light`?(0,O.lighten)(e.palette[t].main,.62):(0,O.darken)(e.palette[t].main,.5),W=t(`span`,{name:`MuiLinearProgress`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,t[`color${c(n.color)}`],t[n.variant]]}})(({ownerState:e,theme:t})=>g({position:`relative`,overflow:`hidden`,display:`block`,height:4,zIndex:0,"@media print":{colorAdjust:`exact`},backgroundColor:U(t,e.color)},e.color===`inherit`&&e.variant!==`buffer`&&{backgroundColor:`none`,"&::before":{content:`""`,position:`absolute`,left:0,top:0,right:0,bottom:0,backgroundColor:`currentColor`,opacity:.3}},e.variant===`buffer`&&{backgroundColor:`transparent`},e.variant===`query`&&{transform:`rotate(180deg)`})),G=t(`span`,{name:`MuiLinearProgress`,slot:`Dashed`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.dashed,t[`dashedColor${c(n.color)}`]]}})(({ownerState:e,theme:t})=>{let n=U(t,e.color);return g({position:`absolute`,marginTop:0,height:`100%`,width:`100%`},e.color===`inherit`&&{opacity:.3},{backgroundImage:`radial-gradient(${n} 0%, ${n} 16%, transparent 42%)`,backgroundSize:`10px 10px`,backgroundPosition:`0 -23px`})},v(F||=j`
    animation: ${0} 3s infinite linear;
  `,V)),K=t(`span`,{name:`MuiLinearProgress`,slot:`Bar1`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.bar,t[`barColor${c(n.color)}`],(n.variant===`indeterminate`||n.variant===`query`)&&t.bar1Indeterminate,n.variant===`determinate`&&t.bar1Determinate,n.variant===`buffer`&&t.bar1Buffer]}})(({ownerState:e,theme:t})=>g({width:`100%`,position:`absolute`,left:0,bottom:0,top:0,transition:`transform 0.2s linear`,transformOrigin:`left`,backgroundColor:e.color===`inherit`?`currentColor`:(t.vars||t).palette[e.color].main},e.variant===`determinate`&&{transition:`transform .${R}s linear`},e.variant===`buffer`&&{zIndex:1,transition:`transform .${R}s linear`}),({ownerState:e})=>(e.variant===`indeterminate`||e.variant===`query`)&&v(I||=j`
      width: auto;
      animation: ${0} 2.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite;
    `,z)),q=t(`span`,{name:`MuiLinearProgress`,slot:`Bar2`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.bar,t[`barColor${c(n.color)}`],(n.variant===`indeterminate`||n.variant===`query`)&&t.bar2Indeterminate,n.variant===`buffer`&&t.bar2Buffer]}})(({ownerState:e,theme:t})=>g({width:`100%`,position:`absolute`,left:0,bottom:0,top:0,transition:`transform 0.2s linear`,transformOrigin:`left`},e.variant!==`buffer`&&{backgroundColor:e.color===`inherit`?`currentColor`:(t.vars||t).palette[e.color].main},e.color===`inherit`&&{opacity:.3},e.variant===`buffer`&&{backgroundColor:U(t,e.color),transition:`transform .${R}s linear`}),({ownerState:e})=>(e.variant===`indeterminate`||e.variant===`query`)&&v(L||=j`
      width: auto;
      animation: ${0} 2.1s cubic-bezier(0.165, 0.84, 0.44, 1) 1.15s infinite;
    `,B)),J=E.forwardRef(function(e,t){let r=s({props:e,name:`MuiLinearProgress`}),{className:i,color:a=`primary`,value:o,valueBuffer:c,variant:l=`indeterminate`}=r,u=n(r,A),d=g({},r,{color:a,variant:l}),f=H(d),p=T(),m={},h={bar1:{},bar2:{}};if((l===`determinate`||l===`buffer`)&&o!==void 0){m[`aria-valuenow`]=Math.round(o),m[`aria-valuemin`]=0,m[`aria-valuemax`]=100;let e=o-100;p&&(e=-e),h.bar1.transform=`translateX(${e}%)`}if(l===`buffer`&&c!==void 0){let e=(c||0)-100;p&&(e=-e),h.bar2.transform=`translateX(${e}%)`}return(0,D.jsxs)(W,g({className:b(f.root,i),ownerState:d,role:`progressbar`},m,{ref:t},u,{children:[l===`buffer`?(0,D.jsx)(G,{className:f.dashed,ownerState:d}):null,(0,D.jsx)(K,{className:f.bar1,ownerState:d,style:h.bar1}),l===`determinate`?null:(0,D.jsx)(q,{className:f.bar2,ownerState:d,style:h.bar2})]}))}),Y=e=>`roll${Math.floor(Math.max(e,0)/4)+1}`;export{J as n,Y as t};