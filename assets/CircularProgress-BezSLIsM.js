import{o as e}from"./rolldown-runtime-eil0g4P7.js";import{$r as t,Ci as n,Si as r,Ti as i,Xr as a,Zr as o,_i as s,_n as c,bi as l,bn as u,ei as d,er as f,gn as p,hi as m,mn as h,ni as g,ri as _,tr as v,vi as y,vn as b,wi as x,xi as S,xn as C}from"./vendor-nnMZuSEU.js";i(),n();var w=e(S()),T=e(m());_(),f(),u(),b(),h(),a(),t();function E(e){return d(`MuiCircularProgress`,e)}o(`MuiCircularProgress`,[`root`,`determinate`,`indeterminate`,`colorPrimary`,`colorSecondary`,`svg`,`circle`,`circleDeterminate`,`circleIndeterminate`,`circleDisableShrink`]),y();var D=[`className`,`color`,`disableShrink`,`size`,`style`,`thickness`,`value`,`variant`],O=e=>e,k,A,j,M,N=44,P=l(k||=O`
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
`),I=e=>{let{classes:t,variant:n,color:r,disableShrink:i}=e,a={root:[`root`,n,`color${c(r)}`],svg:[`svg`],circle:[`circle`,`circle${c(n)}`,i&&`circleDisableShrink`]};return v(a,E,t)},L=C(`span`,{name:`MuiCircularProgress`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,t[n.variant],t[`color${c(n.color)}`]]}})(({ownerState:e,theme:t})=>x({display:`inline-block`},e.variant===`determinate`&&{transition:t.transitions.create(`transform`)},e.color!==`inherit`&&{color:(t.vars||t).palette[e.color].main}),({ownerState:e})=>e.variant===`indeterminate`&&s(j||=O`
      animation: ${0} 1.4s linear infinite;
    `,P)),R=C(`svg`,{name:`MuiCircularProgress`,slot:`Svg`,overridesResolver:(e,t)=>t.svg})({display:`block`}),z=C(`circle`,{name:`MuiCircularProgress`,slot:`Circle`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.circle,t[`circle${c(n.variant)}`],n.disableShrink&&t.circleDisableShrink]}})(({ownerState:e,theme:t})=>x({stroke:`currentColor`},e.variant===`determinate`&&{transition:t.transitions.create(`stroke-dashoffset`)},e.variant===`indeterminate`&&{strokeDasharray:`80px, 200px`,strokeDashoffset:0}),({ownerState:e})=>e.variant===`indeterminate`&&!e.disableShrink&&s(M||=O`
      animation: ${0} 1.4s ease-in-out infinite;
    `,F)),B=w.forwardRef(function(e,t){let n=p({props:e,name:`MuiCircularProgress`}),{className:i,color:a=`primary`,disableShrink:o=!1,size:s=40,style:c,thickness:l=3.6,value:u=0,variant:d=`indeterminate`}=n,f=r(n,D),m=x({},n,{color:a,disableShrink:o,size:s,thickness:l,value:u,variant:d}),h=I(m),_={},v={},y={};if(d===`determinate`){let e=2*Math.PI*((N-l)/2);_.strokeDasharray=e.toFixed(3),y[`aria-valuenow`]=Math.round(u),_.strokeDashoffset=`${((100-u)/100*e).toFixed(3)}px`,v.transform=`rotate(-90deg)`}return(0,T.jsx)(L,x({className:g(h.root,i),style:x({width:s,height:s},v,c),ownerState:m,ref:t,role:`progressbar`},y,f,{children:(0,T.jsx)(R,{className:h.svg,ownerState:m,viewBox:`${N/2} ${N/2} ${N} ${N}`,children:(0,T.jsx)(z,{className:h.circle,style:_,ownerState:m,cx:N,cy:N,r:(N-l)/2,fill:`none`,strokeWidth:l})})}))});export{B as t};