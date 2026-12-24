import{o as e}from"./rolldown-runtime-C0FnF6B9.js";import{Br as t,Gn as n,Kr as r,Ur as i,Vr as a,Wn as o,Wr as s,ai as c,bi as l,ci as u,cn as d,di as f,dn as p,fi as m,in as h,mi as g,on as _,pi as v,qr as y,si as b,sn as x,ui as S,un as C}from"./vendor-exb688RX.js";var w=e(l());g(),m();var T=e(c());y(),o(),C(),d(),h(),t(),i();function E(e){return s(`MuiCircularProgress`,e)}a(`MuiCircularProgress`,[`root`,`determinate`,`indeterminate`,`colorPrimary`,`colorSecondary`,`svg`,`circle`,`circleDeterminate`,`circleIndeterminate`,`circleDisableShrink`]),u();var D=[`className`,`color`,`disableShrink`,`size`,`style`,`thickness`,`value`,`variant`],O=e=>e,k,A,j,M,N=44,P=S(k||=O`
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
`),F=S(A||=O`
  0% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: 0;
  }

  50% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -15px;
  }

  100% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -125px;
  }
`),I=e=>{let{classes:t,variant:r,color:i,disableShrink:a}=e,o={root:[`root`,r,`color${x(i)}`],svg:[`svg`],circle:[`circle`,`circle${x(r)}`,a&&`circleDisableShrink`]};return n(o,E,t)},L=p(`span`,{name:`MuiCircularProgress`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,t[n.variant],t[`color${x(n.color)}`]]}})(({ownerState:e,theme:t})=>v({display:`inline-block`},e.variant===`determinate`&&{transition:t.transitions.create(`transform`)},e.color!==`inherit`&&{color:(t.vars||t).palette[e.color].main}),({ownerState:e})=>e.variant===`indeterminate`&&b(j||=O`
      animation: ${0} 1.4s linear infinite;
    `,P)),R=p(`svg`,{name:`MuiCircularProgress`,slot:`Svg`,overridesResolver:(e,t)=>t.svg})({display:`block`}),z=p(`circle`,{name:`MuiCircularProgress`,slot:`Circle`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.circle,t[`circle${x(n.variant)}`],n.disableShrink&&t.circleDisableShrink]}})(({ownerState:e,theme:t})=>v({stroke:`currentColor`},e.variant===`determinate`&&{transition:t.transitions.create(`stroke-dashoffset`)},e.variant===`indeterminate`&&{strokeDasharray:`80px, 200px`,strokeDashoffset:0}),({ownerState:e})=>e.variant===`indeterminate`&&!e.disableShrink&&b(M||=O`
      animation: ${0} 1.4s ease-in-out infinite;
    `,F)),B=w.forwardRef(function(e,t){let n=_({props:e,name:`MuiCircularProgress`}),{className:i,color:a=`primary`,disableShrink:o=!1,size:s=40,style:c,thickness:l=3.6,value:u=0,variant:d=`indeterminate`}=n,p=f(n,D),m=v({},n,{color:a,disableShrink:o,size:s,thickness:l,value:u,variant:d}),h=I(m),g={},y={},b={};if(d===`determinate`){let e=2*Math.PI*((N-l)/2);g.strokeDasharray=e.toFixed(3),b[`aria-valuenow`]=Math.round(u),g.strokeDashoffset=`${((100-u)/100*e).toFixed(3)}px`,y.transform=`rotate(-90deg)`}return(0,T.jsx)(L,v({className:r(h.root,i),style:v({width:s,height:s},y,c),ownerState:m,ref:t,role:`progressbar`},b,p,{children:(0,T.jsx)(R,{className:h.svg,ownerState:m,viewBox:`${N/2} ${N/2} ${N} ${N}`,children:(0,T.jsx)(z,{className:h.circle,style:g,ownerState:m,cx:N,cy:N,r:(N-l)/2,fill:`none`,strokeWidth:l})})}))});export{B as t};