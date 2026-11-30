import{o as e}from"./rolldown-runtime-C0FnF6B9.js";import{B as t,Cr as n,Ct as r,En as i,Er as a,F as o,Fr as s,L as c,Mn as l,On as u,R as d,Tn as f,Tr as p,V as m,_r as h,gr as g,hr as _,jn as v,kn as y,wr as b,wt as x,yr as S,z as C}from"./useTranslation-CMstqeRe.js";var w=e(s());a(),b();var T=e(_());l(),r(),t(),C(),o(),f(),u();function E(e){return y(`MuiCircularProgress`,e)}i(`MuiCircularProgress`,[`root`,`determinate`,`indeterminate`,`colorPrimary`,`colorSecondary`,`svg`,`circle`,`circleDeterminate`,`circleIndeterminate`,`circleDisableShrink`]),h();var D=[`className`,`color`,`disableShrink`,`size`,`style`,`thickness`,`value`,`variant`],O=e=>e,k,A,j,M,N=44,P=S(k||=O`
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
`),I=e=>{let{classes:t,variant:n,color:r,disableShrink:i}=e,a={root:[`root`,n,`color${d(r)}`],svg:[`svg`],circle:[`circle`,`circle${d(n)}`,i&&`circleDisableShrink`]};return x(a,E,t)},L=m(`span`,{name:`MuiCircularProgress`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,t[n.variant],t[`color${d(n.color)}`]]}})(({ownerState:e,theme:t})=>p({display:`inline-block`},e.variant===`determinate`&&{transition:t.transitions.create(`transform`)},e.color!==`inherit`&&{color:(t.vars||t).palette[e.color].main}),({ownerState:e})=>e.variant===`indeterminate`&&g(j||=O`
      animation: ${0} 1.4s linear infinite;
    `,P)),R=m(`svg`,{name:`MuiCircularProgress`,slot:`Svg`,overridesResolver:(e,t)=>t.svg})({display:`block`}),z=m(`circle`,{name:`MuiCircularProgress`,slot:`Circle`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.circle,t[`circle${d(n.variant)}`],n.disableShrink&&t.circleDisableShrink]}})(({ownerState:e,theme:t})=>p({stroke:`currentColor`},e.variant===`determinate`&&{transition:t.transitions.create(`stroke-dashoffset`)},e.variant===`indeterminate`&&{strokeDasharray:`80px, 200px`,strokeDashoffset:0}),({ownerState:e})=>e.variant===`indeterminate`&&!e.disableShrink&&g(M||=O`
      animation: ${0} 1.4s ease-in-out infinite;
    `,F)),B=w.forwardRef(function(e,t){let r=c({props:e,name:`MuiCircularProgress`}),{className:i,color:a=`primary`,disableShrink:o=!1,size:s=40,style:l,thickness:u=3.6,value:d=0,variant:f=`indeterminate`}=r,m=n(r,D),h=p({},r,{color:a,disableShrink:o,size:s,thickness:u,value:d,variant:f}),g=I(h),_={},y={},b={};if(f===`determinate`){let e=2*Math.PI*((N-u)/2);_.strokeDasharray=e.toFixed(3),b[`aria-valuenow`]=Math.round(d),_.strokeDashoffset=`${((100-d)/100*e).toFixed(3)}px`,y.transform=`rotate(-90deg)`}return(0,T.jsx)(L,p({className:v(g.root,i),style:p({width:s,height:s},y,l),ownerState:h,ref:t,role:`progressbar`},b,m,{children:(0,T.jsx)(R,{className:g.svg,ownerState:h,viewBox:`${N/2} ${N/2} ${N} ${N}`,children:(0,T.jsx)(z,{className:g.circle,style:_,ownerState:h,cx:N,cy:N,r:(N-u)/2,fill:`none`,strokeWidth:u})})}))});export{B as t};