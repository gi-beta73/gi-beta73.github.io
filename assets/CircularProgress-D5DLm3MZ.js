import{o as e}from"./rolldown-runtime-C0FnF6B9.js";import{B as t,Cr as n,Ct as r,En as i,Er as a,Fr as o,I as s,L as c,Mn as l,On as u,P as d,R as f,St as p,Tn as m,Tr as h,_r as g,gr as _,hr as v,jn as y,kn as b,wr as x,yr as S,z as C}from"./useTranslation-DmJbnZ8A.js";var w=e(o());a(),x();var T=e(v());l(),p(),C(),f(),d(),m(),u();function E(e){return b(`MuiCircularProgress`,e)}i(`MuiCircularProgress`,[`root`,`determinate`,`indeterminate`,`colorPrimary`,`colorSecondary`,`svg`,`circle`,`circleDeterminate`,`circleIndeterminate`,`circleDisableShrink`]),g();var D=[`className`,`color`,`disableShrink`,`size`,`style`,`thickness`,`value`,`variant`],O=e=>e,k,A,j,M,N=44,P=S(k||=O`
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
`),I=e=>{let{classes:t,variant:n,color:i,disableShrink:a}=e,o={root:[`root`,n,`color${c(i)}`],svg:[`svg`],circle:[`circle`,`circle${c(n)}`,a&&`circleDisableShrink`]};return r(o,E,t)},L=t(`span`,{name:`MuiCircularProgress`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,t[n.variant],t[`color${c(n.color)}`]]}})(({ownerState:e,theme:t})=>h({display:`inline-block`},e.variant===`determinate`&&{transition:t.transitions.create(`transform`)},e.color!==`inherit`&&{color:(t.vars||t).palette[e.color].main}),({ownerState:e})=>e.variant===`indeterminate`&&_(j||=O`
      animation: ${0} 1.4s linear infinite;
    `,P)),R=t(`svg`,{name:`MuiCircularProgress`,slot:`Svg`,overridesResolver:(e,t)=>t.svg})({display:`block`}),z=t(`circle`,{name:`MuiCircularProgress`,slot:`Circle`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.circle,t[`circle${c(n.variant)}`],n.disableShrink&&t.circleDisableShrink]}})(({ownerState:e,theme:t})=>h({stroke:`currentColor`},e.variant===`determinate`&&{transition:t.transitions.create(`stroke-dashoffset`)},e.variant===`indeterminate`&&{strokeDasharray:`80px, 200px`,strokeDashoffset:0}),({ownerState:e})=>e.variant===`indeterminate`&&!e.disableShrink&&_(M||=O`
      animation: ${0} 1.4s ease-in-out infinite;
    `,F)),B=w.forwardRef(function(e,t){let r=s({props:e,name:`MuiCircularProgress`}),{className:i,color:a=`primary`,disableShrink:o=!1,size:c=40,style:l,thickness:u=3.6,value:d=0,variant:f=`indeterminate`}=r,p=n(r,D),m=h({},r,{color:a,disableShrink:o,size:c,thickness:u,value:d,variant:f}),g=I(m),_={},v={},b={};if(f===`determinate`){let e=2*Math.PI*((N-u)/2);_.strokeDasharray=e.toFixed(3),b[`aria-valuenow`]=Math.round(d),_.strokeDashoffset=`${((100-d)/100*e).toFixed(3)}px`,v.transform=`rotate(-90deg)`}return(0,T.jsx)(L,h({className:y(g.root,i),style:h({width:c,height:c},v,l),ownerState:m,ref:t,role:`progressbar`},b,p,{children:(0,T.jsx)(R,{className:g.svg,ownerState:m,viewBox:`${N/2} ${N/2} ${N} ${N}`,children:(0,T.jsx)(z,{className:g.circle,style:_,ownerState:m,cx:N,cy:N,r:(N-u)/2,fill:`none`,strokeWidth:u})})}))});export{B as t};