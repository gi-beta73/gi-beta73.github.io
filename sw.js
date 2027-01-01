/* Stellar Optimizer service worker — makes repeat visits load from the browser cache.
 * - files that never change (content-hashed names, or `?v=<content hash>`): cache-first, in a cache
 *   that outlives the deploys
 * - other same-origin GET files: stale-while-revalidate
 * - page navigations (index.html): network-first, fall back to the cache after 2s / offline
 */
// Named after the build (stamped at build time): each deploy is a new worker. It waits while pages
// are open, and takes over when one asks for it (the update notice's Reload, which then reloads
// that page) or once they are all closed. It never reloads a page.
const CACHE = 'go-cache-myco08qb'
const PREFIX = 'go-cache-'
/** The files that never change, of any build: what a deploy left as it was is not fetched again */
const FILES = 'go-files'
/** This build's scripts and styles, and its texts' version (stamped at build time) */
const CODE = new Set('calculator-DVvbBI2T.js index-B4QPgwqY.js AddArtInfo-DNOeqlJ7.js AddRounded-BBo_DJL8.js Alert-BCQxbpqm.js ArtifactCard-Cz86N8n9.js ArtifactSetTooltip-BS3yFiy_.js ArtifactSetTooltipTitle-DtYe7IR6.js ArtifactTooltip-DjNW5cqJ.js ArtifactTrans-B2gMNzOP.js Artifacts-CNaWhiKA.js BulkActionsMenu-D6MucV4I.js CardContent-SL1klUtK.js CardHeaderCustom-CYxM2Zae.js ChangelogDialogContent-0Pn5yoa0.js CharIconSideElement-BGVLgQPH.js CharacterSelectionModal-PtGGLigF.js Characters-BQk9Gd82.js Check-C1hdHrfB.js CheckCircleRounded-DTpIJ8vm.js Checkbox-ByNCZdaS.js Checkroom-D0ai6KZH.js Chip-DtdGUy59.js CircularProgress-BezSLIsM.js Close-RayV8uX3.js CodeBlock-BphjPbGD.js ContentCopy-BJYAwKZ5.js ContentCopyRounded-BFixMQAQ.js DatabaseCard-DMXvkmXb.js DeleteForever-Boy3lvcm.js DeleteOutlineRounded-CDLZ22si.js DocumentDisplay-BOlFCm66.js Download-CTw3vTVQ.js DropdownButton-BurP7sBP.js ElementToggle-LwXMHeIQ.js EnkaImportDialog-CMYaVX-S.js ErrorFallback-CNdxD2kA.js ExpandMoreRounded-CuOsHxlR.js FeedbackPanel-BBooWlbC.js FieldDisplay-CkmcFnuS.js Fold-2HWE3QHd.js FormControlLabel-C0WK9Tdt.js GearCard-DfXFCZUc.js GroupAddRounded-CFBE49Ka.js HomeTileArt-Dn9PRsi0.js ImgIcon-CCKBE7PO.js InfoDisplay-UGDoJjyr.js InfoOutlined-CmfFgqEb.js InfoTooltip-kX4eILtI.js InputBase-VppV8lMU.js KeyboardArrowDownRounded-CANdl9FU.js LinearProgress-6ZpgTtiU.js MemberArt-B-2tpGiB.js ModalWrapper-CVFC0sv_.js NumberInputLazy-DLckDC2K.js OpenInNew-DISpVfnm.js PageHeader-BwZdFM4T.js Person-CeZDvGZS.js RecentTeams-DH1pK8H4.js ReplayRounded-BRr0fhxj.js SandsIcon-Bm6w8Tsc.js SearchField-ByWw8MoU.js SheetUtil-C20zFvig.js SolidToggleButtonGroup-D9zpsdGK.js SortByButton-DBtl1bB7.js StarDisplay-C0pztWqq.js SubstatMultiAutocomplete-DEyD30_I.js Switch-C31EN8FP.js SwitchBase-C0hV-zJ5.js SyncRounded-DfXOLNTp.js Tabs-B9IuLfgA.js TcBuildGear-pF_FlcYc.js TeamCard-CVD5Gzd4.js TeamDelModal-C0jjyCgQ.js TeamLinkImport-C6nCBuwS.js TextField-psClNjfI.js ToggleButtonGroup-Cau5zE2Q.js Trans-4ZoChcCT.js Upload-CQI9pmrc.js Upload-Do6fOGHz.js WeaponDetails-C9klBpSu.js WeaponEditor-CMwJvq_u.js WeaponRarityToggle-Ch35JwBn.js WeaponTile-CtvyjWtn.js WeaponTrans-BwLLpr7c.js WearerButton-J2nxv8PV.js _virtual_changelog-page-1-v9kEiTsh.js _virtual_changelog-page-10-DkQ1nLNa.js _virtual_changelog-page-11-BSFXB5aN.js _virtual_changelog-page-12-C8SGp_Sh.js _virtual_changelog-page-13-ByN8vOVB.js _virtual_changelog-page-14-Ceo3mhoA.js _virtual_changelog-page-15-KL-4GpL4.js _virtual_changelog-page-16-DfQx62c8.js _virtual_changelog-page-17-BbT0O9q5.js _virtual_changelog-page-18-CVSJcwgO.js _virtual_changelog-page-19-Cw-RYOW3.js _virtual_changelog-page-2-3_gbMzEP.js _virtual_changelog-page-20-Dvz8QUx4.js _virtual_changelog-page-21-CkUYvcoo.js _virtual_changelog-page-22-WYYM8q9r.js _virtual_changelog-page-23-B5fau87I.js _virtual_changelog-page-24-DLk4w5kp.js _virtual_changelog-page-25-BQM_Xlih.js _virtual_changelog-page-26-gj6tLuvz.js _virtual_changelog-page-27-CXzJilDL.js _virtual_changelog-page-28-DxgLlLU4.js _virtual_changelog-page-29-Ubr82iUL.js _virtual_changelog-page-3-BbsCIb0b.js _virtual_changelog-page-30-D5E8qvcG.js _virtual_changelog-page-31-DwZUAqYx.js _virtual_changelog-page-32-Cb_os8X_.js _virtual_changelog-page-33-akVrnyA_.js _virtual_changelog-page-34-D0ep1ayh.js _virtual_changelog-page-4-TdAcL0i_.js _virtual_changelog-page-5-VxD4Ij8p.js _virtual_changelog-page-6-DqtpqE0B.js _virtual_changelog-page-7-sK8UglTQ.js _virtual_changelog-page-8-prIITMm0.js _virtual_changelog-page-9-BCJAvs-U.js allStats-DteKFWH3.js app-core-BE9E7OEm.js artifacts-2j2wtnWd.js assets-BjL1ejHk.js assumedRotation-BfF6dCNx.js buildTcData-Bhnm15t5.js calculatorSettings-CdR4RwTW.js charData-BTOohShA.js characterNameSearchFields-D_NbGfNW.js characters-e9ZrsQ1_.js connection-Ctu-a6EL.js create-DAmMj0Y6.js currentDps-BGq3LatA.js enkaShowcase-B4zXjHXL.js feedbackSend-Pqfz94mi.js format-D-IJsSn8.js itemTile-Bk0gByYY.js makeLink-BXn8xsYr.js memberNames-9LMfaK9w.js members-Dj6IkndY.js pageAgent-pcM1nf_j.js possible-C8PzPhbb.js read-BO0XBZgv.js removeCharacter-D_l5P3i9.js rolldown-runtime-C0FnF6B9.js rotationReplay-CyONWdRk.js src--CR5wtqG.js src-0qZ62i4w.js src-B9vRj_EN.js src-BOvyXhI3.js src-Bq8i9wSF.js src-ByZfAH3T.js src-C6Ct9N7s.js src-CMTdsEyU.js src-COkiZL0L.js src-DmEu-7_R.js src-Dq3he6a2.js src-Ed6l7yDJ.js src-kTuzKYfr.js src-yEC28Vsv.js statName-ChlzrAbw.js statPercent-UP07AVyq.js steadyWorker-CsNelBN3.js store-pdLYua1j.js teamLinkApply-DEnZVG8r.js useBoolState-CijIfnqo.js useDataEntryBase-s9mG_VlV.js useDataManagerBase-CStpDv_S.js useMoveMembers-CL8KFlpm.js useTeam-D-MQa0og.js utils-Jubif4lm.js vendor-DDHSNiVD.js writtenRotation-C8i8_D5Z.js BackgroundWorker-DWcP0-5p.js agent.worker-DO0RH8hz.js app-core-DS9xVylJ.css index-DvaXmMGR.css kqmBuild.worker-CCvPa9UV.js kqmReplay.worker-DwsGXenc.js kqmRun.worker-BcXGFDVZ.js optimizeTcWorker-CvepiI9E.js rotationClimb.worker-DlSbg-it.js rotationSearch.worker-C7SrblcU.js sensitivity.worker-C_gJrjT_.js teamOpt.worker-DW7Mr7Fl.js tesseract-core-lstm.wasm-CceGgixN.js tesseract-core-simd-lstm.wasm-BBKIQPud.js worker-BU05YZYv.js worker.min-BBm1duom.js workers-evaluate-Bi77Cuou.js workers-kqm-DpNbbFUL.js workers-kqmBuildSent-B-fn4jyh.js workers-kqmTriedRun-DOwRzmiS.js workers-optimizeTc-B1Z3HSiB.js workers-preprocess-DL-JbyeX.js workers-rolldown-runtime-DK3Fl9T5.js workers-rotationClimbJobs-B1bmv4UD.js workers-rotationFirst-aOL-AsN-.js workers-rotationSearchScore-CBcjI7wB.js workers-runTeam-tj0TALkQ.js workers-search-I2a2_aOT.js workers-sensitivityJobs-Uv_Ix77J.js workers-src-D6AR7m5u.js workers-src-DcYyylJa.js workers-workerError-DSUjTIf1.js workers-writerJobs-D69OCpJD.js writer.worker-B8GHYG-n.js'.split(' '))
const TEXTS = '88d6566421'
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
