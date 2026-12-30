/* Stellar Optimizer service worker — makes repeat visits load from the browser cache.
 * - files that never change (content-hashed names, or `?v=<content hash>`): cache-first, in a cache
 *   that outlives the deploys
 * - other same-origin GET files: stale-while-revalidate
 * - page navigations (index.html): network-first, fall back to the cache after 2s / offline
 */
// Named after the build (stamped at build time): each deploy is a new worker. It waits while pages
// are open, and takes over when one asks for it (the update notice's Reload, which then reloads
// that page) or once they are all closed. It never reloads a page.
const CACHE = 'go-cache-my9kchzq'
const PREFIX = 'go-cache-'
/** The files that never change, of any build: what a deploy left as it was is not fetched again */
const FILES = 'go-files'
/** This build's scripts and styles, and its texts' version (stamped at build time) */
const CODE = new Set('index-0Jgmf2Ir.js AddArtInfo-DuFzUIFC.js Alert-Cw1GZcnO.js ArtifactCard-CXE_XgkD.js ArtifactSetTooltip-DcHjc1fq.js ArtifactSetTooltipTitle-CET_dITy.js ArtifactTooltip-DO_6dsn3.js ArtifactTrans-DY_EsKXu.js Artifacts-CtblaA3N.js BulkActionsMenu-DEe_mvLO.js CardContent-Dw2e6Jjd.js CardHeaderCustom-BMNuJypN.js ChangelogDialogContent-DnMalSKq.js CharIconSideElement-Q0PJOFTh.js CharacterSelectionModal-BeknaSiz.js Characters-Bo9JpeKp.js Check-YAwQHc_O.js CheckBoxOutlineBlank-DWXcM0RD.js CheckCircleRounded-C-yWVOwN.js Checkbox-BTxltLQs.js Checkroom-kRupn2ow.js Chip-QUR2g0zB.js CircularProgress-CQxc0SM1.js Close-CQCQhKos.js ContentCopy-g8e22Sjh.js ContentCopyRounded-DjKkLTs0.js DatabaseCard-DVaFoOjo.js DeleteForever-dVo3rQWg.js DocumentDisplay-CdrOWass.js Download-C2G1QHBC.js DropdownButton-DRnYYMnx.js ElementToggle-3qenoihH.js EnkaImportDialog-Dy-ccPZm.js ErrorFallback-C9_gOomi.js ExpandMoreRounded-CYeo4qoG.js FeedbackPanel-CQ90aE3a.js FieldDisplay-DkhBL6dY.js Fold-DVxaS_xj.js FormControlLabel-qGzJQcrL.js GearCard-Cxi6_lqi.js GroupAddRounded-BUTs54_x.js HomeTileArt-DSbjakHb.js ImgIcon-D7Sgsxnl.js InfoDisplay-nlP86ILm.js InfoOutlined-vk_HU4uQ.js InfoTooltip-1VLWEecc.js InputBase-ExaPTgWp.js LinearProgress-CJ68RYBt.js MemberArt-CxPFK55o.js ModalWrapper-a2HK4IMT.js NumberInputLazy-DMF9oY9a.js OpenInNew-BWO-jmyc.js PageHeader-CtKK1U8Z.js Person-DoXY3lJN.js RecentTeams-CGUGs7ek.js SandsIcon-BVonl8rf.js SearchField-DEsu12WK.js SheetUtil-CRjg6uh_.js SolidToggleButtonGroup-tdNg3A21.js SortByButton-C-iIEvHZ.js StarDisplay-QZMbTPml.js SubstatMultiAutocomplete-BFkyKnHT.js Switch-ze4EzYRP.js SwitchBase-eE6_zQjY.js Tabs-CZBpFGyC.js TcBuildGear-CAVLERcI.js TeamCard-B2voKC6x.js TeamDelModal-CFfeIASA.js TeamLinkImport-BFieEsvJ.js TextField-CtJejGSc.js ToggleButtonGroup-CilScw3i.js Trans-B3sZjrWH.js Upload-BpsS6xuj.js Upload-ClDbmLbl.js WeaponDetails-DphMtUCU.js WeaponEditor-uk7BKu01.js WeaponRarityToggle-BcToGNFX.js WeaponTile-Blkxel7p.js WeaponTrans-Dm9k956b.js WearerButton-BLzH_1Pe.js _virtual_changelog-page-1-VxD4Ij8p.js _virtual_changelog-page-10-Ceo3mhoA.js _virtual_changelog-page-11-KL-4GpL4.js _virtual_changelog-page-12-DfQx62c8.js _virtual_changelog-page-13-BbT0O9q5.js _virtual_changelog-page-14-CVSJcwgO.js _virtual_changelog-page-15-Cw-RYOW3.js _virtual_changelog-page-16-Dvz8QUx4.js _virtual_changelog-page-17-CkUYvcoo.js _virtual_changelog-page-18-WYYM8q9r.js _virtual_changelog-page-19-B5fau87I.js _virtual_changelog-page-2-DqtpqE0B.js _virtual_changelog-page-20-DLk4w5kp.js _virtual_changelog-page-21-BQM_Xlih.js _virtual_changelog-page-22-gj6tLuvz.js _virtual_changelog-page-23-CXzJilDL.js _virtual_changelog-page-24-DxgLlLU4.js _virtual_changelog-page-25-Ubr82iUL.js _virtual_changelog-page-26-D5E8qvcG.js _virtual_changelog-page-27-DwZUAqYx.js _virtual_changelog-page-28-Cb_os8X_.js _virtual_changelog-page-29-akVrnyA_.js _virtual_changelog-page-3-sK8UglTQ.js _virtual_changelog-page-30-D0ep1ayh.js _virtual_changelog-page-4-prIITMm0.js _virtual_changelog-page-5-BCJAvs-U.js _virtual_changelog-page-6-DkQ1nLNa.js _virtual_changelog-page-7-BSFXB5aN.js _virtual_changelog-page-8-C8SGp_Sh.js _virtual_changelog-page-9-ByN8vOVB.js allStats-Bxrgw5tM.js app-core-CO6gv1x_.js assets-BjL1ejHk.js assumedRotation-kVQBOfO6.js buildTcData-Cutum0Lz.js characterNameSearchFields-CcjDY8_T.js currentDps-Dbc5AGpm.js enkaShowcase-BWEiDMIM.js feedbackSend-B8aVeGp0.js itemTile-BqXu25Mq.js memberNames-D3IDBXN9.js members-D6gXZjjh.js removeCharacter-D_l5P3i9.js rolldown-runtime-C0FnF6B9.js rotationReplay-CxL8W_Pq.js src-BkTfGpAc.js src-C2Rg9zFj.js src-CJHXKFwU.js src-CaFVxaq-.js src-CiVy7B7J.js src-CkRnEPL_.js src-ClS6EHVA.js src-DaBOzkz8.js src-E6B5MdAz.js src-OVrX-R3n.js src-bSlX10V-.js src-h6NDmvws.js src-yEC28Vsv.js statName-nu4KgUeG.js statPercent-UP07AVyq.js steadyWorker-m1HV-i7Q.js teamLink-BlRpxQTT.js teamLinkApply-CcmLe0W_.js useBoolState-QRX1CQKP.js useDataEntryBase-gufR-33D.js useDataManagerBase-Bfoc9JBF.js useMoveMembers-CdwHewDW.js useTeam-5BCv_bba.js vendor-B16LGMdi.js BackgroundWorker-CYrBKQaj.js app-core-DS9xVylJ.css index-DvaXmMGR.css kqmBuild.worker-9wgvjwGc.js kqmReplay.worker-DMTRPsjj.js kqmRun.worker-OXtuRNik.js optimizeTcWorker-BLqx4i8S.js rotationClimb.worker-DTmfc7bF.js rotationSearch.worker-BXVBhnZQ.js sensitivity.worker-Bfp9C8tX.js teamOpt.worker-DL28udA0.js tesseract-core-lstm.wasm-CceGgixN.js tesseract-core-simd-lstm.wasm-BBKIQPud.js worker-CStSne7_.js worker.min-BBm1duom.js workers-evaluate-ME4XNxoR.js workers-kqm-Cczde9tA.js workers-kqmBuildSent-Crrx3cEN.js workers-kqmTriedRun-B01fRtCE.js workers-optimizeTc-BwB3Tpx-.js workers-preprocess-CX09Tf-u.js workers-rolldown-runtime-DK3Fl9T5.js workers-rotationFirst-C90SPukb.js workers-runTeam-DpM9wXNl.js workers-search-BuuWV0ik.js workers-sensitivityJobs-DDMjzHPC.js workers-src-D35OG-p-.js workers-src-dzu3TyjR.js workers-workerError-DSUjTIf1.js workers-writerJobs-B_t0-Xcb.js writer.worker-BmZy7Icm.js'.split(' '))
const TEXTS = '8f5bb8f6e7'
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
