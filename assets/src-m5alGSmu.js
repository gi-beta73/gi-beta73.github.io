import{o as e,t}from"./rolldown-runtime-C0FnF6B9.js";import{$n as n,An as r,Cr as i,In as a,J as o,Sr as s,pn as c,q as l}from"./app-core-CV9z8_Xv.js";import{B as u,Dt as d,Ft as f,H as p,I as m,Ii as h,J as g,K as _,On as v,Y as y,dt as b,gt as x,hi as S,j as C,nt as w,q as T,wt as E,xt as D,z as O}from"./vendor-CSuUKt6k.js";import{t as k}from"./Grid-DHOawxUJ.js";import{n as A,t as j}from"./Tabs-D0BUb8jB.js";import{t as M}from"./CodeBlock-DU8WxUtB.js";import{t as N}from"./PageHeader-BT788Zb7.js";import{t as P}from"./allStats-BX1_Mg9n.js";import{t as F}from"./statPercent-CIuJoRXW.js";var I=t((e=>{var t=v();Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var n=t(_()),r=S();e.default=(0,n.default)((0,r.jsx)(`path`,{d:`M16.01 11H4v2h12.01v3L20 12l-3.99-4z`}),`ArrowRightAlt`)})),L=e(h()),R=e(I()),z=`https://stellaroptimizer.com/#/teams/import?data=z.<base64url(deflateRaw(JSON))>`;function B(){return g(s,{children:y(D,{sx:{display:`flex`,flexDirection:`column`,gap:1.5},children:[g(f,{variant:`h5`,children:`Team links`}),g(f,{children:`A team link opens a team from another site in Stellar Optimizer: its members, their builds and its rotation. The player imports it as a new team, then runs it on those builds or switches to their own. No server or API is needed: the team rides in the link.`}),g(M,{text:z}),g(f,{children:`The format (fields, rules, rotation syntax and code to make the link) is on its own page.`}),g(`div`,{children:g(E,{variant:`outlined`,color:`inherit`,href:`/import-spec/`,target:`_blank`,rel:`noopener`,children:`Team link format`})})]})})}function V(){let{params:{currentTab:e}}=p(`/doc/:currentTab`)??{params:{currentTab:``}};return y(d,{display:`flex`,flexDirection:`column`,gap:1,children:[g(N,{title:`Documentation`,actions:g(i,{color:`info`,children:`Version 3`})}),g(s,{children:g(D,{children:y(k,{container:!0,spacing:1,children:[g(k,{item:!0,xs:12,md:2,children:g(s,{bgt:`light`,sx:{height:`100%`},children:y(j,{orientation:`vertical`,value:e,"aria-label":`Documentation Navigation`,sx:{borderRight:1,borderColor:`divider`},children:[g(A,{label:`Overview`,value:``,component:m,to:``}),g(A,{label:`Key naming convention`,value:`KeyNaming`,component:m,to:`KeyNaming`}),g(A,{label:g(`code`,{children:`StatKey`}),value:`StatKey`,component:m,to:`StatKey`}),g(A,{label:g(`code`,{children:`ArtifactSetKey`}),value:`ArtifactSetKey`,component:m,to:`ArtifactSetKey`}),g(A,{label:g(`code`,{children:`CharacterKey`}),value:`CharacterKey`,component:m,to:`CharacterKey`}),g(A,{label:g(`code`,{children:`WeaponKey`}),value:`WeaponKey`,component:m,to:`WeaponKey`}),g(A,{label:g(`code`,{children:`MaterialKey`}),value:`MaterialKey`,component:m,to:`MaterialKey`}),g(A,{label:`Team links`,value:`TeamLink`,component:m,to:`TeamLink`}),g(A,{label:`Version History`,value:`VersionHistory`,component:m,to:`VersionHistory`})]})})}),g(k,{item:!0,xs:12,md:10,children:g(s,{bgt:`light`,sx:{height:`100%`},children:g(D,{children:g(L.Suspense,{fallback:g(w,{variant:`rectangular`,width:`100%`,height:600}),children:y(u,{children:[g(O,{index:!0,element:g(K,{})}),g(O,{path:`/VersionHistory`,element:g($,{})}),g(O,{path:`/MaterialKey`,element:g(Q,{})}),g(O,{path:`/ArtifactSetKey`,element:g(Y,{})}),g(O,{path:`/WeaponKey`,element:g(Z,{})}),g(O,{path:`/CharacterKey`,element:g(X,{})}),g(O,{path:`/StatKey`,element:g(J,{})}),g(O,{path:`/KeyNaming`,element:g(q,{})}),g(O,{path:`/TeamLink`,element:g(B,{})})]})})})})})]})})})]})}var H=`interface IGOOD {
  format: "GOOD" // A way for people to recognize this format.
  version: number // GOOD API version.
  source: string // The app that generates this data.
  characters?: ICharacter[]
  artifacts?: IArtifact[]
  weapons?: IWeapon[]
  materials?: { // Added in version 2
    [key:MaterialKey]: number
  }
}`,U=`interface IArtifact {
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

type SlotKey = "flower" | "plume" | "sands" | "goblet" | "circlet"`,W=`interface IWeapon {
  key: WeaponKey //"CrescentPike"
  level: number //1-90 inclusive
  ascension: number //0-6 inclusive. need to disambiguate 80/90 or 80/80
  refinement: number //1-5 inclusive
  location: CharacterKey | "" //where "" means not equipped.
  lock: boolean //Whether the weapon is locked in game.
}`,G=`interface ICharacter {
  key: CharacterKey //e.g. "Rosaria"
  level: number //1-100 inclusive
  constellation: number //0-6 inclusive
  ascension: number //0-6 inclusive. need to disambiguate 80/90 or 80/80
  talent: { //does not include boost from constellations. 1-15 inclusive
    auto: number
    skill: number
    burst: number
  }
}`;function K(){return y(T,{children:[g(f,{gutterBottom:!0,variant:`h4`,children:`Genshin Open Object Description (GOOD)`}),y(f,{gutterBottom:!0,children:[g(`strong`,{children:`GOOD`}),` is a data format description to map Genshin Data into a parsable JSON. This is intended to be a standardized format to allow Genshin developers/programmers to transfer data without needing manual conversion.`]}),g(f,{gutterBottom:!0,children:`Stellar Optimizer's database export conforms to this format. For compatibility with other GOOD tools, exports keep the source name shown in the examples below.`}),g(M,{text:H}),g(`br`,{}),g(f,{gutterBottom:!0,variant:`h4`,children:`Artifact data representation`}),g(M,{text:U}),g(`br`,{}),g(f,{gutterBottom:!0,variant:`h4`,children:`Weapon data representation`}),g(M,{text:W}),g(`br`,{}),g(f,{gutterBottom:!0,variant:`h4`,children:`Character data representation`}),g(M,{text:G})]})}function q(){return y(s,{children:[g(D,{children:g(f,{children:`Key Naming Convention`})}),g(x,{}),y(D,{children:[y(f,{gutterBottom:!0,children:[`The keys in the GOOD format, like Artifact sets, weapon keys, character keys, are all in `,g(`strong`,{children:`PascalCase`}),`. This makes the name easy to derive from the in-game text, assuming no renames occur. If a rename is needed, then the standard will have to increment versions. (Last change was in 1.2 when the Prototype weapons were renamed)`]}),y(f,{gutterBottom:!0,children:[` `,`To derive the PascalKey from a specific name, remove all symbols from the name, and Capitalize each word:`]}),y(f,{children:[g(`code`,{children:`Gladiator's Finale`}),` `,g(R.default,{sx:{verticalAlign:`bottom`}}),` `,g(`code`,{children:`GladiatorsFinale`})]}),y(f,{children:[g(`code`,{children:`Spirit Locket of Boreas`}),` `,g(R.default,{sx:{verticalAlign:`bottom`}}),` `,g(`code`,{children:`SpiritLocketOfBoreas`})]}),y(f,{children:[g(`code`,{children:`"The Catch"`}),` `,g(R.default,{sx:{verticalAlign:`bottom`}}),` `,g(`code`,{children:`TheCatch`})]})]})]})}function J(){let{t:e}=C(`statKey_gen`),t=`type StatKey\n  = ${[`hp`,`hp_`,`atk`,`atk_`,`def`,`def_`,`eleMas`,`enerRech_`,`heal_`,`critRate_`,`critDMG_`,`physical_dmg_`,`anemo_dmg_`,`geo_dmg_`,`electro_dmg_`,`hydro_dmg_`,`pyro_dmg_`,`cryo_dmg_`,`dendro_dmg_`].map(t=>`"${t}" //${e(t)}${F(t)}`).join(`
  | `)}`;return y(T,{children:[g(f,{gutterBottom:!0,variant:`h4`,children:`StatKey`}),g(M,{text:t})]})}function Y(){let{t:e}=C(`artifactNames_gen`),t=`type ArtifactSetKey\n  = ${[...new Set(n)].sort().map(t=>`"${t}" //${e(`artifactNames_gen:${t}`)}`).join(`
  | `)}`;return y(T,{children:[g(f,{gutterBottom:!0,variant:`h4`,children:`ArtifactSetKey`}),g(M,{text:t})]})}function X(){let{t:e}=C(`charNames_gen`),t=o(),{gender:n}=l(),i=`type CharacterKey\n  = ${[...new Set(r)].sort().map(r=>`"${r}" //${e(`charNames_gen:${a(t.chars.LocationToCharacterKey(r),n)}`)}`).join(`
  | `)}`;return y(T,{children:[g(f,{gutterBottom:!0,variant:`h4`,children:`CharacterKey`}),g(M,{text:i})]})}function Z(){let{t:e}=C(`weaponNames_gen`),t=`type WeaponKey\n  = ${[...new Set(c)].sort().map(t=>`"${t}" //${e(`weaponNames_gen:${t}`)}`).join(`
  | `)}`;return y(T,{children:[g(f,{gutterBottom:!0,variant:`h4`,children:`WeaponKey`}),g(M,{text:t})]})}function Q(){let{t:e}=C(`material_gen`),t=`type MaterialKey\n  = ${Object.keys(P.material).sort().map(t=>`"${t}" // ${e(`${t}.name`)}`).join(`
  | `)}`;return y(T,{children:[g(f,{gutterBottom:!0,variant:`h4`,children:`MaterialKey`}),y(f,{gutterBottom:!0,children:[`The item names are taken from the english translation, and then converted into`,` `,g(b,{component:m,to:`KeyNaming`,children:g(`code`,{children:`PascalCase`})}),`.`]}),g(M,{text:t})]})}function $(){return y(d,{display:`flex`,flexDirection:`column`,gap:2,children:[g(f,{gutterBottom:!0,variant:`h4`,children:`Version History`}),y(s,{children:[g(D,{children:g(f,{children:`Version 1`})}),g(x,{}),g(D,{children:y(f,{children:[`Created general `,g(`code`,{children:`IGOOD`}),` format with character, weapon, artifact fields.`]})})]}),y(s,{children:[g(D,{children:g(f,{children:`Version 2`})}),g(x,{}),g(D,{children:y(f,{children:[`Adds `,g(`code`,{children:`materials`}),` field to `,g(`code`,{children:`IGOOD`}),`. All other fields remain the same. V2 is backwards compatible with V1.`]})})]}),y(s,{children:[g(D,{children:g(f,{children:`Version 3`})}),g(x,{}),g(D,{children:y(f,{children:[`Adds new fields to `,g(`code`,{children:`IArtifact`}),` to represent new in-game properties, store initial rolls for reroll information, and help differentiate between 3 and 4-line starts for 5* artifacts. All other fields remain the same. V3 is backwards compatible with V2.`,g(`br`,{}),`New fields for `,g(`code`,{children:`IArtifact`}),`:`,` `,g(`code`,{children:`totalRolls, astralMark, elixirCrafted, unactivatedSubstats`}),g(`br`,{}),`New field for `,g(`code`,{children:`ISubstat`}),`: `,g(`code`,{children:`initialValue`})]})})]})]})}export{V as default};