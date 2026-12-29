import{o as e}from"./rolldown-runtime-eil0g4P7.js";import{$r as t,Kr as n,Qr as r,Xn as i,Xr as a,Yr as o,Zn as s,_i as c,_n as l,bi as u,di as d,fn as f,gi as p,gn as m,mi as h,mn as g,pi as _,pn as v,qr as y,un as b,vi as x,xi as S,yi as C}from"./vendor-nnMZuSEU.js";S(),C();var w=e(c()),T=e(d());t(),i(),m(),g(),b(),n(),o();function E(e){return a(`MuiCircularProgress`,e)}y(`MuiCircularProgress`,[`root`,`determinate`,`indeterminate`,`colorPrimary`,`colorSecondary`,`svg`,`circle`,`circleDeterminate`,`circleIndeterminate`,`circleDisableShrink`]),h();var D=[`className`,`color`,`disableShrink`,`size`,`style`,`thickness`,`value`,`variant`],O=e=>e,k,A,j,M,N=44,P=p(k||=O`
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
`),F=p(A||=O`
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
`),I=e=>{let{classes:t,variant:n,color:r,disableShrink:i}=e,a={root:[`root`,n,`color${v(r)}`],svg:[`svg`],circle:[`circle`,`circle${v(n)}`,i&&`circleDisableShrink`]};return s(a,E,t)},L=l(`span`,{name:`MuiCircularProgress`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,t[n.variant],t[`color${v(n.color)}`]]}})(({ownerState:e,theme:t})=>u({display:`inline-block`},e.variant===`determinate`&&{transition:t.transitions.create(`transform`)},e.color!==`inherit`&&{color:(t.vars||t).palette[e.color].main}),({ownerState:e})=>e.variant===`indeterminate`&&_(j||=O`
      animation: ${0} 1.4s linear infinite;
    `,P)),R=l(`svg`,{name:`MuiCircularProgress`,slot:`Svg`,overridesResolver:(e,t)=>t.svg})({display:`block`}),z=l(`circle`,{name:`MuiCircularProgress`,slot:`Circle`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.circle,t[`circle${v(n.variant)}`],n.disableShrink&&t.circleDisableShrink]}})(({ownerState:e,theme:t})=>u({stroke:`currentColor`},e.variant===`determinate`&&{transition:t.transitions.create(`stroke-dashoffset`)},e.variant===`indeterminate`&&{strokeDasharray:`80px, 200px`,strokeDashoffset:0}),({ownerState:e})=>e.variant===`indeterminate`&&!e.disableShrink&&_(M||=O`
      animation: ${0} 1.4s ease-in-out infinite;
    `,F)),B=w.forwardRef(function(e,t){let n=f({props:e,name:`MuiCircularProgress`}),{className:i,color:a=`primary`,disableShrink:o=!1,size:s=40,style:c,thickness:l=3.6,value:d=0,variant:p=`indeterminate`}=n,m=x(n,D),h=u({},n,{color:a,disableShrink:o,size:s,thickness:l,value:d,variant:p}),g=I(h),_={},v={},y={};if(p===`determinate`){let e=2*Math.PI*((N-l)/2);_.strokeDasharray=e.toFixed(3),y[`aria-valuenow`]=Math.round(d),_.strokeDashoffset=`${((100-d)/100*e).toFixed(3)}px`,v.transform=`rotate(-90deg)`}return(0,T.jsx)(L,u({className:r(g.root,i),style:u({width:s,height:s},v,c),ownerState:h,ref:t,role:`progressbar`},y,m,{children:(0,T.jsx)(R,{className:g.svg,ownerState:h,viewBox:`${N/2} ${N/2} ${N} ${N}`,children:(0,T.jsx)(z,{className:g.circle,style:_,ownerState:h,cx:N,cy:N,r:(N-l)/2,fill:`none`,strokeWidth:l})})}))});export{B as t};