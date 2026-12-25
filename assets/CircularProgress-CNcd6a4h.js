import{o as e}from"./rolldown-runtime-eil0g4P7.js";import{Ci as t,Jn as n,Kr as r,Ur as i,Wr as a,Xr as o,Yr as s,_i as c,ci as l,di as u,dn as d,gi as f,hi as p,ln as m,mi as h,mn as g,pi as _,pn as v,qn as y,qr as b,sn as x,ui as S,un as C}from"./vendor-nnMZuSEU.js";var w=e(t());c(),p();var T=e(l());o(),y(),v(),d(),x(),i(),r();function E(e){return b(`MuiCircularProgress`,e)}a(`MuiCircularProgress`,[`root`,`determinate`,`indeterminate`,`colorPrimary`,`colorSecondary`,`svg`,`circle`,`circleDeterminate`,`circleIndeterminate`,`circleDisableShrink`]),u();var D=[`className`,`color`,`disableShrink`,`size`,`style`,`thickness`,`value`,`variant`],O=e=>e,k,A,j,M,N=44,P=_(k||=O`
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
`),F=_(A||=O`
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
`),I=e=>{let{classes:t,variant:r,color:i,disableShrink:a}=e,o={root:[`root`,r,`color${C(i)}`],svg:[`svg`],circle:[`circle`,`circle${C(r)}`,a&&`circleDisableShrink`]};return n(o,E,t)},L=g(`span`,{name:`MuiCircularProgress`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,t[n.variant],t[`color${C(n.color)}`]]}})(({ownerState:e,theme:t})=>f({display:`inline-block`},e.variant===`determinate`&&{transition:t.transitions.create(`transform`)},e.color!==`inherit`&&{color:(t.vars||t).palette[e.color].main}),({ownerState:e})=>e.variant===`indeterminate`&&S(j||=O`
      animation: ${0} 1.4s linear infinite;
    `,P)),R=g(`svg`,{name:`MuiCircularProgress`,slot:`Svg`,overridesResolver:(e,t)=>t.svg})({display:`block`}),z=g(`circle`,{name:`MuiCircularProgress`,slot:`Circle`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.circle,t[`circle${C(n.variant)}`],n.disableShrink&&t.circleDisableShrink]}})(({ownerState:e,theme:t})=>f({stroke:`currentColor`},e.variant===`determinate`&&{transition:t.transitions.create(`stroke-dashoffset`)},e.variant===`indeterminate`&&{strokeDasharray:`80px, 200px`,strokeDashoffset:0}),({ownerState:e})=>e.variant===`indeterminate`&&!e.disableShrink&&S(M||=O`
      animation: ${0} 1.4s ease-in-out infinite;
    `,F)),B=w.forwardRef(function(e,t){let n=m({props:e,name:`MuiCircularProgress`}),{className:r,color:i=`primary`,disableShrink:a=!1,size:o=40,style:c,thickness:l=3.6,value:u=0,variant:d=`indeterminate`}=n,p=h(n,D),g=f({},n,{color:i,disableShrink:a,size:o,thickness:l,value:u,variant:d}),_=I(g),v={},y={},b={};if(d===`determinate`){let e=2*Math.PI*((N-l)/2);v.strokeDasharray=e.toFixed(3),b[`aria-valuenow`]=Math.round(u),v.strokeDashoffset=`${((100-u)/100*e).toFixed(3)}px`,y.transform=`rotate(-90deg)`}return(0,T.jsx)(L,f({className:s(_.root,r),style:f({width:o,height:o},y,c),ownerState:g,ref:t,role:`progressbar`},b,p,{children:(0,T.jsx)(R,{className:_.svg,ownerState:g,viewBox:`${N/2} ${N/2} ${N} ${N}`,children:(0,T.jsx)(z,{className:_.circle,style:v,ownerState:g,cx:N,cy:N,r:(N-l)/2,fill:`none`,strokeWidth:l})})}))});export{B as t};