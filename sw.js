/* Stellar Optimizer service worker — makes repeat visits load from the browser cache.
 * - files that never change (content-hashed names, or `?v=<content hash>`): cache-first, in a cache
 *   that outlives the deploys
 * - other same-origin GET files: stale-while-revalidate
 * - page navigations (index.html): network-first, fall back to the cache after 2s / offline
 */
// Named after the build (stamped at build time): each deploy is a new worker. It waits while pages
// are open, and takes over when one asks for it (the update notice's Reload, which then reloads
// that page) or once they are all closed. It never reloads a page.
const CACHE = 'go-cache-myaqrav8'
const PREFIX = 'go-cache-'
/** The files that never change, of any build: what a deploy left as it was is not fetched again */
const FILES = 'go-files'
/** This build's scripts and styles, and its texts' version (stamped at build time) */
const CODE = new Set('index-BaHdYuMU.js AddArtInfo-DNOeqlJ7.js AddRounded-BBo_DJL8.js Alert-BCQxbpqm.js ArtifactCard-CFmhkLpZ.js ArtifactSetTooltip-q2AweeNV.js ArtifactSetTooltipTitle-DtYe7IR6.js ArtifactTooltip-74jYaBLd.js ArtifactTrans-D2TK91Cw.js Artifacts-DwH4q-OW.js BulkActionsMenu-CCLXh-ws.js CardContent-SL1klUtK.js CardHeaderCustom-CYxM2Zae.js ChangelogDialogContent-jS3pQmW5.js CharIconSideElement-BGVLgQPH.js CharacterSelectionModal-BGREBga0.js Characters-DYoVYppO.js Check-C1hdHrfB.js CheckCircleRounded-DTpIJ8vm.js Checkbox-ByNCZdaS.js Checkroom-D0ai6KZH.js Chip-DtdGUy59.js CircularProgress-BezSLIsM.js Close-RayV8uX3.js CodeBlock-BphjPbGD.js ContentCopy-BJYAwKZ5.js ContentCopyRounded-BFixMQAQ.js DatabaseCard-CbPbCDIi.js DeleteForever-Boy3lvcm.js DeleteOutlineRounded-CDLZ22si.js DocumentDisplay-CODvSf-c.js Download-CTw3vTVQ.js DropdownButton-BurP7sBP.js ElementToggle-QEAosXfY.js EnkaImportDialog-uNuYTxWB.js ErrorFallback-skrjRZxn.js ExpandMoreRounded-CuOsHxlR.js FeedbackPanel-BBooWlbC.js FieldDisplay-B8RSmkH9.js Fold-2HWE3QHd.js FormControlLabel-C0WK9Tdt.js GearCard-Bze4QhBn.js GroupAddRounded-CMZ2iFmg.js HomeTileArt-Dn9PRsi0.js ImgIcon-CCKBE7PO.js InfoDisplay-Wg4SFQZD.js InfoOutlined-CmfFgqEb.js InfoTooltip-ZryvCeyN.js InputBase-VppV8lMU.js KeyboardArrowDownRounded-CANdl9FU.js LinearProgress-6ZpgTtiU.js MemberArt-B-2tpGiB.js ModalWrapper-CVFC0sv_.js NumberInputLazy-DLckDC2K.js OpenInNew-DISpVfnm.js PageHeader-BwZdFM4T.js Person-CeZDvGZS.js RecentTeams-DH1pK8H4.js ReplayRounded-BRr0fhxj.js SandsIcon-Bm6w8Tsc.js SearchField-ByWw8MoU.js SheetUtil-C20zFvig.js SolidToggleButtonGroup-D9zpsdGK.js SortByButton-BOxM0UD-.js StarDisplay-CPrVvLln.js SubstatMultiAutocomplete-DEyD30_I.js Switch-C31EN8FP.js SwitchBase-C0hV-zJ5.js SyncRounded-DfXOLNTp.js Tabs-B9IuLfgA.js TcBuildGear-CBGOAwFu.js TeamCard-Dt9jGaWX.js TeamDelModal-C9jxCZ79.js TeamLinkImport-D2XhG-0q.js TextField-psClNjfI.js ToggleButtonGroup-Cau5zE2Q.js Trans-DlOZJS9n.js Upload-CQI9pmrc.js Upload-Do6fOGHz.js WeaponDetails-BjxuLgxb.js WeaponEditor-Dq50yDkK.js WeaponRarityToggle-BTBvdXiK.js WeaponTile-DmCVABWV.js WeaponTrans-BwLLpr7c.js WearerButton-BlgX3uik.js _virtual_changelog-page-1-BDb_E_9j.js _virtual_changelog-page-10-BQg_mfNW.js _virtual_changelog-page-11-2neRGpQV.js _virtual_changelog-page-12-CGGBhHnc.js _virtual_changelog-page-13-C3EZ0cGC.js _virtual_changelog-page-14-okAEgn-4.js _virtual_changelog-page-15-Bc-jIAME.js _virtual_changelog-page-16-DRjtzUsc.js _virtual_changelog-page-17-CiqtvEKz.js _virtual_changelog-page-18-FU3oNOTT.js _virtual_changelog-page-19-Bfm_TXCI.js _virtual_changelog-page-2-zlyrYAjH.js _virtual_changelog-page-20-jd_mWE2m.js _virtual_changelog-page-21-CC_dj8FF.js _virtual_changelog-page-22-DQXtWyfM.js _virtual_changelog-page-23-Cxt9h6AW.js _virtual_changelog-page-24-D3zuCZRE.js _virtual_changelog-page-25-DCW6lr59.js _virtual_changelog-page-26-CcKy72Ko.js _virtual_changelog-page-27-BHE1UO6g.js _virtual_changelog-page-28-B_kpimw6.js _virtual_changelog-page-29-D1CwrmWg.js _virtual_changelog-page-3-ypLpGRVv.js _virtual_changelog-page-30-BOtR2vlE.js _virtual_changelog-page-31-TwghtnVT.js _virtual_changelog-page-4-CP2DWc1j.js _virtual_changelog-page-5-DPa5dgTG.js _virtual_changelog-page-6-CifY3XXq.js _virtual_changelog-page-7-DWOZ6X1n.js _virtual_changelog-page-8-BDf7vFJ_.js _virtual_changelog-page-9-Crrjxc3m.js allStats-BWhYYXcV.js app-core-Ceznfci7.js artifacts-Bw830jKg.js assets-BjL1ejHk.js assumedRotation-fBSHZmKN.js buildTcData-D_TE0IkP.js charData-7kgYucKm.js characterNameSearchFields-Y9E6lsXs.js characters-2l922hVj.js connection-BboSCGmI.js create-CxiGg0rM.js currentDps-BqdU1Gre.js enkaShowcase-DkbcT215.js feedbackSend-Pqfz94mi.js format-DOBy5QyZ.js itemTile-Bk0gByYY.js makeLink-BXn8xsYr.js memberNames-CN6smqwT.js members-BMUsrZWN.js pageAgent-SIIwscBJ.js possible-rdJsDvIg.js read-Dqrm3ILW.js removeCharacter-D_l5P3i9.js rolldown-runtime-C0FnF6B9.js rotationReplay-ggiYoPuK.js src-BG-ai7D2.js src-BKybcyn_.js src-BMKUKH_A.js src-BRUUZNmF.js src-BVozS6L_.js src-BiOwin8w.js src-BoEM_Kkj.js src-CmtYyA5t.js src-D6ebRGQV.js src-DOFAw37H.js src-DSs6Aupq.js src-DxPVDWkE.js src-smgsWLYD.js src-yEC28Vsv.js statName-ROV1NM13.js statPercent-UP07AVyq.js steadyWorker-m1HV-i7Q.js store-B07372fW.js teamLinkApply-DVt1hx49.js useBoolState-CijIfnqo.js useDataEntryBase-s9mG_VlV.js useDataManagerBase-CStpDv_S.js useMoveMembers-Bmrp1aVv.js useTeam-B_c8cePm.js utils-Crc_knc-.js vendor-DZRvee1-.js writtenRotation-CEWhbi5t.js yieldTask-BsmWL0zg.js BackgroundWorker-DktaDXs2.js agent.worker-3uW_PwHM.js app-core-DS9xVylJ.css index-DvaXmMGR.css kqmBuild.worker-BmcuvU0U.js kqmReplay.worker-DXvqm1Up.js kqmRun.worker-Bx70uH-o.js optimizeTcWorker-C8fzvqTI.js rotationClimb.worker-DRbO9DeZ.js rotationSearch.worker-L12EKYLr.js sensitivity.worker-BT9-gRxr.js teamOpt.worker-dPUhd56O.js tesseract-core-lstm.wasm-CceGgixN.js tesseract-core-simd-lstm.wasm-BBKIQPud.js worker-B8X53N7b.js worker.min-BBm1duom.js workers-evaluate-cqsDA5CS.js workers-kqm-CI9ecsvo.js workers-kqmBuildSent-B4K819W2.js workers-kqmTriedRun-Crupe2L6.js workers-optimizeTc-D_ncnvdb.js workers-preprocess-BTSADrK7.js workers-rolldown-runtime-DK3Fl9T5.js workers-rotationClimbJobs-DgwtWWRv.js workers-rotationFirst-DITSj0do.js workers-rotationSearchScore-YTJNLPAm.js workers-runTeam-CSDsP-YA.js workers-search-6Gj9XZKh.js workers-sensitivityJobs-D0Pkzth6.js workers-src-DkD14dGo.js workers-src-DmJF21h8.js workers-workerError-DSUjTIf1.js workers-writerJobs-YEkVMHYt.js writer.worker-DqApy6Ah.js'.split(' '))
const TEXTS = '7e660f2f36'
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
