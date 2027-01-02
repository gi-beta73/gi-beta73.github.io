/* Stellar Optimizer service worker — makes repeat visits load from the browser cache.
 * - files that never change (content-hashed names, or `?v=<content hash>`): cache-first, in a cache
 *   that outlives the deploys
 * - other same-origin GET files: stale-while-revalidate
 * - page navigations (index.html): network-first, fall back to the cache after 2s / offline
 */
// Named after the build (stamped at build time): each deploy is a new worker. It waits while pages
// are open, and takes over when one asks for it (the update notice's Reload, which then reloads
// that page) or once they are all closed. It never reloads a page.
const CACHE = 'go-cache-mye74hd2'
const PREFIX = 'go-cache-'
/** The files that never change, of any build: what a deploy left as it was is not fetched again */
const FILES = 'go-files'
/** This build's scripts and styles, and its texts' version (stamped at build time) */
const CODE = new Set('calculator-CG5_Ig07.js index-Ct1FGfE-.js AddArtInfo-CDONVe1K.js AddRounded-ClXaT5qy.js Alert-C6GYDDky.js ArtifactCard-CmCkv6Bu.js ArtifactSetTooltip-mcf0QXhj.js ArtifactSetTooltipTitle-BP8yP85n.js ArtifactTooltip-GDZrdAc1.js ArtifactTrans-D9D03uss.js Artifacts-SL4ICEoi.js BulkActionsMenu-BFec4fGu.js CardContent-DjkCIwtm.js CardHeaderCustom-DaOPJHuq.js ChangelogDialogContent-CKd9SA8O.js CharIconSideElement-wSUiQxib.js CharacterSelectionModal-ahvieQ4b.js Characters-Bz4OGe2g.js Check-CfOvpUbG.js CheckCircleRounded-Bo8Qfe-3.js Checkbox-TPGA50WT.js Checkroom-B7FeOYPq.js Chip-DasW-FRH.js CircularProgress-To9hz5lR.js Close-h76rJC4m.js CodeBlock-Um823d4V.js ContentCopy-DXvGragJ.js ContentCopyRounded-nv732x3W.js DatabaseCard-DoxRuG3x.js DeleteForever-CnusKDKh.js DeleteOutlineRounded-BrQvABg_.js DocumentDisplay-DpyBPgGF.js Download-DhvQ7bk0.js DropdownButton-B5rYjmdX.js ElementToggle-DWkhL500.js EnkaImportDialog-_o9qLOsB.js ErrorFallback-Coti6QI5.js ExpandMoreRounded-Bg2Ze8W1.js FeedbackPanel-vDvbPsUQ.js FieldDisplay-DzrKXbtN.js Fold-595Vcpdd.js FormControlLabel-DDH5MDzW.js GearCard-Yz3AOVfA.js GroupAddRounded-CCeZofON.js HomeTileArt-CeWuOSdD.js ImgIcon-Cp-aNkCk.js InfoDisplay-DG6wEaWy.js InfoOutlined-CuKsj-dE.js InfoTooltip-D5RZ3_Nj.js InputBase-Bs4p7GuZ.js KeyboardArrowDownRounded-rvRBdlsb.js LinearProgress-63KfrSre.js MemberArt-C2n-axu6.js ModalWrapper-GAILd-Wq.js NumberInputLazy-CQ1izBIO.js OpenInNew-D02llQhG.js PageHeader-CTtTcL_0.js Person-rX6qyflR.js RecentTeams-CjyXsI4e.js ReplayRounded-CPqnHZnS.js SandsIcon-viiZ5PnN.js SearchField-Bjg_GpEn.js SheetUtil-Bpa1yPw9.js SolidToggleButtonGroup-ojWqnO_l.js SortByButton-fd3mfYg4.js StarDisplay-X00HuJxt.js SubstatMultiAutocomplete-CZx7rZPy.js Switch-kZYVQThK.js SwitchBase-7rQCkHxQ.js SyncRounded-s9vqs5gL.js Tabs-BmX1ag-b.js TcBuildGear-C1MGPRPa.js TeamCard-C1IzWjem.js TeamDelModal-C0V_m9oi.js TeamLinkImport-CQPaXKlo.js TextField-CS0HNbY7.js ToggleButtonGroup-ClVrHWxC.js Trans-DrYpnSNU.js Upload-BL2YyoUm.js Upload-BeLb27fZ.js WeaponDetails-BULoa2nE.js WeaponEditor-DFo3p6zX.js WeaponRarityToggle-Bn8dH1BT.js WeaponTile-BqU3uYZu.js WeaponTrans-CGIClTvo.js WearerButton-CY2-vdq3.js _virtual_changelog-page-1-DTiHyQa9.js _virtual_changelog-page-10-CFLqrtVv.js _virtual_changelog-page-11-DhtsyjHa.js _virtual_changelog-page-12-DXwhBae4.js _virtual_changelog-page-13-DOqiTwcK.js _virtual_changelog-page-14-C7GB8Rh_.js _virtual_changelog-page-15-3OnKeiZP.js _virtual_changelog-page-16-8ThDYNeX.js _virtual_changelog-page-17-BQufDCqJ.js _virtual_changelog-page-18-BWOzgynn.js _virtual_changelog-page-19-BfqCalZq.js _virtual_changelog-page-2-CG_NR_Mm.js _virtual_changelog-page-20-xGPaaKM9.js _virtual_changelog-page-21-JtJJK_b8.js _virtual_changelog-page-22-aoIUqIlU.js _virtual_changelog-page-23-BDSTamQ4.js _virtual_changelog-page-24-Dn42efur.js _virtual_changelog-page-25-CVfQ33J2.js _virtual_changelog-page-26-CiGu2Hiv.js _virtual_changelog-page-27-Bxt_0DwV.js _virtual_changelog-page-28-Cbsc7f49.js _virtual_changelog-page-29-z4oRrJjH.js _virtual_changelog-page-3-C8xMJNSU.js _virtual_changelog-page-30-ChQebPO2.js _virtual_changelog-page-31-BH3g3j_V.js _virtual_changelog-page-32-Dzaz6lVA.js _virtual_changelog-page-33-C1nUyfDI.js _virtual_changelog-page-34-DAkuEhBn.js _virtual_changelog-page-35-CynmLo-y.js _virtual_changelog-page-4-HlviKLox.js _virtual_changelog-page-5-DQ2pQdqL.js _virtual_changelog-page-6-sZeC-VmH.js _virtual_changelog-page-7-B_5tkNdC.js _virtual_changelog-page-8-CwSRwVId.js _virtual_changelog-page-9-DEOqWWE-.js allStats-F19UJ2It.js app-core-DG2mCRlz.js artifacts-DxZaaEJO.js assets-BjL1ejHk.js assumedRotation-1xSn3okC.js buildTcData-AuoGVQCT.js calculatorSettings-DhxBBDCO.js charData-BLkJdyeq.js characterNameSearchFields-Dl1XAh7o.js characters-BxVllr7g.js connection-C0AN1M3g.js create-D6q-RbP3.js currentDps-XtmWJt_6.js enkaShowcase-9Z6PWyOv.js feedbackSend-BrEIQsZu.js format-DNXBKBGz.js itemTile-BJih7d9V.js makeLink-WDXzqed4.js memberNames-DemcuuU7.js members-BVYGnWMo.js pageAgent-CKtu5svV.js possible-BSNgHKNq.js read-RU2oFaQb.js removeCharacter-D_l5P3i9.js rightToLeftStyles-BC6QXEkQ.js rolldown-runtime-C0FnF6B9.js rotationReplay-Dmn55dfl.js src-0g9Qw_6X.js src-27Pd3GZi.js src-BN0GzyiI.js src-BqzhBAt3.js src-CLzpsvki.js src-CoAoQ1aq.js src-D1e_f41d.js src-DTidP2X4.js src-D_N84q_h.js src-DbwKRt8t.js src-HZZlNZ-b.js src-h_kzPZmt.js src-pWqSZvj2.js src-yEC28Vsv.js statName-CE6gqozi.js statPercent-UP07AVyq.js steadyWorker-CxA0STL8.js store-CImCzIYu.js teamLinkApply-DpMz8kfK.js useBoolState-BtQB-b09.js useDataEntryBase-SGox3RT-.js useDataManagerBase-NieSapq8.js useMoveMembers-CfqXrAaT.js useTeam-DzURdjPC.js utils-Dej2AFiP.js vendor-z6RT76Af.js writtenRotation-BVJfg3mp.js BackgroundWorker-DWcP0-5p.js agent.worker-R5WhKKSU.js app-core-DS9xVylJ.css index-BUFjllNw.css kqmBuild.worker-kfAD1vcU.js kqmReplay.worker-QDxjTQSi.js kqmRun.worker-CdS9wYtk.js optimizeTcWorker-CvepiI9E.js rotationClimb.worker-Do_yyCoK.js rotationSearch.worker-w_V_hxPI.js sensitivity.worker-BKqZYe68.js teamOpt.worker-jIR3Phyv.js tesseract-core-lstm.wasm-CceGgixN.js tesseract-core-simd-lstm.wasm-BBKIQPud.js worker-BU05YZYv.js worker.min-BBm1duom.js workers-evaluate-VDmNCQFT.js workers-kqm-DtyyBnB8.js workers-kqmBuildSent-CAr92e9U.js workers-kqmTriedRun-CJ-CBqo-.js workers-optimizeTc-B1Z3HSiB.js workers-preprocess-DL-JbyeX.js workers-rolldown-runtime-DK3Fl9T5.js workers-rotationClimbJobs-Dfg9dWPw.js workers-rotationFirst-BPxVS4v9.js workers-rotationSearchScore-DkY5CCfH.js workers-runTeam-D8ggyvHk.js workers-search-I2a2_aOT.js workers-sensitivityJobs-BaNZxQKQ.js workers-src-6wQgZnRx.js workers-src-D6AR7m5u.js workers-workerError-DSUjTIf1.js workers-writerJobs-B_L-O--r.js writer.worker-B4MzEAZU.js'.split(' '))
const TEXTS = 'cecf7b8bf6'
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

const cachedIn = async (name, req) => (await caches.open(name)).match(req)
/** (or in the cache of an earlier build: `tidy` has not moved it yet) */
const cachedAnywhere = async (name, req) =>
  (await cachedIn(name, req)) ?? caches.match(req)
/** When the browser's storage is full or damaged, reading a cache fails: the network then answers */
const unlessRefused = (copy) => copy.catch(() => undefined)

/** Store a copy of a complete (200) response, stamped with the time it was cached. */
async function store(name, req, res, stamps) {
  if (res.status !== 200 || res.type !== 'basic') return // skip e.g. 206 range responses
  // (a page sent in a script's or a text's place would stay)
  const isPage = res.headers.get('content-type')?.includes('text/html')
  if (isPage && req.mode !== 'navigate') return
  const headers = new Headers(res.headers)
  headers.set(CACHED_AT, String(Date.now()))
  for (const stamp in stamps) headers.set(stamp, stamps[stamp])
  const body = await res.blob()
  const cache = await caches.open(name)
  await cache.put(
    req,
    new Response(body, { status: 200, statusText: res.statusText, headers })
  )
}

/**
 * Fetch from the network; a copy is stored in the cache in the background.
 * `event.waitUntil` is registered while the response is still pending, as required.
 */
function fetchAndStore(name, req, event, request = fetch(req), stamps = {}) {
  let stored = Promise.resolve()
  const response = request.then((res) => {
    stored = store(name, req, res.clone(), stamps)
    return res
  })
  event.waitUntil(response.then(() => stored).catch(() => undefined))
  return response
}

/** Asked for once more when it fails: a page that misses one of its scripts doesn't start */
const fetchTwice = (req) => fetch(req).catch(() => fetch(req))

async function cacheFirst(req, event) {
  const hit = await unlessRefused(cachedAnywhere(FILES, req))
  if (!hit) return fetchAndStore(FILES, req, event, fetchTwice(req))
  // A text fetched while a deploy was being published may be the one before, under the new version:
  // asked for once more, at its second use
  if (isText(new URL(req.url)) && !hit.headers.has(CHECKED)) {
    const again = fetch(req, { cache: 'no-cache' })
    fetchAndStore(FILES, req, event, again, { [CHECKED]: '1' }).catch(() => {})
  }
  return hit
}

async function staleWhileRevalidate(req, event) {
  const hit = await unlessRefused(cachedIn(CACHE, req))
  const update = fetchAndStore(CACHE, req, event)
  return hit ?? update
}

async function networkFirst(req, event) {
  const cached = () => unlessRefused(cachedAnywhere(CACHE, req))
  const preloaded = Promise.resolve(event.preloadResponse)
  const network = fetchAndStore(
    CACHE,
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
  // the site's services (Enka, gcsim...): their answers change
  if (url.pathname.startsWith('/api/')) return
  if (req.mode === 'navigate') {
    event.respondWith(networkFirst(req, event))
  } else if (neverChanges(url)) {
    event.respondWith(cacheFirst(req, event))
  } else {
    event.respondWith(staleWhileRevalidate(req, event))
  }
})
