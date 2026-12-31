/* Stellar Optimizer service worker — makes repeat visits load from the browser cache.
 * - files that never change (content-hashed names, or `?v=<content hash>`): cache-first, in a cache
 *   that outlives the deploys
 * - other same-origin GET files: stale-while-revalidate
 * - page navigations (index.html): network-first, fall back to the cache after 2s / offline
 */
// Named after the build (stamped at build time): each deploy is a new worker. It waits while pages
// are open, and takes over when one asks for it (the update notice's Reload, which then reloads
// that page) or once they are all closed. It never reloads a page.
const CACHE = 'go-cache-myb3pw8l'
const PREFIX = 'go-cache-'
/** The files that never change, of any build: what a deploy left as it was is not fetched again */
const FILES = 'go-files'
/** This build's scripts and styles, and its texts' version (stamped at build time) */
const CODE = new Set('calculator-C_QURtvu.js index-xQDLp6xw.js AddArtInfo-DNOeqlJ7.js AddRounded-BBo_DJL8.js Alert-BCQxbpqm.js ArtifactCard-C7dJlmKV.js ArtifactSetTooltip-q2AweeNV.js ArtifactSetTooltipTitle-DtYe7IR6.js ArtifactTooltip-BmfuiAzw.js ArtifactTrans-B8weM3Da.js Artifacts-ChqnlRBl.js BulkActionsMenu-CCLXh-ws.js CardContent-SL1klUtK.js CardHeaderCustom-CYxM2Zae.js ChangelogDialogContent-CPPGMaEs.js CharIconSideElement-BGVLgQPH.js CharacterSelectionModal-DBXlhfhQ.js Characters-DbKNte4i.js Check-C1hdHrfB.js CheckCircleRounded-DTpIJ8vm.js Checkbox-ByNCZdaS.js Checkroom-D0ai6KZH.js Chip-DtdGUy59.js CircularProgress-BezSLIsM.js Close-RayV8uX3.js CodeBlock-BphjPbGD.js ContentCopy-BJYAwKZ5.js ContentCopyRounded-BFixMQAQ.js DatabaseCard-DQf4Qp_j.js DeleteForever-Boy3lvcm.js DeleteOutlineRounded-CDLZ22si.js DocumentDisplay-t25V5ErA.js Download-CTw3vTVQ.js DropdownButton-BurP7sBP.js ElementToggle-BijjMUfx.js EnkaImportDialog-uNuYTxWB.js ErrorFallback-g4TQNVGF.js ExpandMoreRounded-CuOsHxlR.js FeedbackPanel-BBooWlbC.js FieldDisplay-CiD9Vazh.js Fold-2HWE3QHd.js FormControlLabel-C0WK9Tdt.js GearCard-D8yOWg65.js GroupAddRounded-Cc5OGi-G.js HomeTileArt-Dn9PRsi0.js ImgIcon-CCKBE7PO.js InfoDisplay-DLKu0zth.js InfoOutlined-CmfFgqEb.js InfoTooltip-ZryvCeyN.js InputBase-VppV8lMU.js KeyboardArrowDownRounded-CANdl9FU.js LinearProgress-6ZpgTtiU.js MemberArt-B-2tpGiB.js ModalWrapper-CVFC0sv_.js NumberInputLazy-DLckDC2K.js OpenInNew-DISpVfnm.js PageHeader-BwZdFM4T.js Person-CeZDvGZS.js RecentTeams-DH1pK8H4.js ReplayRounded-BRr0fhxj.js SandsIcon-Bm6w8Tsc.js SearchField-ByWw8MoU.js SheetUtil-C20zFvig.js SolidToggleButtonGroup-D9zpsdGK.js SortByButton-BxbM-d2v.js StarDisplay-CPrVvLln.js SubstatMultiAutocomplete-DEyD30_I.js Switch-C31EN8FP.js SwitchBase-C0hV-zJ5.js SyncRounded-DfXOLNTp.js Tabs-B9IuLfgA.js TcBuildGear-CZeJFGqP.js TeamCard-Dt9jGaWX.js TeamDelModal-C9jxCZ79.js TeamLinkImport-D2XhG-0q.js TextField-psClNjfI.js ToggleButtonGroup-Cau5zE2Q.js Trans-DlOZJS9n.js Upload-CQI9pmrc.js Upload-Do6fOGHz.js WeaponDetails-BjxuLgxb.js WeaponEditor-DXnX96Yk.js WeaponRarityToggle-BJofMVEx.js WeaponTile-DhViqaWe.js WeaponTrans-BwLLpr7c.js WearerButton-BlgX3uik.js _virtual_changelog-page-1-9RZ6slgs.js _virtual_changelog-page-10-BOPNuphK.js _virtual_changelog-page-11-BSljl1O6.js _virtual_changelog-page-12-DUt-q4Ux.js _virtual_changelog-page-13-B7N6Z0KD.js _virtual_changelog-page-14-Br9DptUn.js _virtual_changelog-page-15-6ZIqgrpQ.js _virtual_changelog-page-16-JLsNvvnF.js _virtual_changelog-page-17-C74tz9ZU.js _virtual_changelog-page-18--Sqx8e62.js _virtual_changelog-page-19-D9OHuPQB.js _virtual_changelog-page-2-CyAD2fNo.js _virtual_changelog-page-20-Bjx-k17N.js _virtual_changelog-page-21-BHmrEMCz.js _virtual_changelog-page-22-BeEVtOWj.js _virtual_changelog-page-23-D8JbpWVB.js _virtual_changelog-page-24-qQmM2K93.js _virtual_changelog-page-25-BkOU5Ew9.js _virtual_changelog-page-26-DbXcX3Bx.js _virtual_changelog-page-27-BYM1ecBz.js _virtual_changelog-page-28-CC6ThS7R.js _virtual_changelog-page-29-ByZUDHai.js _virtual_changelog-page-3-DaVF8ABY.js _virtual_changelog-page-30--MjKnIbY.js _virtual_changelog-page-31-6LlS15dw.js _virtual_changelog-page-32-BwUaUxBj.js _virtual_changelog-page-4-DJIYgY2Y.js _virtual_changelog-page-5-CaaP0Co9.js _virtual_changelog-page-6-C-cq3xNy.js _virtual_changelog-page-7-2eCEjkYp.js _virtual_changelog-page-8-BU5rhgFP.js _virtual_changelog-page-9-DkV3fRYN.js allStats-BWhYYXcV.js app-core-Dv79ZXy4.js artifacts-Cyo_Y4fR.js assets-BjL1ejHk.js assumedRotation-CBWqZciN.js buildTcData-DIS6u9zm.js charData-Cecnyr4b.js characterNameSearchFields-Y9E6lsXs.js characters-DWnllNjP.js connection-EHCmZKkJ.js create-CxiGg0rM.js currentDps-XOQSpUtf.js enkaShowcase-DkbcT215.js feedbackSend-Pqfz94mi.js format-DOBy5QyZ.js itemTile-Bk0gByYY.js makeLink-BXn8xsYr.js memberNames-CN6smqwT.js members-zLNKWr-9.js pageAgent-CAfpNXu5.js possible-DuFvJ8-a.js read-CYigjEf6.js removeCharacter-D_l5P3i9.js rolldown-runtime-C0FnF6B9.js rotationReplay-DsTjXSW8.js src-B2FFUETE.js src-BG-ai7D2.js src-BJcOZEWT.js src-BRUUZNmF.js src-BVozS6L_.js src-CtPcumHQ.js src-CzU6c2ol.js src-D6ebRGQV.js src-DGzNPx2g.js src-DOFAw37H.js src-DhoVmpbh.js src-VrFw0IuQ.js src-vdj2ejhv.js src-yEC28Vsv.js statName-ROV1NM13.js statPercent-UP07AVyq.js steadyWorker-DQxowGWX.js store-twKsa99E.js teamLinkApply-DVt1hx49.js useBoolState-CijIfnqo.js useDataEntryBase-s9mG_VlV.js useDataManagerBase-CStpDv_S.js useMoveMembers-Bmrp1aVv.js useTeam-B_c8cePm.js utils-B_V1500E.js vendor-DZRvee1-.js writtenRotation-B4oEk3DL.js yieldTask-BRLxiE8E.js BackgroundWorker-CTWiE1Rk.js agent.worker-Bzf58xw1.js app-core-DS9xVylJ.css index-DvaXmMGR.css kqmBuild.worker-C-JKGrJB.js kqmReplay.worker-DrhWM64X.js kqmRun.worker-EsGen1Tr.js optimizeTcWorker-CoV1i7Um.js rotationClimb.worker-d0RIruxT.js rotationSearch.worker-BaLyc0Au.js sensitivity.worker-ChZxKIPn.js teamOpt.worker-DNu6ZSx7.js tesseract-core-lstm.wasm-CceGgixN.js tesseract-core-simd-lstm.wasm-BBKIQPud.js worker-BgJY80Wg.js worker.min-BBm1duom.js workers-evaluate-evuoSv7t.js workers-kqm-BVal2Yyl.js workers-kqmBuildSent-BD3q-6e6.js workers-kqmTriedRun-BS4e7QJ-.js workers-optimizeTc-bqoiOohu.js workers-preprocess-BBoRjE-j.js workers-rolldown-runtime-DK3Fl9T5.js workers-rotationClimbJobs-CcepHGUk.js workers-rotationFirst-CXo-MOuh.js workers-rotationSearchScore-B9P5KBpA.js workers-runTeam-BRUcN4hc.js workers-search-B4pIgdze.js workers-sensitivityJobs-CLDEAsO0.js workers-src-C8OU3Hl0.js workers-src-DU9-Q_E_.js workers-workerError-DSUjTIf1.js workers-writerJobs-smqlXp6L.js writer.worker-DDF331s-.js'.split(' '))
const TEXTS = 'b3ffd9eaa5'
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
