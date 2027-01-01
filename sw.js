/* Stellar Optimizer service worker — makes repeat visits load from the browser cache.
 * - files that never change (content-hashed names, or `?v=<content hash>`): cache-first, in a cache
 *   that outlives the deploys
 * - other same-origin GET files: stale-while-revalidate
 * - page navigations (index.html): network-first, fall back to the cache after 2s / offline
 */
// Named after the build (stamped at build time): each deploy is a new worker. It waits while pages
// are open, and takes over when one asks for it (the update notice's Reload, which then reloads
// that page) or once they are all closed. It never reloads a page.
const CACHE = 'go-cache-myctpmx2'
const PREFIX = 'go-cache-'
/** The files that never change, of any build: what a deploy left as it was is not fetched again */
const FILES = 'go-files'
/** This build's scripts and styles, and its texts' version (stamped at build time) */
const CODE = new Set('calculator-DVvbBI2T.js index-Dj-MBclQ.js AddArtInfo-wP4IS71e.js AddRounded-BBo_DJL8.js Alert-D-roDucr.js ArtifactCard-ZxX1YOl8.js ArtifactSetTooltip-DHFA4bYC.js ArtifactSetTooltipTitle-D1oq_WZT.js ArtifactTooltip-BiD7Vh7G.js ArtifactTrans-CfyjHZKL.js Artifacts-HEhr9AKu.js BulkActionsMenu-D_i_WJsb.js CardContent-rcPZeaTA.js CardHeaderCustom-CYxM2Zae.js ChangelogDialogContent-CXAnn8Jy.js CharIconSideElement-lY0cV2la.js CharacterSelectionModal-Csw9_0M-.js Characters-DhKfXYSc.js Check-D42Be5f4.js CheckCircleRounded-DTpIJ8vm.js Checkbox-Cf5dqy50.js Checkroom-CsjVYhF7.js Chip-C0_4zN__.js CircularProgress-DdEahyRu.js Close-veHuM17u.js CodeBlock-XPBmrIzu.js ContentCopy-BJYAwKZ5.js ContentCopyRounded-BFixMQAQ.js DatabaseCard-_0WJlZKS.js DeleteForever-Boy3lvcm.js DeleteOutlineRounded-CDLZ22si.js DocumentDisplay-Bo0RB5Od.js Download-CTw3vTVQ.js DropdownButton-CihRLbBD.js ElementToggle-Bbss0VaL.js EnkaImportDialog-CEfUKWMc.js ErrorFallback-Tq3OEoq-.js ExpandMoreRounded-CuOsHxlR.js FeedbackPanel-BwOaZ3If.js FieldDisplay-lujWjfG6.js Fold-YUrJSBvK.js FormControlLabel-Dep41ekD.js GearCard-DlbGJ3ol.js GroupAddRounded-bJ0GLKik.js HomeTileArt-BfXywjZ7.js ImgIcon-Chy4HI9C.js InfoDisplay-D8vO6PnV.js InfoOutlined-CmfFgqEb.js InfoTooltip-BueLgZcU.js InputBase-xw191jFK.js KeyboardArrowDownRounded-CANdl9FU.js LinearProgress-CqVOJh2C.js MemberArt-DHEFVrCm.js ModalWrapper-DAXbIG7v.js NumberInputLazy-C733gd4t.js OpenInNew-DISpVfnm.js PageHeader-BwZdFM4T.js Person-CeZDvGZS.js RecentTeams--l8wrH4C.js ReplayRounded-BRr0fhxj.js SandsIcon-C2gRQO6s.js SearchField-Ba6KDe07.js SheetUtil-CYQIeTq1.js SolidToggleButtonGroup-D9zpsdGK.js SortByButton-CLBKFAv_.js StarDisplay-ZNW806zO.js SubstatMultiAutocomplete-B37bsmTF.js Switch-BJMTWk3x.js SwitchBase-B2NDY4rP.js SyncRounded-DfXOLNTp.js Tabs-CqEtR_zm.js TcBuildGear-ChFguYTR.js TeamCard-DJLKHGo6.js TeamDelModal-CEkXSTbU.js TeamLinkImport-8fDVq7QT.js TextField-Cxt3TNs2.js ToggleButtonGroup-ODc4WyPd.js Trans-D5EyhvLt.js Upload-CQI9pmrc.js Upload-Do6fOGHz.js WeaponDetails-C8bVNVEU.js WeaponEditor-MFCDowVb.js WeaponRarityToggle-DDmz2bXX.js WeaponTile-BvUXnlnu.js WeaponTrans-aaoTHTVA.js WearerButton-ivm5ZxnN.js _virtual_changelog-page-1-Daq4VUnl.js _virtual_changelog-page-10-De4Ay3VN.js _virtual_changelog-page-11-MDqSfe-V.js _virtual_changelog-page-12-P46Alr-8.js _virtual_changelog-page-13-BeRi3dyU.js _virtual_changelog-page-14-3pxayidV.js _virtual_changelog-page-15-BNE9GAT-.js _virtual_changelog-page-16-C4qLbxmA.js _virtual_changelog-page-17-1vWYpcoT.js _virtual_changelog-page-18-DEnly2Ra.js _virtual_changelog-page-19-DsHYacSV.js _virtual_changelog-page-2-CvdR9Lli.js _virtual_changelog-page-20-DXlmFChk.js _virtual_changelog-page-21-DVzT5-Pi.js _virtual_changelog-page-22-CKHuUppk.js _virtual_changelog-page-23-B9ys-hcw.js _virtual_changelog-page-24-Bm02TVS8.js _virtual_changelog-page-25-qdUSKyaR.js _virtual_changelog-page-26-PQT1_rZx.js _virtual_changelog-page-27-CmJ4I-BI.js _virtual_changelog-page-28-DMVV1Tjp.js _virtual_changelog-page-29-Cd9hh5ET.js _virtual_changelog-page-3-D_GFCYWJ.js _virtual_changelog-page-30-BH4EgKgb.js _virtual_changelog-page-31-BeI3mL97.js _virtual_changelog-page-32-BVZDQ22Q.js _virtual_changelog-page-33-Cwbvok8k.js _virtual_changelog-page-34-BaPiOcqC.js _virtual_changelog-page-4-rAlg413F.js _virtual_changelog-page-5-dbHulFUW.js _virtual_changelog-page-6-G8vKBh9c.js _virtual_changelog-page-7-BukC3Bjc.js _virtual_changelog-page-8-CF6jVAdZ.js _virtual_changelog-page-9-Bx1F3O-o.js allStats-F19UJ2It.js app-core-BnM7hyoJ.js artifacts-DxZaaEJO.js assets-BjL1ejHk.js assumedRotation-Cw_MfMWm.js buildTcData-AuoGVQCT.js calculatorSettings-DvWMllA1.js charData-CnlQ1UQg.js characterNameSearchFields-DpF3eKQe.js characters-BxVllr7g.js connection-C0AN1M3g.js create-D6q-RbP3.js currentDps-ClaXUzzR.js enkaShowcase-9Z6PWyOv.js feedbackSend-U9TqvBVD.js format-CEHz-2hJ.js itemTile-CqCuVMbI.js makeLink-BHtaEI2a.js memberNames-DemcuuU7.js members-BVYGnWMo.js pageAgent-D_ViGim4.js possible-BSNgHKNq.js read-CihCAVbm.js removeCharacter-D_l5P3i9.js rightToLeftStyles-DvmrYlNs.js rolldown-runtime-C0FnF6B9.js rotationReplay-Crvw736K.js src-BPg8LC4F.js src-BYFni_IG.js src-CK9GiX95.js src-CQTd50BO.js src-CkXsn23u.js src-CuniksBn.js src-D4jAM0UU.js src-DBh0L0FD.js src-DG8D5I0m.js src-DIQUqerm.js src-DbwKRt8t.js src-SWsvNGp7.js src-ct2EvC-n.js src-yEC28Vsv.js statName-e3xvhp3X.js statPercent-UP07AVyq.js steadyWorker-CxA0STL8.js store-CImCzIYu.js teamLinkApply-DEnZVG8r.js useBoolState-Cu8b1Mza.js useDataEntryBase-DYo8i1an.js useDataManagerBase-5dOPYLY4.js useMoveMembers-CeCPf2MH.js useTeam-Bh8tTsXZ.js utils-Dej2AFiP.js vendor-CqiZxPWj.js writtenRotation-mHBWQXWq.js BackgroundWorker-DWcP0-5p.js agent.worker-DO0RH8hz.js app-core-DS9xVylJ.css index-BUFjllNw.css kqmBuild.worker-CCvPa9UV.js kqmReplay.worker-DwsGXenc.js kqmRun.worker-BcXGFDVZ.js optimizeTcWorker-CvepiI9E.js rotationClimb.worker-DlSbg-it.js rotationSearch.worker-C7SrblcU.js sensitivity.worker-C_gJrjT_.js teamOpt.worker-DW7Mr7Fl.js tesseract-core-lstm.wasm-CceGgixN.js tesseract-core-simd-lstm.wasm-BBKIQPud.js worker-BU05YZYv.js worker.min-BBm1duom.js workers-evaluate-Bi77Cuou.js workers-kqm-DpNbbFUL.js workers-kqmBuildSent-B-fn4jyh.js workers-kqmTriedRun-DOwRzmiS.js workers-optimizeTc-B1Z3HSiB.js workers-preprocess-DL-JbyeX.js workers-rolldown-runtime-DK3Fl9T5.js workers-rotationClimbJobs-B1bmv4UD.js workers-rotationFirst-aOL-AsN-.js workers-rotationSearchScore-CBcjI7wB.js workers-runTeam-tj0TALkQ.js workers-search-I2a2_aOT.js workers-sensitivityJobs-Uv_Ix77J.js workers-src-D6AR7m5u.js workers-src-DcYyylJa.js workers-workerError-DSUjTIf1.js workers-writerJobs-D69OCpJD.js writer.worker-B8GHYG-n.js'.split(' '))
const TEXTS = '07e5ef327a'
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
