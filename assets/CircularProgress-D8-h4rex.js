import{o as e}from"./rolldown-runtime-C0FnF6B9.js";import{u as t}from"./useTranslation-BN8wiJsN.js";import{A as n,Cn as r,D as i,O as a,T as o,_n as s,_r as c,bn as l,cr as u,dr as d,gr as f,hr as p,j as m,k as h,lr as g,mt as _,pt as v,sr as y,vn as b,vr as x,wn as S,xn as C}from"./CardThemed-xZNMmx1d.js";var w=e(t());x(),f();var T=e(y());S(),v(),n(),h(),o(),s(),l();function E(e){return C(`MuiCircularProgress`,e)}b(`MuiCircularProgress`,[`root`,`determinate`,`indeterminate`,`colorPrimary`,`colorSecondary`,`svg`,`circle`,`circleDeterminate`,`circleIndeterminate`,`circleDisableShrink`]),g();var D=[`className`,`color`,`disableShrink`,`size`,`style`,`thickness`,`value`,`variant`],O=e=>e,k,A,j,M,N=44,P=d(k||=O`
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
`),F=d(A||=O`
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
`),I=e=>{let{classes:t,variant:n,color:r,disableShrink:i}=e,o={root:[`root`,n,`color${a(r)}`],svg:[`svg`],circle:[`circle`,`circle${a(n)}`,i&&`circleDisableShrink`]};return _(o,E,t)},L=m(`span`,{name:`MuiCircularProgress`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,t[n.variant],t[`color${a(n.color)}`]]}})(({ownerState:e,theme:t})=>c({display:`inline-block`},e.variant===`determinate`&&{transition:t.transitions.create(`transform`)},e.color!==`inherit`&&{color:(t.vars||t).palette[e.color].main}),({ownerState:e})=>e.variant===`indeterminate`&&u(j||=O`
      animation: ${0} 1.4s linear infinite;
    `,P)),R=m(`svg`,{name:`MuiCircularProgress`,slot:`Svg`,overridesResolver:(e,t)=>t.svg})({display:`block`}),z=m(`circle`,{name:`MuiCircularProgress`,slot:`Circle`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.circle,t[`circle${a(n.variant)}`],n.disableShrink&&t.circleDisableShrink]}})(({ownerState:e,theme:t})=>c({stroke:`currentColor`},e.variant===`determinate`&&{transition:t.transitions.create(`stroke-dashoffset`)},e.variant===`indeterminate`&&{strokeDasharray:`80px, 200px`,strokeDashoffset:0}),({ownerState:e})=>e.variant===`indeterminate`&&!e.disableShrink&&u(M||=O`
      animation: ${0} 1.4s ease-in-out infinite;
    `,F)),B=w.forwardRef(function(e,t){let n=i({props:e,name:`MuiCircularProgress`}),{className:a,color:o=`primary`,disableShrink:s=!1,size:l=40,style:u,thickness:d=3.6,value:f=0,variant:m=`indeterminate`}=n,h=p(n,D),g=c({},n,{color:o,disableShrink:s,size:l,thickness:d,value:f,variant:m}),_=I(g),v={},y={},b={};if(m===`determinate`){let e=2*Math.PI*((N-d)/2);v.strokeDasharray=e.toFixed(3),b[`aria-valuenow`]=Math.round(f),v.strokeDashoffset=`${((100-f)/100*e).toFixed(3)}px`,y.transform=`rotate(-90deg)`}return(0,T.jsx)(L,c({className:r(_.root,a),style:c({width:l,height:l},y,u),ownerState:g,ref:t,role:`progressbar`},b,h,{children:(0,T.jsx)(R,{className:_.svg,ownerState:g,viewBox:`${N/2} ${N/2} ${N} ${N}`,children:(0,T.jsx)(z,{className:_.circle,style:v,ownerState:g,cx:N,cy:N,r:(N-d)/2,fill:`none`,strokeWidth:d})})}))});export{B as t};