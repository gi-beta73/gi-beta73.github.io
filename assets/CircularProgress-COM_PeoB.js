import{o as e}from"./rolldown-runtime-eil0g4P7.js";import{Ci as t,Ei as n,Qr as r,Si as i,Sn as a,Ti as o,Zr as s,ei as c,gi as l,hn as u,ii as d,nr as f,pn as p,ri as m,ti as h,tr as g,vi as _,vn as v,wi as y,xi as b,xn as x,yi as S,yn as C}from"./vendor-nnMZuSEU.js";n(),y();var w=e(i()),T=e(l());d(),g(),x(),C(),p(),s(),c();function E(e){return h(`MuiCircularProgress`,e)}r(`MuiCircularProgress`,[`root`,`determinate`,`indeterminate`,`colorPrimary`,`colorSecondary`,`svg`,`circle`,`circleDeterminate`,`circleIndeterminate`,`circleDisableShrink`]),S();var D=[`className`,`color`,`disableShrink`,`size`,`style`,`thickness`,`value`,`variant`],O=e=>e,k,A,j,M,N=44,P=b(k||=O`
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
`),F=b(A||=O`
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
`),I=e=>{let{classes:t,variant:n,color:r,disableShrink:i}=e,a={root:[`root`,n,`color${v(r)}`],svg:[`svg`],circle:[`circle`,`circle${v(n)}`,i&&`circleDisableShrink`]};return f(a,E,t)},L=a(`span`,{name:`MuiCircularProgress`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,t[n.variant],t[`color${v(n.color)}`]]}})(({ownerState:e,theme:t})=>o({display:`inline-block`},e.variant===`determinate`&&{transition:t.transitions.create(`transform`)},e.color!==`inherit`&&{color:(t.vars||t).palette[e.color].main}),({ownerState:e})=>e.variant===`indeterminate`&&_(j||=O`
      animation: ${0} 1.4s linear infinite;
    `,P)),R=a(`svg`,{name:`MuiCircularProgress`,slot:`Svg`,overridesResolver:(e,t)=>t.svg})({display:`block`}),z=a(`circle`,{name:`MuiCircularProgress`,slot:`Circle`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.circle,t[`circle${v(n.variant)}`],n.disableShrink&&t.circleDisableShrink]}})(({ownerState:e,theme:t})=>o({stroke:`currentColor`},e.variant===`determinate`&&{transition:t.transitions.create(`stroke-dashoffset`)},e.variant===`indeterminate`&&{strokeDasharray:`80px, 200px`,strokeDashoffset:0}),({ownerState:e})=>e.variant===`indeterminate`&&!e.disableShrink&&_(M||=O`
      animation: ${0} 1.4s ease-in-out infinite;
    `,F)),B=w.forwardRef(function(e,n){let r=u({props:e,name:`MuiCircularProgress`}),{className:i,color:a=`primary`,disableShrink:s=!1,size:c=40,style:l,thickness:d=3.6,value:f=0,variant:p=`indeterminate`}=r,h=t(r,D),g=o({},r,{color:a,disableShrink:s,size:c,thickness:d,value:f,variant:p}),_=I(g),v={},y={},b={};if(p===`determinate`){let e=2*Math.PI*((N-d)/2);v.strokeDasharray=e.toFixed(3),b[`aria-valuenow`]=Math.round(f),v.strokeDashoffset=`${((100-f)/100*e).toFixed(3)}px`,y.transform=`rotate(-90deg)`}return(0,T.jsx)(L,o({className:m(_.root,i),style:o({width:c,height:c},y,l),ownerState:g,ref:n,role:`progressbar`},b,h,{children:(0,T.jsx)(R,{className:_.svg,ownerState:g,viewBox:`${N/2} ${N/2} ${N} ${N}`,children:(0,T.jsx)(z,{className:_.circle,style:v,ownerState:g,cx:N,cy:N,r:(N-d)/2,fill:`none`,strokeWidth:d})})}))});export{B as t};