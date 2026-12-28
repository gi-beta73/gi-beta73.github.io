/* Stellar Optimizer service worker — makes repeat visits load from the browser cache.
 * - files that never change (content-hashed names, or `?v=<content hash>`): cache-first, in a cache
 *   that outlives the deploys
 * - other same-origin GET files: stale-while-revalidate
 * - page navigations (index.html): network-first, fall back to the cache after 2s / offline
 */
// Named after the build (stamped at build time): each deploy is a new worker. It waits while pages
// are open, and takes over when one asks for it (the update notice's Reload, which then reloads
// that page) or once they are all closed. It never reloads a page.
const CACHE = 'go-cache-my76j90m'
const PREFIX = 'go-cache-'
/** The files that never change, of any build: what a deploy left as it was is not fetched again */
const FILES = 'go-files'
/** This build's scripts and styles, and its texts' version (stamped at build time) */
const CODE = new Set('index-BPLAat0i.js AddArtInfo-BQF-BNg_.js Alert-CO7MS2hf.js ArtifactCard-GEWw4Vgj.js ArtifactSetTooltip-CMjg-UM-.js ArtifactSetTooltipTitle-CMrHhnb7.js ArtifactTooltip-ohofeloD.js ArtifactTrans-BgNmWr-6.js Artifacts-D_nWAVLG.js BulkActionsMenu-Dcgq9QzG.js CardContent-BZQL6_r1.js CardHeaderCustom-BtcCtZvo.js ChangelogDialogContent-DwLq6Jmt.js CharIconSideElement-DvTeOjRu.js CharacterSelectionModal-CkBIbOBH.js Characters-CNYGlDgX.js Check-BZ5B9QKj.js CheckBoxOutlineBlank-DvOX5dCv.js CheckCircleRounded-DpTKIAxo.js Checkbox-BdoT1hGL.js Checkroom-Bay-eCxB.js Chip-BOTHlXq9.js CircularProgress-1NzfwWH4.js Close-DK2YgLFj.js ContentCopy-NoMTu7cz.js ContentCopyRounded-mRVQui6F.js DatabaseCard-D2aNnq0F.js DeleteForever-D92wSG-O.js DocumentDisplay-DekiWCov.js Download-D7G-8t7C.js DropdownButton-mA1wkEGL.js ElementToggle-CmdMbaRr.js EnkaImportDialog-DuH9qmSf.js ErrorFallback-MitU7gcc.js ExpandMoreRounded-BiPdalGB.js FeedbackPanel-DqJgUPNF.js FieldDisplay-KZAhtKO6.js Fold-De5iY8hz.js FormControlLabel-QKVhHxiC.js GearCard-CDNkpZnU.js GroupAddRounded-BnT59FuA.js HomeTileArt-BQ7pdfw-.js ImgIcon-BcSEPmWW.js InfoDisplay-Qsitvt1z.js InfoOutlined-DiRM8mK4.js InfoTooltip-DF27Vm0D.js InputBase-C1tKbJO8.js LinearProgress-C1vCRf9y.js MemberArt-ncxvnuRI.js ModalWrapper-DyAvsn6b.js NumberInputLazy-DwYY82lO.js OpenInNew-D6ItZJrH.js PageHeader-O63TamFl.js Person-BUjrXubd.js RecentTeams-CWbnc7LX.js SandsIcon-BxFVDicM.js SearchField-BBX7Zcp5.js SheetUtil-Ceo1onAW.js SolidToggleButtonGroup-CeEGXxV0.js SortByButton-BMtAXMgq.js StarDisplay-pD1eQVL7.js SubstatMultiAutocomplete-vjjghEyp.js Switch-CS3059WS.js SwitchBase-Dip_Qyoi.js Tabs-Dzhzv8Ki.js TcBuildGear-B0Urpkmu.js TeamCard-DxSHGJxl.js TeamDelModal-CFeeUZ2M.js TeamLinkImport-DFQiX47z.js TextField-5X_CFKOn.js ToggleButtonGroup-BAXAuwgI.js Trans-8J_TEaMt.js Upload-Bxy26Me9.js Upload-DpjhvRG1.js WeaponDetails-BqP8FKKH.js WeaponEditor-i83OERpE.js WeaponRarityToggle-B23ptl0F.js WeaponTile-D70D2teK.js WeaponTrans-z_V9_kUZ.js WearerButton-C43WUEsc.js _virtual_changelog-page-1-Bh1POSJB.js _virtual_changelog-page-10-BOg66Bv4.js _virtual_changelog-page-11-DNSqeO1K.js _virtual_changelog-page-12-IHjmuhht.js _virtual_changelog-page-13-BP2UXjsD.js _virtual_changelog-page-14-C-G--s0-.js _virtual_changelog-page-15-0VbqHNge.js _virtual_changelog-page-16-D7E7fqNh.js _virtual_changelog-page-17-BpNaK_hi.js _virtual_changelog-page-18-DBN0-jHu.js _virtual_changelog-page-19-Bg14Wijl.js _virtual_changelog-page-2-BgWzwrB8.js _virtual_changelog-page-20-evikGd9m.js _virtual_changelog-page-21-Bu03lQOt.js _virtual_changelog-page-22-CnccrzKq.js _virtual_changelog-page-23-BSAxWl1V.js _virtual_changelog-page-24-DC6KJGN8.js _virtual_changelog-page-25-Cam4RUc7.js _virtual_changelog-page-26-DsbQHzRS.js _virtual_changelog-page-3-DZiOSXa2.js _virtual_changelog-page-4-Dmd2cWEK.js _virtual_changelog-page-5-CIFx-1mL.js _virtual_changelog-page-6-BVkHCGq8.js _virtual_changelog-page-7-CjX7wYaj.js _virtual_changelog-page-8-DNuhD-Lt.js _virtual_changelog-page-9-_wIHjELa.js allStats-DM9CkE5A.js app-core-BAgSB-ta.js assets-BjL1ejHk.js assumedRotation-BIHwwp72.js buildTcData-BJPiUqVv.js characterNameSearchFields-Dr8UMLBF.js currentDps-DYyKibmN.js enkaShowcase-BvIMEuyi.js feedbackSend-Ccw21v3q.js itemTile-C2-TgDT7.js memberNames-Ccn8HkL5.js members-BWAEQ2Up.js removeCharacter-D_l5P3i9.js rolldown-runtime-C0FnF6B9.js rotationReplay-7-IsoaEl.js src-BBDAHi-Q.js src-BR0logpW.js src-Bl9HZx6-.js src-C0Wz_dPe.js src-CEcs9_se.js src-CjjrWJwy.js src-CxAv0yUf.js src-DbUgwuWm.js src-DfqNy41B.js src-Fh7x47cA.js src-d_httGmv.js src-koFOIJg_.js src-yEC28Vsv.js statName-RLnH5W4g.js statPercent-UP07AVyq.js teamLink-jHAJ1MZR.js teamLinkApply-CcmLe0W_.js useBoolState-CbbI9wej.js useDataEntryBase-CGmEiqxM.js useDataManagerBase-BHFFNk8K.js useMoveMembers-Cg6DkNSH.js useTeam-CNHFdP67.js vendor-CaRjyC5T.js BackgroundWorker-D7u1iWZH.js app-core-DS9xVylJ.css index-DvaXmMGR.css kqmBuild.worker-B8SAaZhX.js kqmReplay.worker-Nl6cU6Id.js kqmRun.worker-DKCHQG5e.js optimizeTcWorker-y3XPpLDP.js rotationClimb.worker-DYn57uVr.js rotationSearch.worker-CQ5bQZtJ.js sensitivity.worker-DUZ10MDg.js teamOpt.worker-BwIY8kjn.js worker-WXaJguOE.js writer.worker-BTvFTl3y.js'.split(' '))
const TEXTS = '7b73716385'
const HASHED = /-[A-Za-z0-9_-]{8}\.[a-z0-9]+$/i
const IS_CODE = /\.(js|css)$/
const DAY_MS = 24 * 60 * 60 * 1000
const MAX_AGE_MS = 30 * DAY_MS
const CACHED_AT = 'x-go-cached-at'
const CHECKED = 'x-go-checked'
const META = new Request('./__go-sw-last-cleanup__')

self.addEventListener('message', (event) => {
  if (event.data === 'skipWaiting') self.skipWaiting()
  else if (event.data === 'tidy') event.waitUntil(tidy().catch(() => undefined))
})
self.addEventListener('activate', (event) => {
  event.waitUntil(
    Promise.all([
      // (the page is requested while this worker starts, not after)
      self.registration.navigationPreload?.enable().catch(() => undefined),
      self.clients.claim(),
    ])
  )
})

const isText = (url) => url.searchParams.has('v')
const neverChanges = (url) => HASHED.test(url.pathname) || isText(url)

/** Store a copy of a complete (200) response, stamped with the time it was cached. */
async function store(cache, req, res, stamps) {
  if (res.status !== 200 || res.type !== 'basic') return // skip e.g. 206 range responses
  // (a page sent in a script's or a text's place would stay)
  const isPage = res.headers.get('content-type')?.includes('text/html')
  if (isPage && req.mode !== 'navigate') return
  const headers = new Headers(res.headers)
  headers.set(CACHED_AT, String(Date.now()))
  for (const name in stamps) headers.set(name, stamps[name])
  const body = await res.blob()
  await cache.put(
    req,
    new Response(body, { status: 200, statusText: res.statusText, headers })
  )
}

/**
 * Fetch from the network; a copy is stored in the cache in the background.
 * `event.waitUntil` is registered while the response is still pending, as required.
 */
function fetchAndStore(cache, req, event, request = fetch(req), stamps = {}) {
  let stored = Promise.resolve()
  const response = request.then((res) => {
    stored = store(cache, req, res.clone(), stamps)
    return res
  })
  event.waitUntil(response.then(() => stored).catch(() => undefined))
  return response
}

/** Asked for once more when it fails: a page that misses one of its scripts doesn't start */
const fetchTwice = (req) => fetch(req).catch(() => fetch(req))

async function cacheFirst(req, event) {
  let files
  let hit
  try {
    files = await caches.open(FILES)
    // (or in the cache of an earlier build, not moved yet: see `tidy`)
    hit = (await files.match(req)) ?? (await caches.match(req))
  } catch {
    return fetchTwice(req)
  }
  if (!hit) return fetchAndStore(files, req, event, fetchTwice(req))
  // A text fetched while a deploy was being published may be the one before, under the new version:
  // asked for once more, at its second use
  if (isText(new URL(req.url)) && !hit.headers.has(CHECKED)) {
    const again = fetch(req, { cache: 'no-cache' })
    fetchAndStore(files, req, event, again, { [CHECKED]: '1' }).catch(() => {})
  }
  return hit
}

async function staleWhileRevalidate(req, event) {
  const cache = await caches.open(CACHE)
  const hit = await cache.match(req)
  const update = fetchAndStore(cache, req, event)
  return hit ?? update
}

async function networkFirst(req, event) {
  const cache = await caches.open(CACHE)
  const cached = async () =>
    // (none of this build yet: the page an earlier build's worker stored)
    (await cache.match(req)) ?? (await caches.match(req))
  const preloaded = Promise.resolve(event.preloadResponse)
  const network = fetchAndStore(
    cache,
    req,
    event,
    preloaded.then((res) => res ?? fetch(req))
  )
  let timer
  const slow = new Promise((resolve) => {
    timer = setTimeout(resolve, 2000)
  })
  try {
    // Slow network: serve the cached page if there is one, otherwise keep waiting for it.
    const res = await Promise.race([network, slow])
    if (res) return res
    return (await cached()) ?? (await network)
  } catch (e) {
    const hit = await cached()
    if (hit) return hit
    throw e
  } finally {
    clearTimeout(timer)
  }
}

/**
 * Whether to keep a file that never changes: this build's, or one cached lately (a page of an earlier
 * build may still be open). Pictures stay 30 days: one that is still used is simply fetched again.
 */
function wanted(req, res) {
  const url = new URL(req.url)
  const age = Date.now() - Number(res.headers.get(CACHED_AT))
  if (isText(url)) return url.searchParams.get('v') === TEXTS || age < DAY_MS
  const name = url.pathname.split('/').pop()
  if (IS_CODE.test(name)) return CODE.has(name) || age < DAY_MS
  return age < MAX_AGE_MS
}

/**
 * At most once a day, delete what is no longer used, and the caches of earlier builds (what is still
 * used moves to the lasting one). The page asks for it well after it has loaded ('tidy'); a worker
 * busy with it would hold back the next one taking over.
 */
async function tidy() {
  const cache = await caches.open(CACHE)
  const meta = await cache.match(META)
  const last = Number(meta ? await meta.text() : 0)
  if (Date.now() - last < DAY_MS) return
  await cache.put(META, new Response(String(Date.now())))
  const files = await caches.open(FILES)
  for (const name of await caches.keys()) {
    if (name === CACHE || !name.startsWith(PREFIX)) continue
    const old = await caches.open(name)
    for (const req of await old.keys()) {
      if (!neverChanges(new URL(req.url)) || (await files.match(req))) continue
      const res = await old.match(req)
      if (res && wanted(req, res)) await files.put(req, res)
    }
    await caches.delete(name)
  }
  for (const req of await files.keys()) {
    const res = await files.match(req)
    if (!res || !wanted(req, res)) await files.delete(req)
  }
}

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  if (url.origin !== self.location.origin) return
  if (req.headers.has('range')) return // let the browser handle partial (media) requests
  // what build the live site is on: always asked of the network (see src/app/updateCheck.ts)
  if (url.pathname.endsWith('/version.json')) return
  if (req.mode === 'navigate') {
    event.respondWith(networkFirst(req, event))
  } else if (neverChanges(url)) {
    event.respondWith(cacheFirst(req, event))
  } else {
    event.respondWith(staleWhileRevalidate(req, event))
  }
})
