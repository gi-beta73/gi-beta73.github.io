import{o as e}from"./rolldown-runtime-eil0g4P7.js";import{Gr as t,Jn as n,Jr as r,Wr as i,Xr as a,Yn as o,Zr as s,_i as c,cn as l,di as u,dn as d,fi as f,fn as p,gi as m,hi as h,hn as g,li as _,mi as v,mn as y,qr as b,un as x,vi as S,wi as C}from"./vendor-nnMZuSEU.js";var w=e(C());S(),m();var T=e(_());s(),n(),y(),p(),l(),i(),b();function E(e){return r(`MuiCircularProgress`,e)}t(`MuiCircularProgress`,[`root`,`determinate`,`indeterminate`,`colorPrimary`,`colorSecondary`,`svg`,`circle`,`circleDeterminate`,`circleIndeterminate`,`circleDisableShrink`]),f();var D=[`className`,`color`,`disableShrink`,`size`,`style`,`thickness`,`value`,`variant`],O=e=>e,k,A,j,M,N=44,P=v(k||=O`
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
`),F=v(A||=O`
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
`),I=e=>{let{classes:t,variant:n,color:r,disableShrink:i}=e,a={root:[`root`,n,`color${d(r)}`],svg:[`svg`],circle:[`circle`,`circle${d(n)}`,i&&`circleDisableShrink`]};return o(a,E,t)},L=g(`span`,{name:`MuiCircularProgress`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,t[n.variant],t[`color${d(n.color)}`]]}})(({ownerState:e,theme:t})=>c({display:`inline-block`},e.variant===`determinate`&&{transition:t.transitions.create(`transform`)},e.color!==`inherit`&&{color:(t.vars||t).palette[e.color].main}),({ownerState:e})=>e.variant===`indeterminate`&&u(j||=O`
      animation: ${0} 1.4s linear infinite;
    `,P)),R=g(`svg`,{name:`MuiCircularProgress`,slot:`Svg`,overridesResolver:(e,t)=>t.svg})({display:`block`}),z=g(`circle`,{name:`MuiCircularProgress`,slot:`Circle`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.circle,t[`circle${d(n.variant)}`],n.disableShrink&&t.circleDisableShrink]}})(({ownerState:e,theme:t})=>c({stroke:`currentColor`},e.variant===`determinate`&&{transition:t.transitions.create(`stroke-dashoffset`)},e.variant===`indeterminate`&&{strokeDasharray:`80px, 200px`,strokeDashoffset:0}),({ownerState:e})=>e.variant===`indeterminate`&&!e.disableShrink&&u(M||=O`
      animation: ${0} 1.4s ease-in-out infinite;
    `,F)),B=w.forwardRef(function(e,t){let n=x({props:e,name:`MuiCircularProgress`}),{className:r,color:i=`primary`,disableShrink:o=!1,size:s=40,style:l,thickness:u=3.6,value:d=0,variant:f=`indeterminate`}=n,p=h(n,D),m=c({},n,{color:i,disableShrink:o,size:s,thickness:u,value:d,variant:f}),g=I(m),_={},v={},y={};if(f===`determinate`){let e=2*Math.PI*((N-u)/2);_.strokeDasharray=e.toFixed(3),y[`aria-valuenow`]=Math.round(d),_.strokeDashoffset=`${((100-d)/100*e).toFixed(3)}px`,v.transform=`rotate(-90deg)`}return(0,T.jsx)(L,c({className:a(g.root,r),style:c({width:s,height:s},v,l),ownerState:m,ref:t,role:`progressbar`},y,p,{children:(0,T.jsx)(R,{className:g.svg,ownerState:m,viewBox:`${N/2} ${N/2} ${N} ${N}`,children:(0,T.jsx)(z,{className:g.circle,style:_,ownerState:m,cx:N,cy:N,r:(N-u)/2,fill:`none`,strokeWidth:u})})}))});export{B as t};