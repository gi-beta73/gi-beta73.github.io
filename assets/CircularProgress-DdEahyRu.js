import{o as e}from"./rolldown-runtime-eil0g4P7.js";import{$r as t,Ai as n,Mi as r,Oi as i,Xr as a,Zr as o,_i as s,_n as c,bi as l,bn as u,ei as d,er as f,gn as p,hi as m,ji as h,ki as g,mn as _,ni as v,ri as y,tr as b,vi as x,vn as S,xn as C}from"./vendor-nnMZuSEU.js";r(),n();var w=e(i()),T=e(m());y(),f(),u(),S(),_(),a(),t();function E(e){return d(`MuiCircularProgress`,e)}o(`MuiCircularProgress`,[`root`,`determinate`,`indeterminate`,`colorPrimary`,`colorSecondary`,`svg`,`circle`,`circleDeterminate`,`circleIndeterminate`,`circleDisableShrink`]),x();var D=[`className`,`color`,`disableShrink`,`size`,`style`,`thickness`,`value`,`variant`],O=e=>e,k,A,j,M,N=44,P=l(k||=O`
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
`),F=l(A||=O`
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
`),I=e=>{let{classes:t,variant:n,color:r,disableShrink:i}=e,a={root:[`root`,n,`color${c(r)}`],svg:[`svg`],circle:[`circle`,`circle${c(n)}`,i&&`circleDisableShrink`]};return b(a,E,t)},L=C(`span`,{name:`MuiCircularProgress`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,t[n.variant],t[`color${c(n.color)}`]]}})(({ownerState:e,theme:t})=>h({display:`inline-block`},e.variant===`determinate`&&{transition:t.transitions.create(`transform`)},e.color!==`inherit`&&{color:(t.vars||t).palette[e.color].main}),({ownerState:e})=>e.variant===`indeterminate`&&s(j||=O`
      animation: ${0} 1.4s linear infinite;
    `,P)),R=C(`svg`,{name:`MuiCircularProgress`,slot:`Svg`,overridesResolver:(e,t)=>t.svg})({display:`block`}),z=C(`circle`,{name:`MuiCircularProgress`,slot:`Circle`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.circle,t[`circle${c(n.variant)}`],n.disableShrink&&t.circleDisableShrink]}})(({ownerState:e,theme:t})=>h({stroke:`currentColor`},e.variant===`determinate`&&{transition:t.transitions.create(`stroke-dashoffset`)},e.variant===`indeterminate`&&{strokeDasharray:`80px, 200px`,strokeDashoffset:0}),({ownerState:e})=>e.variant===`indeterminate`&&!e.disableShrink&&s(M||=O`
      animation: ${0} 1.4s ease-in-out infinite;
    `,F)),B=w.forwardRef(function(e,t){let n=p({props:e,name:`MuiCircularProgress`}),{className:r,color:i=`primary`,disableShrink:a=!1,size:o=40,style:s,thickness:c=3.6,value:l=0,variant:u=`indeterminate`}=n,d=g(n,D),f=h({},n,{color:i,disableShrink:a,size:o,thickness:c,value:l,variant:u}),m=I(f),_={},y={},b={};if(u===`determinate`){let e=2*Math.PI*((N-c)/2);_.strokeDasharray=e.toFixed(3),b[`aria-valuenow`]=Math.round(l),_.strokeDashoffset=`${((100-l)/100*e).toFixed(3)}px`,y.transform=`rotate(-90deg)`}return(0,T.jsx)(L,h({className:v(m.root,r),style:h({width:o,height:o},y,s),ownerState:f,ref:t,role:`progressbar`},b,d,{children:(0,T.jsx)(R,{className:m.svg,ownerState:f,viewBox:`${N/2} ${N/2} ${N} ${N}`,children:(0,T.jsx)(z,{className:m.circle,style:_,ownerState:f,cx:N,cy:N,r:(N-c)/2,fill:`none`,strokeWidth:c})})}))});export{B as t};