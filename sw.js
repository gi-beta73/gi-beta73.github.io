/* Stellar Optimizer service worker — makes repeat visits load from the browser cache.
 * - files that never change (content-hashed names, or `?v=<content hash>`): cache-first, in a cache
 *   that outlives the deploys
 * - other same-origin GET files: stale-while-revalidate
 * - page navigations (index.html): network-first, fall back to the cache after 2s / offline
 */
// Named after the build (stamped at build time): each deploy is a new worker. It waits while pages
// are open, and takes over when one asks for it (the update notice's Reload, which then reloads
// that page) or once they are all closed. It never reloads a page.
const CACHE = 'go-cache-mybz8cbe'
const PREFIX = 'go-cache-'
/** The files that never change, of any build: what a deploy left as it was is not fetched again */
const FILES = 'go-files'
/** This build's scripts and styles, and its texts' version (stamped at build time) */
const CODE = new Set('calculator-fCsJOg5w.js index-CYBOAjEZ.js AddArtInfo-Dhih92IW.js AddRounded-BBo_DJL8.js Alert-BCQxbpqm.js ArtifactCard-Cz86N8n9.js ArtifactSetTooltip-xTdfiO39.js ArtifactSetTooltipTitle-DtYe7IR6.js ArtifactTooltip-BQseyjTG.js ArtifactTrans-B2gMNzOP.js Artifacts-CNaWhiKA.js BulkActionsMenu-D6MucV4I.js CardContent-SL1klUtK.js CardHeaderCustom-CYxM2Zae.js ChangelogDialogContent-Dy2eCm9c.js CharIconSideElement-BGVLgQPH.js CharacterSelectionModal-PtGGLigF.js Characters-BQk9Gd82.js Check-C1hdHrfB.js CheckCircleRounded-DTpIJ8vm.js Checkbox-ByNCZdaS.js Checkroom-D0ai6KZH.js Chip-DtdGUy59.js CircularProgress-BezSLIsM.js Close-RayV8uX3.js CodeBlock-BphjPbGD.js ContentCopy-BJYAwKZ5.js ContentCopyRounded-BFixMQAQ.js DatabaseCard-DMXvkmXb.js DeleteForever-Boy3lvcm.js DeleteOutlineRounded-CDLZ22si.js DocumentDisplay-BOlFCm66.js Download-CTw3vTVQ.js DropdownButton-BurP7sBP.js ElementToggle-LwXMHeIQ.js EnkaImportDialog-CMYaVX-S.js ErrorFallback-ANQcziWS.js ExpandMoreRounded-CuOsHxlR.js FeedbackPanel-BBooWlbC.js FieldDisplay-CkmcFnuS.js Fold-2HWE3QHd.js FormControlLabel-C0WK9Tdt.js GearCard-DfXFCZUc.js GroupAddRounded-Ci4QEEHg.js HomeTileArt-Dn9PRsi0.js ImgIcon-CCKBE7PO.js InfoDisplay-UGDoJjyr.js InfoOutlined-CmfFgqEb.js InfoTooltip-kX4eILtI.js InputBase-VppV8lMU.js KeyboardArrowDownRounded-CANdl9FU.js LinearProgress-6ZpgTtiU.js MemberArt-CuOgjmeU.js ModalWrapper-CVFC0sv_.js NumberInputLazy-DLckDC2K.js OpenInNew-DISpVfnm.js PageHeader-BwZdFM4T.js Person-CeZDvGZS.js RecentTeams-DH1pK8H4.js ReplayRounded-BRr0fhxj.js SandsIcon-Bm6w8Tsc.js SearchField-ByWw8MoU.js SheetUtil-C20zFvig.js SolidToggleButtonGroup-D9zpsdGK.js SortByButton-DBtl1bB7.js StarDisplay-C0pztWqq.js SubstatMultiAutocomplete-DEyD30_I.js Switch-C31EN8FP.js SwitchBase-C0hV-zJ5.js SyncRounded-DfXOLNTp.js Tabs-B9IuLfgA.js TcBuildGear-pF_FlcYc.js TeamCard-CVD5Gzd4.js TeamDelModal-C0jjyCgQ.js TeamLinkImport-BlvT3l-2.js TextField-psClNjfI.js ToggleButtonGroup-Cau5zE2Q.js Trans-4ZoChcCT.js Upload-CQI9pmrc.js Upload-Do6fOGHz.js WeaponDetails-C9klBpSu.js WeaponEditor-CMwJvq_u.js WeaponRarityToggle-Ch35JwBn.js WeaponTile-CtvyjWtn.js WeaponTrans-BwLLpr7c.js WearerButton-J2nxv8PV.js _virtual_changelog-page-1-Dlx2JEpT.js _virtual_changelog-page-10-DkV3fRYN.js _virtual_changelog-page-11-BOPNuphK.js _virtual_changelog-page-12-BSljl1O6.js _virtual_changelog-page-13-DUt-q4Ux.js _virtual_changelog-page-14-B7N6Z0KD.js _virtual_changelog-page-15-Br9DptUn.js _virtual_changelog-page-16-6ZIqgrpQ.js _virtual_changelog-page-17-JLsNvvnF.js _virtual_changelog-page-18-C74tz9ZU.js _virtual_changelog-page-19--Sqx8e62.js _virtual_changelog-page-2-9RZ6slgs.js _virtual_changelog-page-20-D9OHuPQB.js _virtual_changelog-page-21-Bjx-k17N.js _virtual_changelog-page-22-BHmrEMCz.js _virtual_changelog-page-23-BeEVtOWj.js _virtual_changelog-page-24-D8JbpWVB.js _virtual_changelog-page-25-qQmM2K93.js _virtual_changelog-page-26-BkOU5Ew9.js _virtual_changelog-page-27-DbXcX3Bx.js _virtual_changelog-page-28-BYM1ecBz.js _virtual_changelog-page-29-CC6ThS7R.js _virtual_changelog-page-3-CyAD2fNo.js _virtual_changelog-page-30-ByZUDHai.js _virtual_changelog-page-31--MjKnIbY.js _virtual_changelog-page-32-6LlS15dw.js _virtual_changelog-page-33-BwUaUxBj.js _virtual_changelog-page-4-DaVF8ABY.js _virtual_changelog-page-5-DJIYgY2Y.js _virtual_changelog-page-6-CaaP0Co9.js _virtual_changelog-page-7-C-cq3xNy.js _virtual_changelog-page-8-2eCEjkYp.js _virtual_changelog-page-9-BU5rhgFP.js allStats-DteKFWH3.js app-core-DW4yccXZ.js artifacts-2j2wtnWd.js assets-BjL1ejHk.js assumedRotation-1cqasShq.js buildTcData-Bhnm15t5.js calculatorSettings-CdR4RwTW.js charData-BTOohShA.js characterNameSearchFields-D_NbGfNW.js characters-e9ZrsQ1_.js connection-Ctu-a6EL.js create-DAmMj0Y6.js currentDps-C2BI22HW.js enkaShowcase-B4zXjHXL.js feedbackSend-Bt-bBk2d.js format-D-IJsSn8.js itemTile-Bk0gByYY.js makeLink-E8NFTaCT.js memberNames-9LMfaK9w.js members-Dj6IkndY.js pageAgent-0jQV06ZN.js possible-C8PzPhbb.js read-D5fNORUX.js removeCharacter-D_l5P3i9.js rolldown-runtime-C0FnF6B9.js rotationReplay-DQPTOemC.js src-BOvyXhI3.js src-Bq8i9wSF.js src-ByZfAH3T.js src-C5JpjaaK.js src-COkiZL0L.js src-DKtq8jmc.js src-DY2lWZIN.js src-DmEu-7_R.js src-Dq3he6a2.js src-Dsc1Cb3p.js src-Ed6l7yDJ.js src-TmL12nZr.js src-kTuzKYfr.js src-yEC28Vsv.js statName-ChlzrAbw.js statPercent-UP07AVyq.js steadyWorker-CsNelBN3.js store-BWICQ6CW.js teamLinkApply-DEnZVG8r.js useBoolState-CijIfnqo.js useDataEntryBase-s9mG_VlV.js useDataManagerBase-CStpDv_S.js useMoveMembers-CL8KFlpm.js useTeam-D-MQa0og.js utils-Jubif4lm.js vendor-DDHSNiVD.js writtenRotation-C7G1c_Tm.js BackgroundWorker-D1ClWC24.js agent.worker-CXF9baqB.js app-core-DS9xVylJ.css index-DvaXmMGR.css kqmBuild.worker-kIVyxTwQ.js kqmReplay.worker-DB3VrG5_.js kqmRun.worker-DU-_sA0z.js optimizeTcWorker-CjKqvo33.js rotationClimb.worker-fROCxohW.js rotationSearch.worker-BRsLnG5t.js sensitivity.worker-CR7GQUW9.js teamOpt.worker-ByAak5iL.js tesseract-core-lstm.wasm-CceGgixN.js tesseract-core-simd-lstm.wasm-BBKIQPud.js worker-DYPVWIxm.js worker.min-BBm1duom.js workers-evaluate-DDXyvKpk.js workers-kqm-B-Gd_MDV.js workers-kqmBuildSent-OkB4Xe4M.js workers-kqmTriedRun-BcPN3ncA.js workers-optimizeTc-C9mckSEw.js workers-preprocess-Drn9ASlY.js workers-rolldown-runtime-DK3Fl9T5.js workers-rotationClimbJobs-nbyamUeC.js workers-rotationFirst-E5ROZ7t8.js workers-rotationSearchScore-CI6ZzzFZ.js workers-runTeam-nH9df66X.js workers-search-_xtv-xY5.js workers-sensitivityJobs-CcOnIME2.js workers-src-DU0o_rWb.js workers-src-_jo6oAtK.js workers-workerError-DSUjTIf1.js workers-writerJobs-BkkIgqQy.js writer.worker-h8GVRImh.js'.split(' '))
const TEXTS = '7ac5dfbeb4'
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
