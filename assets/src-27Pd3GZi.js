import{o as e}from"./rolldown-runtime-eil0g4P7.js";import{Fr as t,Qr as n,Si as r,ht as i,ii as a,la as o,mt as s}from"./app-core-B-NQQMEQ.js";import{$ as c,B as l,F as u,H as d,Pt as f,Q as p,Vt as m,Wr as h,et as g,gt as _,jt as v,ki as y,q as b,st as x,z as S}from"./vendor-nnMZuSEU.js";import{n as C,t as w}from"./Tabs-CumzxxEw.js";import{t as T}from"./CodeBlock-Bz9XPhql.js";import{t as E}from"./PageHeader-rQpf3PfR.js";import{t as D}from"./allStats-CYapTeWY.js";import{n as O}from"./statPercent-ClksaNhn.js";var k=e(y());function A({title:e,children:t}){return g(f,{component:`section`,sx:{display:`grid`,gap:1.5,minWidth:0,fontSize:14,lineHeight:1.6,"& p":{m:0,maxWidth:`80ch`}},children:[c(m,{component:`h2`,sx:{fontSize:17,fontWeight:650},children:e}),t]})}var j=`https://stellaroptimizer.com/#/teams/import?data=z.<base64url(deflateRaw(JSON))>`;function M(){return g(A,{title:`Team links`,children:[c(`p`,{children:`A team link opens a team from another site in Stellar Optimizer: its members, their builds and its rotation. The player imports it as a new team, then runs it on those builds or switches to their own. No server or API is needed: the team rides in the link.`}),c(T,{text:j}),c(`p`,{children:`The format (fields, rules, rotation syntax and code to make the link) is on its own page.`}),c(`div`,{children:c(v,{variant:`outlined`,color:`inherit`,href:`/import-spec/`,target:`_blank`,rel:`noopener`,children:`Team link format`})})]})}var N=[{path:``,label:`Overview`,pane:c(z,{})},{path:`KeyNaming`,label:`Key names`,pane:c(B,{})},{path:`StatKey`,label:c(`code`,{children:`StatKey`}),pane:c(U,{})},{path:`ArtifactSetKey`,label:c(`code`,{children:`ArtifactSetKey`}),pane:c(W,{})},{path:`CharacterKey`,label:c(`code`,{children:`CharacterKey`}),pane:c(G,{})},{path:`WeaponKey`,label:c(`code`,{children:`WeaponKey`}),pane:c(K,{})},{path:`MaterialKey`,label:c(`code`,{children:`MaterialKey`}),pane:c(q,{})},{path:`TeamLink`,label:`Team links`,pane:c(M,{})},{path:`VersionHistory`,label:`Version history`,pane:c(J,{})}];function P(){let e=d(`/doc/:currentTab`)?.params.currentTab??``,t=h(e=>e.breakpoints.up(`md`));return g(f,{sx:{display:`flex`,flexDirection:`column`,gap:1.5,mb:1},children:[c(E,{title:`Documentation`,count:`GOOD version 3`}),g(f,{sx:{display:`grid`,gap:1.5,gridTemplateColumns:{xs:`minmax(0, 1fr)`,md:`200px minmax(0, 1fr)`},alignItems:`start`},children:[c(w,{component:`nav`,orientation:t?`vertical`:`horizontal`,variant:`scrollable`,scrollButtons:!1,value:N.some(({path:t})=>t===e)?e:!1,"aria-label":`Documentation`,sx:{minHeight:0,position:{md:`sticky`},top:{md:`calc(var(--site-header, 57px) + 12px)`},maxHeight:{md:`calc(100vh - var(--site-header, 57px) - 24px)`},borderBottom:{xs:1,md:0},borderRight:{md:1},borderColor:{xs:`divider`,md:`divider`},"& .MuiTab-root":{minHeight:{xs:44,md:38},minWidth:0,maxWidth:`none`,px:1.5,alignItems:{md:`flex-start`},fontSize:14,color:`text.secondary`,transition:`color .12s`,"&:hover, &.Mui-selected":{color:`text.primary`}}},children:N.map(({path:e,label:t})=>c(C,{value:e,label:t,component:u,to:e},e))}),c(o,{sx:{p:{xs:1.5,sm:2.5},display:`grid`,gap:3,minWidth:0},children:c(k.Suspense,{fallback:c(x,{variant:`rounded`,height:600}),children:c(l,{children:N.map(({path:e,pane:t})=>c(S,{path:e,element:t},e))})})})]})]})}var F=`interface IGOOD {
  format: "GOOD" // A way for people to recognize this format.
  version: number // GOOD API version.
  source: string // The app that generates this data.
  characters?: ICharacter[]
  artifacts?: IArtifact[]
  weapons?: IWeapon[]
  materials?: { // Added in version 2
    [key:MaterialKey]: number
  }
}`,I=`interface IArtifact {
  setKey: SetKey //e.g. "GladiatorsFinale"
  slotKey: SlotKey //e.g. "plume"
  level: number //0-20 inclusive
  rarity: number //1-5 inclusive
  mainStatKey: StatKey
  location: CharacterKey|"" //where "" means not equipped.
  lock: boolean //Whether the artifact is locked in game.
  substats: ISubstat[]
  // Below are new to GOOD 3
  totalRolls?: number // 3-9 for valid 5* artifacts; includes starting rolls
  astralMark?: boolean // Favorite star in-game
  elixirCrafted?: boolean // Flag for if the artifact was created using Sanctifying Elixir. This guarantees the main stat + 2 additional rolls on the first 2 substats
  unactivatedSubstats?: ISubstat[] // Unactivated substat(s). Once a substat is activated, it should be moved to \`substats\` instead
}

interface ISubstat {
  key: StatKey //e.g. "critDMG_"
  value: number //e.g. 19.4
  // Below is new to GOOD 3
  initialValue?: number // Initial roll of the artifact, if it is known. This includes the first roll of this stat, even if it was not revealed initially e.g. from \`unactivatedSubstats\`
}

type SlotKey = "flower" | "plume" | "sands" | "goblet" | "circlet"`,L=`interface IWeapon {
  key: WeaponKey //"CrescentPike"
  level: number //1-90 inclusive
  ascension: number //0-6 inclusive. need to disambiguate 80/90 or 80/80
  refinement: number //1-5 inclusive
  location: CharacterKey | "" //where "" means not equipped.
  lock: boolean //Whether the weapon is locked in game.
}`,R=`interface ICharacter {
  key: CharacterKey //e.g. "Rosaria"
  level: number //1-100 inclusive
  constellation: number //0-6 inclusive
  ascension: number //0-6 inclusive. need to disambiguate 80/90 or 80/80
  talent: { //does not include boost from constellations. 1-15 inclusive
    auto: number
    skill: number
    burst: number
  }
}`;function z(){return g(p,{children:[g(A,{title:`Genshin Open Object Description (GOOD)`,children:[g(`p`,{children:[c(`strong`,{children:`GOOD`}),` is a data format description to map Genshin Data into a parsable JSON. This is intended to be a standardized format to allow Genshin developers/programmers to transfer data without needing manual conversion.`]}),c(`p`,{children:`Stellar Optimizer's database export conforms to this format. For compatibility with other GOOD tools, exports keep the source name shown in the examples below.`}),c(T,{text:F})]}),c(A,{title:`Artifacts`,children:c(T,{text:I})}),c(A,{title:`Weapons`,children:c(T,{text:L})}),c(A,{title:`Characters`,children:c(T,{text:R})})]})}function B(){return g(A,{title:`Key names`,children:[g(`p`,{children:[`The keys in the GOOD format, like Artifact sets, weapon keys, character keys, are all in `,c(`strong`,{children:`PascalCase`}),`. This makes the name easy to derive from the in-game text, assuming no renames occur. If a rename is needed, then the standard will have to increment versions. (Last change was in 1.2 when the Prototype weapons were renamed)`]}),c(`p`,{children:`To derive the PascalKey from a specific name, remove all symbols from the name, and Capitalize each word:`}),[[`Gladiator's Finale`,`GladiatorsFinale`],[`Spirit Locket of Boreas`,`SpiritLocketOfBoreas`],[`"The Catch"`,`TheCatch`]].map(([e,t])=>g(`p`,{children:[e,` → `,c(`code`,{children:t})]},t))]})}function V({type:e,keys:t,children:n}){return g(A,{title:c(`code`,{children:e}),children:[n,c(T,{text:`type ${e}\n  = ${t.map(([e,t])=>`"${e}" // ${t}`).join(`
  | `)}`})]})}var H=e=>[...new Set(e)].sort();function U(){let{t:e}=b(`statKey_gen`);return c(V,{type:`StatKey`,keys:[`hp`,`hp_`,`atk`,`atk_`,`def`,`def_`,`eleMas`,`enerRech_`,`heal_`,`critRate_`,`critDMG_`,`physical_dmg_`,`anemo_dmg_`,`geo_dmg_`,`electro_dmg_`,`hydro_dmg_`,`pyro_dmg_`,`cryo_dmg_`,`dendro_dmg_`].map(t=>[t,`${e(t)}${O(t)}`])})}function W(){let{t:e}=b(`artifactNames_gen`);return c(V,{type:`ArtifactSetKey`,keys:H(r).map(t=>[t,e(t)])})}function G(){let{t:e}=b(`charNames_gen`),t=i(),{gender:r}=s();return c(V,{type:`CharacterKey`,keys:H(n).map(n=>[n,e(a(t.chars.LocationToCharacterKey(n),r))])})}function K(){let{t:e}=b(`weaponNames_gen`);return c(V,{type:`WeaponKey`,keys:H(t).map(t=>[t,e(t)])})}function q(){let{t:e}=b(`material_gen`);return c(V,{type:`MaterialKey`,keys:H(Object.keys(D.material)).map(t=>[t,e(`${t}.name`)]),children:g(`p`,{children:[`The item names are taken from the english translation, and then converted into`,` `,c(_,{component:u,to:`/doc/KeyNaming`,color:`inherit`,children:c(`code`,{children:`PascalCase`})}),`.`]})})}function J(){return g(p,{children:[g(A,{title:`Version 3`,children:[g(`p`,{children:[`Adds new fields to `,c(`code`,{children:`IArtifact`}),` to represent new in-game properties, store initial rolls for reroll information, and help differentiate between 3 and 4-line starts for 5* artifacts. All other fields remain the same. V3 is backwards compatible with V2.`]}),g(`p`,{children:[`New fields for `,c(`code`,{children:`IArtifact`}),`:`,` `,c(`code`,{children:`totalRolls, astralMark, elixirCrafted, unactivatedSubstats`})]}),g(`p`,{children:[`New field for `,c(`code`,{children:`ISubstat`}),`: `,c(`code`,{children:`initialValue`})]})]}),c(A,{title:`Version 2`,children:g(`p`,{children:[`Adds `,c(`code`,{children:`materials`}),` field to `,c(`code`,{children:`IGOOD`}),`. All other fields remain the same. V2 is backwards compatible with V1.`]})}),c(A,{title:`Version 1`,children:g(`p`,{children:[`Created general `,c(`code`,{children:`IGOOD`}),` format with character, weapon, artifact fields.`]})})]})}export{P as default};