/* Stellar Optimizer service worker — makes repeat visits load from the browser cache.
 * - files that never change (content-hashed names, or `?v=<content hash>`): cache-first, in a cache
 *   that outlives the deploys
 * - other same-origin GET files: stale-while-revalidate
 * - page navigations (index.html): network-first, fall back to the cache after 2s / offline
 */
// Named after the build (stamped at build time): each deploy is a new worker. It waits while pages
// are open, and takes over when one asks for it (the update notice's Reload, which then reloads
// that page) or once they are all closed. It never reloads a page.
const CACHE = 'go-cache-mycvrwkj'
const PREFIX = 'go-cache-'
/** The files that never change, of any build: what a deploy left as it was is not fetched again */
const FILES = 'go-files'
/** This build's scripts and styles, and its texts' version (stamped at build time) */
const CODE = new Set('calculator-JRpqWzOd.js index-4BVS7dR3.js AddArtInfo-7BpMlgOf.js AddRounded-BBo_DJL8.js Alert-D-roDucr.js ArtifactCard-ZxX1YOl8.js ArtifactSetTooltip-DG0DScL1.js ArtifactSetTooltipTitle-D1oq_WZT.js ArtifactTooltip-CXxUUwYX.js ArtifactTrans-CfyjHZKL.js Artifacts-HEhr9AKu.js BulkActionsMenu-D_i_WJsb.js CardContent-rcPZeaTA.js CardHeaderCustom-CYxM2Zae.js ChangelogDialogContent-CmNVtI2Y.js CharIconSideElement-lY0cV2la.js CharacterSelectionModal-Csw9_0M-.js Characters-DhKfXYSc.js Check-D42Be5f4.js CheckCircleRounded-DTpIJ8vm.js Checkbox-Cf5dqy50.js Checkroom-CsjVYhF7.js Chip-C0_4zN__.js CircularProgress-DdEahyRu.js Close-veHuM17u.js CodeBlock-XPBmrIzu.js ContentCopy-BJYAwKZ5.js ContentCopyRounded-BFixMQAQ.js DatabaseCard-_0WJlZKS.js DeleteForever-Boy3lvcm.js DeleteOutlineRounded-CDLZ22si.js DocumentDisplay-Bo0RB5Od.js Download-CTw3vTVQ.js DropdownButton-CihRLbBD.js ElementToggle-Bbss0VaL.js EnkaImportDialog-CEfUKWMc.js ErrorFallback-D68zrgy-.js ExpandMoreRounded-CuOsHxlR.js FeedbackPanel-BwOaZ3If.js FieldDisplay-lujWjfG6.js Fold-YUrJSBvK.js FormControlLabel-Dep41ekD.js GearCard-DlbGJ3ol.js GroupAddRounded-bJ0GLKik.js HomeTileArt-BfXywjZ7.js ImgIcon-Chy4HI9C.js InfoDisplay-D8vO6PnV.js InfoOutlined-CmfFgqEb.js InfoTooltip-BueLgZcU.js InputBase-xw191jFK.js KeyboardArrowDownRounded-CANdl9FU.js LinearProgress-CqVOJh2C.js MemberArt-vWt2SqL3.js ModalWrapper-DAXbIG7v.js NumberInputLazy-C733gd4t.js OpenInNew-DISpVfnm.js PageHeader-BwZdFM4T.js Person-CeZDvGZS.js RecentTeams--l8wrH4C.js ReplayRounded-BRr0fhxj.js SandsIcon-C2gRQO6s.js SearchField-Ba6KDe07.js SheetUtil-CYQIeTq1.js SolidToggleButtonGroup-D9zpsdGK.js SortByButton-CLBKFAv_.js StarDisplay-ZNW806zO.js SubstatMultiAutocomplete-B37bsmTF.js Switch-BJMTWk3x.js SwitchBase-B2NDY4rP.js SyncRounded-DfXOLNTp.js Tabs-CqEtR_zm.js TcBuildGear-ChFguYTR.js TeamCard-DJLKHGo6.js TeamDelModal-CEkXSTbU.js TeamLinkImport-C1dCI3wX.js TextField-Cxt3TNs2.js ToggleButtonGroup-ODc4WyPd.js Trans-D5EyhvLt.js Upload-CQI9pmrc.js Upload-Do6fOGHz.js WeaponDetails-C8bVNVEU.js WeaponEditor-MFCDowVb.js WeaponRarityToggle-DDmz2bXX.js WeaponTile-BvUXnlnu.js WeaponTrans-aaoTHTVA.js WearerButton-ivm5ZxnN.js _virtual_changelog-page-1-BUn3PMxj.js _virtual_changelog-page-10-DgtWRxW3.js _virtual_changelog-page-11-D09OuqrQ.js _virtual_changelog-page-12-BAJM5rml.js _virtual_changelog-page-13-BgIw5bZy.js _virtual_changelog-page-14-Bl-wPykJ.js _virtual_changelog-page-15-DWD6Wj_D.js _virtual_changelog-page-16-BIhwDGHO.js _virtual_changelog-page-17-BSoUNrKy.js _virtual_changelog-page-18-DhzUXXMb.js _virtual_changelog-page-19-BhI3zrBh.js _virtual_changelog-page-2-DzNXuhyC.js _virtual_changelog-page-20-BruvVWFd.js _virtual_changelog-page-21-3ou5aR5w.js _virtual_changelog-page-22-Bp9eMQu-.js _virtual_changelog-page-23-WpxVNueC.js _virtual_changelog-page-24-CQtdXlDn.js _virtual_changelog-page-25-B5U8IUiO.js _virtual_changelog-page-26-B5LNVJBg.js _virtual_changelog-page-27-C8xp2uyV.js _virtual_changelog-page-28-Bijjop6-.js _virtual_changelog-page-29-CG4RDdAy.js _virtual_changelog-page-3-BDG3EKN7.js _virtual_changelog-page-30-izx7dXgP.js _virtual_changelog-page-31-C1f1zjUv.js _virtual_changelog-page-32-Dh9eDTvb.js _virtual_changelog-page-33-vKLxU8wp.js _virtual_changelog-page-34-Cafqcpiq.js _virtual_changelog-page-4-CfaOyB5X.js _virtual_changelog-page-5-BEOS4xIy.js _virtual_changelog-page-6-DVHjorqw.js _virtual_changelog-page-7-BfXXVmKy.js _virtual_changelog-page-8-D2iQpx5m.js _virtual_changelog-page-9-BYxxWR0z.js allStats-F19UJ2It.js app-core-788IfgfJ.js artifacts-DxZaaEJO.js assets-BjL1ejHk.js assumedRotation-CiR35vvL.js buildTcData-AuoGVQCT.js calculatorSettings-DvWMllA1.js charData-CnlQ1UQg.js characterNameSearchFields-DpF3eKQe.js characters-BxVllr7g.js connection-C0AN1M3g.js create-D6q-RbP3.js currentDps-zL-msn4e.js enkaShowcase-9Z6PWyOv.js feedbackSend-BC7hU_9n.js format-CEHz-2hJ.js itemTile-CqCuVMbI.js makeLink-COeT9HSQ.js memberNames-DemcuuU7.js members-BVYGnWMo.js pageAgent-DZuSaJ45.js possible-BSNgHKNq.js read-DzqQkIJb.js removeCharacter-D_l5P3i9.js rightToLeftStyles-DvmrYlNs.js rolldown-runtime-C0FnF6B9.js rotationReplay-DOiph64c.js src-BPg8LC4F.js src-BPsb0qyA.js src-BYFni_IG.js src-Bm35lke8.js src-CB_oXn48.js src-CK9GiX95.js src-CkXsn23u.js src-CuniksBn.js src-Czk4ROfd.js src-DBh0L0FD.js src-DG8D5I0m.js src-DbwKRt8t.js src-ct2EvC-n.js src-yEC28Vsv.js statName-e3xvhp3X.js statPercent-UP07AVyq.js steadyWorker-CxA0STL8.js store-CImCzIYu.js teamLinkApply-DEnZVG8r.js useBoolState-Cu8b1Mza.js useDataEntryBase-DYo8i1an.js useDataManagerBase-5dOPYLY4.js useMoveMembers-CeCPf2MH.js useTeam-Bh8tTsXZ.js utils-Dej2AFiP.js vendor-CqiZxPWj.js writtenRotation-BT6aDXQu.js BackgroundWorker-DWcP0-5p.js agent.worker-kdQWd5FE.js app-core-DS9xVylJ.css index-BUFjllNw.css kqmBuild.worker-CCvPa9UV.js kqmReplay.worker-DwsGXenc.js kqmRun.worker-BcXGFDVZ.js optimizeTcWorker-CvepiI9E.js rotationClimb.worker-DlSbg-it.js rotationSearch.worker-C7SrblcU.js sensitivity.worker-C_gJrjT_.js teamOpt.worker-DW7Mr7Fl.js tesseract-core-lstm.wasm-CceGgixN.js tesseract-core-simd-lstm.wasm-BBKIQPud.js worker-BU05YZYv.js worker.min-BBm1duom.js workers-evaluate-Bi77Cuou.js workers-kqm-DpNbbFUL.js workers-kqmBuildSent-B-fn4jyh.js workers-kqmTriedRun-DOwRzmiS.js workers-optimizeTc-B1Z3HSiB.js workers-preprocess-DL-JbyeX.js workers-rolldown-runtime-DK3Fl9T5.js workers-rotationClimbJobs-B1bmv4UD.js workers-rotationFirst-aOL-AsN-.js workers-rotationSearchScore-CBcjI7wB.js workers-runTeam-tj0TALkQ.js workers-search-I2a2_aOT.js workers-sensitivityJobs-Uv_Ix77J.js workers-src-D6AR7m5u.js workers-src-DcYyylJa.js workers-workerError-DSUjTIf1.js workers-writerJobs-D69OCpJD.js writer.worker-B8GHYG-n.js'.split(' '))
const TEXTS = 'ca9dff58a1'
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
