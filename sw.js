/* Stellar Optimizer service worker — makes repeat visits load from the browser cache.
 * - files that never change (content-hashed names, or `?v=<content hash>`): cache-first, in a cache
 *   that outlives the deploys
 * - other same-origin GET files: stale-while-revalidate
 * - page navigations (index.html): network-first, fall back to the cache after 2s / offline
 */
// Named after the build (stamped at build time): each deploy is a new worker. It waits while pages
// are open, and takes over when one asks for it (the update notice's Reload, which then reloads
// that page) or once they are all closed. It never reloads a page.
const CACHE = 'go-cache-mye4luc8'
const PREFIX = 'go-cache-'
/** The files that never change, of any build: what a deploy left as it was is not fetched again */
const FILES = 'go-files'
/** This build's scripts and styles, and its texts' version (stamped at build time) */
const CODE = new Set('calculator-yN_Lf8PV.js index-22pF4PpP.js AddArtInfo-DRvRw5HX.js AddRounded-ClXaT5qy.js Alert-C6GYDDky.js ArtifactCard-CmCkv6Bu.js ArtifactSetTooltip-BkOhulXi.js ArtifactSetTooltipTitle-BP8yP85n.js ArtifactTooltip-BngrSpjJ.js ArtifactTrans-D9D03uss.js Artifacts-SL4ICEoi.js BulkActionsMenu-BFec4fGu.js CardContent-DjkCIwtm.js CardHeaderCustom-DaOPJHuq.js ChangelogDialogContent-poOTiM-j.js CharIconSideElement-wSUiQxib.js CharacterSelectionModal-ahvieQ4b.js Characters-Bz4OGe2g.js Check-CfOvpUbG.js CheckCircleRounded-Bo8Qfe-3.js Checkbox-TPGA50WT.js Checkroom-B7FeOYPq.js Chip-DasW-FRH.js CircularProgress-To9hz5lR.js Close-h76rJC4m.js CodeBlock-Um823d4V.js ContentCopy-DXvGragJ.js ContentCopyRounded-nv732x3W.js DatabaseCard-DoxRuG3x.js DeleteForever-CnusKDKh.js DeleteOutlineRounded-BrQvABg_.js DocumentDisplay-DpyBPgGF.js Download-DhvQ7bk0.js DropdownButton-B5rYjmdX.js ElementToggle-DWkhL500.js EnkaImportDialog-_o9qLOsB.js ErrorFallback-DZgXYlC6.js ExpandMoreRounded-Bg2Ze8W1.js FeedbackPanel-vDvbPsUQ.js FieldDisplay-DzrKXbtN.js Fold-595Vcpdd.js FormControlLabel-DDH5MDzW.js GearCard-Yz3AOVfA.js GroupAddRounded-CCeZofON.js HomeTileArt-CeWuOSdD.js ImgIcon-Cp-aNkCk.js InfoDisplay-DG6wEaWy.js InfoOutlined-CuKsj-dE.js InfoTooltip-D5RZ3_Nj.js InputBase-Bs4p7GuZ.js KeyboardArrowDownRounded-rvRBdlsb.js LinearProgress-63KfrSre.js MemberArt-CWBa-MYw.js ModalWrapper-GAILd-Wq.js NumberInputLazy-CQ1izBIO.js OpenInNew-D02llQhG.js PageHeader-CTtTcL_0.js Person-rX6qyflR.js RecentTeams-CjyXsI4e.js ReplayRounded-CPqnHZnS.js SandsIcon-viiZ5PnN.js SearchField-Bjg_GpEn.js SheetUtil-Bpa1yPw9.js SolidToggleButtonGroup-ojWqnO_l.js SortByButton-fd3mfYg4.js StarDisplay-X00HuJxt.js SubstatMultiAutocomplete-CZx7rZPy.js Switch-kZYVQThK.js SwitchBase-7rQCkHxQ.js SyncRounded-s9vqs5gL.js Tabs-BmX1ag-b.js TcBuildGear-CmmO1qUN.js TeamCard-C1IzWjem.js TeamDelModal-C0V_m9oi.js TeamLinkImport-C9_xzNkb.js TextField-CS0HNbY7.js ToggleButtonGroup-ClVrHWxC.js Trans-DrYpnSNU.js Upload-BL2YyoUm.js Upload-BeLb27fZ.js WeaponDetails-BULoa2nE.js WeaponEditor-DFo3p6zX.js WeaponRarityToggle-Bn8dH1BT.js WeaponTile-BqU3uYZu.js WeaponTrans-CGIClTvo.js WearerButton-CY2-vdq3.js _virtual_changelog-page-1-CZlzDTyE.js _virtual_changelog-page-10-BYxxWR0z.js _virtual_changelog-page-11-DgtWRxW3.js _virtual_changelog-page-12-D09OuqrQ.js _virtual_changelog-page-13-BAJM5rml.js _virtual_changelog-page-14-BgIw5bZy.js _virtual_changelog-page-15-Bl-wPykJ.js _virtual_changelog-page-16-DWD6Wj_D.js _virtual_changelog-page-17-BIhwDGHO.js _virtual_changelog-page-18-BSoUNrKy.js _virtual_changelog-page-19-DhzUXXMb.js _virtual_changelog-page-2-BUn3PMxj.js _virtual_changelog-page-20-BhI3zrBh.js _virtual_changelog-page-21-BruvVWFd.js _virtual_changelog-page-22-3ou5aR5w.js _virtual_changelog-page-23-Bp9eMQu-.js _virtual_changelog-page-24-WpxVNueC.js _virtual_changelog-page-25-CQtdXlDn.js _virtual_changelog-page-26-B5U8IUiO.js _virtual_changelog-page-27-B5LNVJBg.js _virtual_changelog-page-28-C8xp2uyV.js _virtual_changelog-page-29-Bijjop6-.js _virtual_changelog-page-3-DzNXuhyC.js _virtual_changelog-page-30-CG4RDdAy.js _virtual_changelog-page-31-izx7dXgP.js _virtual_changelog-page-32-C1f1zjUv.js _virtual_changelog-page-33-Dh9eDTvb.js _virtual_changelog-page-34-vKLxU8wp.js _virtual_changelog-page-35-Cafqcpiq.js _virtual_changelog-page-4-BDG3EKN7.js _virtual_changelog-page-5-CfaOyB5X.js _virtual_changelog-page-6-BEOS4xIy.js _virtual_changelog-page-7-DVHjorqw.js _virtual_changelog-page-8-BfXXVmKy.js _virtual_changelog-page-9-D2iQpx5m.js allStats-F19UJ2It.js app-core-DTpoo1HW.js artifacts-DxZaaEJO.js assets-BjL1ejHk.js assumedRotation-BgRibPMe.js buildTcData-AuoGVQCT.js calculatorSettings-DhxBBDCO.js charData-CnlQ1UQg.js characterNameSearchFields-Dl1XAh7o.js characters-BxVllr7g.js connection-C0AN1M3g.js create-D6q-RbP3.js currentDps-BFVVqZY1.js enkaShowcase-9Z6PWyOv.js feedbackSend-DpckLRKD.js format-DNXBKBGz.js itemTile-BJih7d9V.js makeLink-3O6-gBxG.js memberNames-DemcuuU7.js members-BVYGnWMo.js pageAgent-CMVEiEpx.js possible-BSNgHKNq.js read-CfWKeiTz.js removeCharacter-D_l5P3i9.js rightToLeftStyles-BC6QXEkQ.js rolldown-runtime-C0FnF6B9.js rotationReplay-B9tKwtDg.js src-0g9Qw_6X.js src-27Pd3GZi.js src-BN0GzyiI.js src-BhDZDRh2.js src-CoAoQ1aq.js src-D1e_f41d.js src-DTidP2X4.js src-DbwKRt8t.js src-DpBBdmbs.js src-GZeMue7e.js src-HZZlNZ-b.js src-eI-HKX1K.js src-pWqSZvj2.js src-yEC28Vsv.js statName-CE6gqozi.js statPercent-UP07AVyq.js steadyWorker-CxA0STL8.js store-CImCzIYu.js teamLinkApply-DpMz8kfK.js useBoolState-BtQB-b09.js useDataEntryBase-SGox3RT-.js useDataManagerBase-NieSapq8.js useMoveMembers-CfqXrAaT.js useTeam-DzURdjPC.js utils-Dej2AFiP.js vendor-z6RT76Af.js writtenRotation-DS5C5Ard.js BackgroundWorker-DWcP0-5p.js agent.worker-Cea9Rmst.js app-core-DS9xVylJ.css index-BUFjllNw.css kqmBuild.worker-C3TlFC55.js kqmReplay.worker-WHxGeWsK.js kqmRun.worker-DnHf2PaV.js optimizeTcWorker-CvepiI9E.js rotationClimb.worker-BML3nY0o.js rotationSearch.worker-ChB5_y1o.js sensitivity.worker-BSU83sfN.js teamOpt.worker-Iub0ATMX.js tesseract-core-lstm.wasm-CceGgixN.js tesseract-core-simd-lstm.wasm-BBKIQPud.js worker-BU05YZYv.js worker.min-BBm1duom.js workers-evaluate-CqHwGa4L.js workers-kqm-Ror_f1TV.js workers-kqmBuildSent-4ot8E8-q.js workers-kqmTriedRun-BZhiMCaV.js workers-optimizeTc-B1Z3HSiB.js workers-preprocess-DL-JbyeX.js workers-rolldown-runtime-DK3Fl9T5.js workers-rotationClimbJobs-CW_pOgmz.js workers-rotationFirst-C3I28ss7.js workers-rotationSearchScore-sqWoRTC0.js workers-runTeam-D_v58i6Q.js workers-search-I2a2_aOT.js workers-sensitivityJobs-CXr8AAhd.js workers-src-BgidTNyu.js workers-src-D6AR7m5u.js workers-workerError-DSUjTIf1.js workers-writerJobs-D6qWm8l7.js writer.worker-BE7UJfDI.js'.split(' '))
const TEXTS = '7392d29a99'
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
