import{o as e}from"./rolldown-runtime-C0FnF6B9.js";import{$r as t,Ci as n,Ei as r,Ii as i,Jr as a,Ti as o,Xn as s,Xr as c,Zn as l,Zr as u,_i as d,bi as f,cn as p,dn as m,ei as h,fn as g,hi as _,hn as v,mn as y,qr as b,un as x,vi as S,wi as C}from"./vendor-CSuUKt6k.js";var w=e(i());r(),C();var T=e(_());h(),s(),y(),g(),p(),b(),c();function E(e){return u(`MuiCircularProgress`,e)}a(`MuiCircularProgress`,[`root`,`determinate`,`indeterminate`,`colorPrimary`,`colorSecondary`,`svg`,`circle`,`circleDeterminate`,`circleIndeterminate`,`circleDisableShrink`]),S();var D=[`className`,`color`,`disableShrink`,`size`,`style`,`thickness`,`value`,`variant`],O=e=>e,k,A,j,M,N=44,P=f(k||=O`
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
`),F=f(A||=O`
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
`),I=e=>{let{classes:t,variant:n,color:r,disableShrink:i}=e,a={root:[`root`,n,`color${m(r)}`],svg:[`svg`],circle:[`circle`,`circle${m(n)}`,i&&`circleDisableShrink`]};return l(a,E,t)},L=v(`span`,{name:`MuiCircularProgress`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,t[n.variant],t[`color${m(n.color)}`]]}})(({ownerState:e,theme:t})=>o({display:`inline-block`},e.variant===`determinate`&&{transition:t.transitions.create(`transform`)},e.color!==`inherit`&&{color:(t.vars||t).palette[e.color].main}),({ownerState:e})=>e.variant===`indeterminate`&&d(j||=O`
      animation: ${0} 1.4s linear infinite;
    `,P)),R=v(`svg`,{name:`MuiCircularProgress`,slot:`Svg`,overridesResolver:(e,t)=>t.svg})({display:`block`}),z=v(`circle`,{name:`MuiCircularProgress`,slot:`Circle`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.circle,t[`circle${m(n.variant)}`],n.disableShrink&&t.circleDisableShrink]}})(({ownerState:e,theme:t})=>o({stroke:`currentColor`},e.variant===`determinate`&&{transition:t.transitions.create(`stroke-dashoffset`)},e.variant===`indeterminate`&&{strokeDasharray:`80px, 200px`,strokeDashoffset:0}),({ownerState:e})=>e.variant===`indeterminate`&&!e.disableShrink&&d(M||=O`
      animation: ${0} 1.4s ease-in-out infinite;
    `,F)),B=w.forwardRef(function(e,r){let i=x({props:e,name:`MuiCircularProgress`}),{className:a,color:s=`primary`,disableShrink:c=!1,size:l=40,style:u,thickness:d=3.6,value:f=0,variant:p=`indeterminate`}=i,m=n(i,D),h=o({},i,{color:s,disableShrink:c,size:l,thickness:d,value:f,variant:p}),g=I(h),_={},v={},y={};if(p===`determinate`){let e=2*Math.PI*((N-d)/2);_.strokeDasharray=e.toFixed(3),y[`aria-valuenow`]=Math.round(f),_.strokeDashoffset=`${((100-f)/100*e).toFixed(3)}px`,v.transform=`rotate(-90deg)`}return(0,T.jsx)(L,o({className:t(g.root,a),style:o({width:l,height:l},v,u),ownerState:h,ref:r,role:`progressbar`},y,m,{children:(0,T.jsx)(R,{className:g.svg,ownerState:h,viewBox:`${N/2} ${N/2} ${N} ${N}`,children:(0,T.jsx)(z,{className:g.circle,style:_,ownerState:h,cx:N,cy:N,r:(N-d)/2,fill:`none`,strokeWidth:d})})}))});export{B as t};