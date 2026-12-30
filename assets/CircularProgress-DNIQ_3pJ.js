import{o as e}from"./rolldown-runtime-eil0g4P7.js";import{$n as t,$r as n,Ci as r,Qr as i,Si as a,Xr as o,Yr as s,_i as c,_n as l,bi as u,bn as d,er as f,gi as p,gn as m,hn as h,mi as g,ni as _,pn as v,ti as y,wi as b,xi as x,yi as S,yn as C}from"./vendor-nnMZuSEU.js";b(),a();var w=e(u()),T=e(g());_(),t(),C(),l(),v(),s(),i();function E(e){return n(`MuiCircularProgress`,e)}o(`MuiCircularProgress`,[`root`,`determinate`,`indeterminate`,`colorPrimary`,`colorSecondary`,`svg`,`circle`,`circleDeterminate`,`circleIndeterminate`,`circleDisableShrink`]),c();var D=[`className`,`color`,`disableShrink`,`size`,`style`,`thickness`,`value`,`variant`],O=e=>e,k,A,j,M,N=44,P=S(k||=O`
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
`),I=e=>{let{classes:t,variant:n,color:r,disableShrink:i}=e,a={root:[`root`,n,`color${m(r)}`],svg:[`svg`],circle:[`circle`,`circle${m(n)}`,i&&`circleDisableShrink`]};return f(a,E,t)},L=d(`span`,{name:`MuiCircularProgress`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,t[n.variant],t[`color${m(n.color)}`]]}})(({ownerState:e,theme:t})=>r({display:`inline-block`},e.variant===`determinate`&&{transition:t.transitions.create(`transform`)},e.color!==`inherit`&&{color:(t.vars||t).palette[e.color].main}),({ownerState:e})=>e.variant===`indeterminate`&&p(j||=O`
      animation: ${0} 1.4s linear infinite;
    `,P)),R=d(`svg`,{name:`MuiCircularProgress`,slot:`Svg`,overridesResolver:(e,t)=>t.svg})({display:`block`}),z=d(`circle`,{name:`MuiCircularProgress`,slot:`Circle`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.circle,t[`circle${m(n.variant)}`],n.disableShrink&&t.circleDisableShrink]}})(({ownerState:e,theme:t})=>r({stroke:`currentColor`},e.variant===`determinate`&&{transition:t.transitions.create(`stroke-dashoffset`)},e.variant===`indeterminate`&&{strokeDasharray:`80px, 200px`,strokeDashoffset:0}),({ownerState:e})=>e.variant===`indeterminate`&&!e.disableShrink&&p(M||=O`
      animation: ${0} 1.4s ease-in-out infinite;
    `,F)),B=w.forwardRef(function(e,t){let n=h({props:e,name:`MuiCircularProgress`}),{className:i,color:a=`primary`,disableShrink:o=!1,size:s=40,style:c,thickness:l=3.6,value:u=0,variant:d=`indeterminate`}=n,f=x(n,D),p=r({},n,{color:a,disableShrink:o,size:s,thickness:l,value:u,variant:d}),m=I(p),g={},_={},v={};if(d===`determinate`){let e=2*Math.PI*((N-l)/2);g.strokeDasharray=e.toFixed(3),v[`aria-valuenow`]=Math.round(u),g.strokeDashoffset=`${((100-u)/100*e).toFixed(3)}px`,_.transform=`rotate(-90deg)`}return(0,T.jsx)(L,r({className:y(m.root,i),style:r({width:s,height:s},_,c),ownerState:p,ref:t,role:`progressbar`},v,f,{children:(0,T.jsx)(R,{className:m.svg,ownerState:p,viewBox:`${N/2} ${N/2} ${N} ${N}`,children:(0,T.jsx)(z,{className:m.circle,style:g,ownerState:p,cx:N,cy:N,r:(N-l)/2,fill:`none`,strokeWidth:l})})}))});export{B as t};