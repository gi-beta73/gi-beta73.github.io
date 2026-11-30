import{o as e,t}from"./rolldown-runtime-C0FnF6B9.js";import{i as n,n as r,o as i,r as a}from"./DatabaseContext-CdIjmTFi.js";import{Fr as o,d as s,et as c,f as l,g as u,h as d,hr as f,p,t as m,u as h}from"./useTranslation-CMstqeRe.js";import{t as g}from"./CardContent-C8dbB6c6.js";import{t as _}from"./Link-ZDz2SPQZ.js";import{n as v,t as y}from"./Tabs-C6cEOzPx.js";import{t as b}from"./SqBadge-BXKCp8on.js";import{t as x}from"./CodeBlock-B6w0QU7A.js";import{a as S,l as C,r as w}from"./dist-YSBMbfv3.js";import{t as T}from"./PageHeader-CYXPtPWc.js";import{F as E,h as D,l as O}from"./src-B5yZkYu9.js";import{n as k}from"./weapon-Cfw8YpHH.js";import{n as A,t as j}from"./useDBMeta-r0IRyQPp.js";import{t as M}from"./useDatabase-CydbRAeO.js";import{t as N}from"./util-CIuJoRXW.js";import{In as P,On as F}from"./index-C_1Pev5b.js";var I=t((e=>{var t=c();Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var n=t(r()),i=f();e.default=(0,n.default)((0,i.jsx)(`path`,{d:`M16.01 11H4v2h12.01v3L20 12l-3.99-4z`}),`ArrowRightAlt`)})),L=e(o()),R=e(I()),z=`https://stellaroptimizer.com/#/teams/import?data=z.<base64url(deflateRaw(JSON))>`;function B(){return l(h,{children:p(g,{sx:{display:`flex`,flexDirection:`column`,gap:1.5},children:[l(u,{variant:`h5`,children:`Team links`}),l(u,{children:`A team link opens a team from another site in Stellar Optimizer: its members, their builds and its rotation. The player imports it as a new team, then runs it on those builds or switches to their own. No server or API is needed: the team rides in the link.`}),l(x,{text:z}),l(u,{children:`The format (fields, rules, rotation syntax and code to make the link) is on its own page.`}),l(`div`,{children:l(i,{variant:`outlined`,color:`inherit`,href:`/import-spec/`,target:`_blank`,rel:`noopener`,children:`Team link format`})})]})})}function V(){let{params:{currentTab:e}}=C(`/doc/:currentTab`)??{params:{currentTab:``}};return p(d,{display:`flex`,flexDirection:`column`,gap:1,children:[l(T,{title:`Documentation`,actions:l(b,{color:`info`,children:`Version 3`})}),l(h,{children:l(g,{children:p(P,{container:!0,spacing:1,children:[l(P,{item:!0,xs:12,md:2,children:l(h,{bgt:`light`,sx:{height:`100%`},children:p(y,{orientation:`vertical`,value:e,"aria-label":`Documentation Navigation`,sx:{borderRight:1,borderColor:`divider`},children:[l(v,{label:`Overview`,value:``,component:F,to:``}),l(v,{label:`Key naming convention`,value:`KeyNaming`,component:F,to:`KeyNaming`}),l(v,{label:l(`code`,{children:`StatKey`}),value:`StatKey`,component:F,to:`StatKey`}),l(v,{label:l(`code`,{children:`ArtifactSetKey`}),value:`ArtifactSetKey`,component:F,to:`ArtifactSetKey`}),l(v,{label:l(`code`,{children:`CharacterKey`}),value:`CharacterKey`,component:F,to:`CharacterKey`}),l(v,{label:l(`code`,{children:`WeaponKey`}),value:`WeaponKey`,component:F,to:`WeaponKey`}),l(v,{label:l(`code`,{children:`MaterialKey`}),value:`MaterialKey`,component:F,to:`MaterialKey`}),l(v,{label:`Team links`,value:`TeamLink`,component:F,to:`TeamLink`}),l(v,{label:`Version History`,value:`VersionHistory`,component:F,to:`VersionHistory`})]})})}),l(P,{item:!0,xs:12,md:10,children:l(h,{bgt:`light`,sx:{height:`100%`},children:l(g,{children:l(L.Suspense,{fallback:l(a,{variant:`rectangular`,width:`100%`,height:600}),children:p(S,{children:[l(w,{index:!0,element:l(K,{})}),l(w,{path:`/VersionHistory`,element:l($,{})}),l(w,{path:`/MaterialKey`,element:l(Q,{})}),l(w,{path:`/ArtifactSetKey`,element:l(Y,{})}),l(w,{path:`/WeaponKey`,element:l(Z,{})}),l(w,{path:`/CharacterKey`,element:l(X,{})}),l(w,{path:`/StatKey`,element:l(J,{})}),l(w,{path:`/KeyNaming`,element:l(q,{})}),l(w,{path:`/TeamLink`,element:l(B,{})})]})})})})})]})})})]})}var H=`interface IGOOD {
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
}`;function K(){return p(s,{children:[l(u,{gutterBottom:!0,variant:`h4`,children:`Genshin Open Object Description (GOOD)`}),p(u,{gutterBottom:!0,children:[l(`strong`,{children:`GOOD`}),` is a data format description to map Genshin Data into a parsable JSON. This is intended to be a standardized format to allow Genshin developers/programmers to transfer data without needing manual conversion.`]}),l(u,{gutterBottom:!0,children:`Stellar Optimizer's database export conforms to this format. For compatibility with other GOOD tools, exports keep the source name shown in the examples below.`}),l(x,{text:H}),l(`br`,{}),l(u,{gutterBottom:!0,variant:`h4`,children:`Artifact data representation`}),l(x,{text:U}),l(`br`,{}),l(u,{gutterBottom:!0,variant:`h4`,children:`Weapon data representation`}),l(x,{text:W}),l(`br`,{}),l(u,{gutterBottom:!0,variant:`h4`,children:`Character data representation`}),l(x,{text:G})]})}function q(){return p(h,{children:[l(g,{children:l(u,{children:`Key Naming Convention`})}),l(n,{}),p(g,{children:[p(u,{gutterBottom:!0,children:[`The keys in the GOOD format, like Artifact sets, weapon keys, character keys, are all in `,l(`strong`,{children:`PascalCase`}),`. This makes the name easy to derive from the in-game text, assuming no renames occur. If a rename is needed, then the standard will have to increment versions. (Last change was in 1.2 when the Prototype weapons were renamed)`]}),p(u,{gutterBottom:!0,children:[` `,`To derive the PascalKey from a specific name, remove all symbols from the name, and Capitalize each word:`]}),p(u,{children:[l(`code`,{children:`Gladiator's Finale`}),` `,l(R.default,{sx:{verticalAlign:`bottom`}}),` `,l(`code`,{children:`GladiatorsFinale`})]}),p(u,{children:[l(`code`,{children:`Spirit Locket of Boreas`}),` `,l(R.default,{sx:{verticalAlign:`bottom`}}),` `,l(`code`,{children:`SpiritLocketOfBoreas`})]}),p(u,{children:[l(`code`,{children:`"The Catch"`}),` `,l(R.default,{sx:{verticalAlign:`bottom`}}),` `,l(`code`,{children:`TheCatch`})]})]})]})}function J(){let{t:e}=m(`statKey_gen`),t=`type StatKey\n  = ${[`hp`,`hp_`,`atk`,`atk_`,`def`,`def_`,`eleMas`,`enerRech_`,`heal_`,`critRate_`,`critDMG_`,`physical_dmg_`,`anemo_dmg_`,`geo_dmg_`,`electro_dmg_`,`hydro_dmg_`,`pyro_dmg_`,`cryo_dmg_`,`dendro_dmg_`].map(t=>`"${t}" //${e(t)}${N(t)}`).join(`
  | `)}`;return p(s,{children:[l(u,{gutterBottom:!0,variant:`h4`,children:`StatKey`}),l(x,{text:t})]})}function Y(){let{t:e}=m(`artifactNames_gen`),t=`type ArtifactSetKey\n  = ${[...new Set(E)].sort().map(t=>`"${t}" //${e(`artifactNames_gen:${t}`)}`).join(`
  | `)}`;return p(s,{children:[l(u,{gutterBottom:!0,variant:`h4`,children:`ArtifactSetKey`}),l(x,{text:t})]})}function X(){let{t:e}=m(`charNames_gen`),t=M(),{gender:n}=j(),r=`type CharacterKey\n  = ${[...new Set(O)].sort().map(r=>`"${r}" //${e(`charNames_gen:${D(t.chars.LocationToCharacterKey(r),n)}`)}`).join(`
  | `)}`;return p(s,{children:[l(u,{gutterBottom:!0,variant:`h4`,children:`CharacterKey`}),l(x,{text:r})]})}function Z(){let{t:e}=m(`weaponNames_gen`),t=`type WeaponKey\n  = ${[...new Set(k)].sort().map(t=>`"${t}" //${e(`weaponNames_gen:${t}`)}`).join(`
  | `)}`;return p(s,{children:[l(u,{gutterBottom:!0,variant:`h4`,children:`WeaponKey`}),l(x,{text:t})]})}function Q(){let{t:e}=m(`material_gen`),t=`type MaterialKey\n  = ${Object.keys(A.material).sort().map(t=>`"${t}" // ${e(`${t}.name`)}`).join(`
  | `)}`;return p(s,{children:[l(u,{gutterBottom:!0,variant:`h4`,children:`MaterialKey`}),p(u,{gutterBottom:!0,children:[`The item names are taken from the english translation, and then converted into`,` `,l(_,{component:F,to:`KeyNaming`,children:l(`code`,{children:`PascalCase`})}),`.`]}),l(x,{text:t})]})}function $(){return p(d,{display:`flex`,flexDirection:`column`,gap:2,children:[l(u,{gutterBottom:!0,variant:`h4`,children:`Version History`}),p(h,{children:[l(g,{children:l(u,{children:`Version 1`})}),l(n,{}),l(g,{children:p(u,{children:[`Created general `,l(`code`,{children:`IGOOD`}),` format with character, weapon, artifact fields.`]})})]}),p(h,{children:[l(g,{children:l(u,{children:`Version 2`})}),l(n,{}),l(g,{children:p(u,{children:[`Adds `,l(`code`,{children:`materials`}),` field to `,l(`code`,{children:`IGOOD`}),`. All other fields remain the same. V2 is backwards compatible with V1.`]})})]}),p(h,{children:[l(g,{children:l(u,{children:`Version 3`})}),l(n,{}),l(g,{children:p(u,{children:[`Adds new fields to `,l(`code`,{children:`IArtifact`}),` to represent new in-game properties, store initial rolls for reroll information, and help differentiate between 3 and 4-line starts for 5* artifacts. All other fields remain the same. V3 is backwards compatible with V2.`,l(`br`,{}),`New fields for `,l(`code`,{children:`IArtifact`}),`:`,` `,l(`code`,{children:`totalRolls, astralMark, elixirCrafted, unactivatedSubstats`}),l(`br`,{}),`New field for `,l(`code`,{children:`ISubstat`}),`: `,l(`code`,{children:`initialValue`})]})})]})]})}export{V as default};