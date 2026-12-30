/* Stellar Optimizer service worker — makes repeat visits load from the browser cache.
 * - files that never change (content-hashed names, or `?v=<content hash>`): cache-first, in a cache
 *   that outlives the deploys
 * - other same-origin GET files: stale-while-revalidate
 * - page navigations (index.html): network-first, fall back to the cache after 2s / offline
 */
// Named after the build (stamped at build time): each deploy is a new worker. It waits while pages
// are open, and takes over when one asks for it (the update notice's Reload, which then reloads
// that page) or once they are all closed. It never reloads a page.
const CACHE = 'go-cache-myaj7pa1'
const PREFIX = 'go-cache-'
/** The files that never change, of any build: what a deploy left as it was is not fetched again */
const FILES = 'go-files'
/** This build's scripts and styles, and its texts' version (stamped at build time) */
const CODE = new Set('index-BjJp5Zfe.js AddArtInfo-kytcMVWw.js Alert-Bi9XJQYN.js ArtifactCard-CKXp-ZbG.js ArtifactSetTooltip-D4J2hLE8.js ArtifactSetTooltipTitle-DdPo4UeB.js ArtifactTooltip-C49xobPs.js ArtifactTrans-B1_bq9w2.js Artifacts-CVMOw4EP.js BulkActionsMenu-CzpbL7fk.js CardContent-CU4M5lyI.js CardHeaderCustom-Bg61MJEQ.js ChangelogDialogContent-DIhaOLys.js CharIconSideElement-D2kPlhaC.js CharacterSelectionModal-BYtJlHI0.js Characters-CtzkNoF-.js Check-D-MZKHqr.js CheckCircleRounded-CHsvrlAP.js Checkbox-CDGitdoi.js Checkroom-Dz6RbD8v.js Chip-CJN7UqnF.js CircularProgress-DNIQ_3pJ.js Close-BErjDt8s.js ContentCopy-BSKOkWvf.js ContentCopyRounded-CAhAyBYm.js DatabaseCard-BcvWpPTy.js DeleteForever-pzoAAnXr.js DeleteOutlineRounded-4OlazcsD.js DocumentDisplay-CORceZhH.js Download-Byv6qQLC.js DropdownButton-pxlD46uV.js ElementToggle-BpA4RoJ0.js EnkaImportDialog-B0tDJEaR.js ErrorFallback-DxNCxpZB.js ExpandMoreRounded-iS-ycfZQ.js FeedbackPanel-ByvhMQL0.js FieldDisplay-NT5ixdhd.js Fold-CJYsakup.js FormControlLabel-toiR9eJT.js GearCard-D84GKrsM.js GroupAddRounded-DoymaSf1.js HomeTileArt-8AomV7i9.js ImgIcon-Du10zDGs.js InfoDisplay-CHKcmAoc.js InfoOutlined-lDHXTHpc.js InfoTooltip-DUedMWpN.js InputBase-CXBvUr7X.js LinearProgress-HKaVpdnV.js MemberArt-02ICXIuT.js ModalWrapper-BCisF3Ze.js NumberInputLazy-CokUECLF.js OpenInNew-B1uZFPRb.js PageHeader-JZIdgrhh.js Person-BdICuLWI.js RecentTeams-DU0XawRW.js SandsIcon-zP06LzTY.js SearchField-CComkHxZ.js SheetUtil-Czd5zM-v.js SolidToggleButtonGroup-8R66SZu6.js SortByButton-BEwzKI_R.js StarDisplay-AyTp_XJT.js SubstatMultiAutocomplete-BIGGM7m6.js Switch-D3URVuR2.js SwitchBase-BYLHfJsk.js SyncRounded-D_fqJU5d.js Tabs-BMqNGFbo.js TcBuildGear-DAoiJpU4.js TeamCard-42A44f1e.js TeamDelModal-C16_VYNa.js TeamLinkImport-BTjcFmS_.js TextField-MkgCTRJU.js ToggleButtonGroup-C6OxvPXX.js Trans-rs1NTjTC.js Upload-BxFngSqw.js Upload-CSsEPgfa.js WeaponDetails-CojHnGL5.js WeaponEditor-_kitvhhW.js WeaponRarityToggle-CSiJSKUV.js WeaponTile-DaOYPV-J.js WeaponTrans-JdHKzuIc.js WearerButton-AlnkC8ea.js _virtual_changelog-page-1-DQ2pQdqL.js _virtual_changelog-page-10-C7GB8Rh_.js _virtual_changelog-page-11-3OnKeiZP.js _virtual_changelog-page-12-8ThDYNeX.js _virtual_changelog-page-13-BQufDCqJ.js _virtual_changelog-page-14-BWOzgynn.js _virtual_changelog-page-15-BfqCalZq.js _virtual_changelog-page-16-xGPaaKM9.js _virtual_changelog-page-17-JtJJK_b8.js _virtual_changelog-page-18-aoIUqIlU.js _virtual_changelog-page-19-BDSTamQ4.js _virtual_changelog-page-2-sZeC-VmH.js _virtual_changelog-page-20-Dn42efur.js _virtual_changelog-page-21-CVfQ33J2.js _virtual_changelog-page-22-CiGu2Hiv.js _virtual_changelog-page-23-Bxt_0DwV.js _virtual_changelog-page-24-Cbsc7f49.js _virtual_changelog-page-25-z4oRrJjH.js _virtual_changelog-page-26-ChQebPO2.js _virtual_changelog-page-27-BH3g3j_V.js _virtual_changelog-page-28-Dzaz6lVA.js _virtual_changelog-page-29-C1nUyfDI.js _virtual_changelog-page-3-B_5tkNdC.js _virtual_changelog-page-30-DAkuEhBn.js _virtual_changelog-page-31-CynmLo-y.js _virtual_changelog-page-4-CwSRwVId.js _virtual_changelog-page-5-DEOqWWE-.js _virtual_changelog-page-6-CFLqrtVv.js _virtual_changelog-page-7-DhtsyjHa.js _virtual_changelog-page-8-DXwhBae4.js _virtual_changelog-page-9-DOqiTwcK.js allStats-Chm_AwKb.js app-core-DlUF8ZFq.js assets-BjL1ejHk.js assumedRotation-UptsGrcM.js buildTcData-CXLnuINh.js characterNameSearchFields-CH-XUEdT.js connection-eW4b8J_6.js currentDps-DHsENnnj.js enkaShowcase-NyTiTDfa.js feedbackSend-DiKXvyx_.js itemTile-CBLoaejr.js makeLink-PWs4eqwD.js memberNames-CjWw6zZY.js members-vkDMnsLV.js possible-CD-OX_yg.js removeCharacter-D_l5P3i9.js rolldown-runtime-C0FnF6B9.js rotationReplay-DDaHTAds.js src-4YYQoSV6.js src-BhE-cqs-.js src-BiUw3s8d.js src-C2xd4K70.js src-CNi-Q9Rq.js src-CZIqr6CP.js src-DBvNMT-2.js src-DH0E48KX.js src-DZfM4Bvv.js src-DlVf-sq7.js src-DmpY2oxD.js src-PKlKC7Xb.js src-yEC28Vsv.js statName-Boj0idoz.js statPercent-UP07AVyq.js steadyWorker-m1HV-i7Q.js store-CfuI4Nni.js teamLink-DMWLXpgd.js teamLinkApply-EV-ftMGH.js useBoolState-CJHJuMJX.js useDataEntryBase-D_14Nc7V.js useDataManagerBase-0asKk7sH.js useMoveMembers-BtkeYWnB.js useTeam-C7_u6SaR.js utils-CoRTSjoN.js vendor-Bthhag1w.js BackgroundWorker-BhNKOwdK.js app-core-DS9xVylJ.css index-DvaXmMGR.css kqmBuild.worker-BRdr_Akb.js kqmReplay.worker-Hh7A-9f9.js kqmRun.worker-D6JqSaSy.js optimizeTcWorker-C_PipAhG.js rotationClimb.worker-BpvcStUE.js rotationSearch.worker-t13U2LXC.js sensitivity.worker-CaM0QJHC.js teamOpt.worker-2dz4LTDT.js tesseract-core-lstm.wasm-CceGgixN.js tesseract-core-simd-lstm.wasm-BBKIQPud.js worker-B7yCUVIs.js worker.min-BBm1duom.js workers-evaluate-uYbTaeKi.js workers-kqm-BSb2jXGJ.js workers-kqmBuildSent-6HcvxZgg.js workers-kqmTriedRun-CroiUZtK.js workers-optimizeTc-KD1ona9A.js workers-preprocess-CKA-7U4F.js workers-rolldown-runtime-DK3Fl9T5.js workers-rotationFirst-wbP86qJD.js workers-runTeam-KisQDewX.js workers-search-CSmiELo-.js workers-sensitivityJobs-CyqdTwJD.js workers-src-DLPww2vV.js workers-src-VDn5Cq-n.js workers-workerError-DSUjTIf1.js workers-writerJobs-CVCj8EZf.js writer.worker-Dn3wYFzi.js'.split(' '))
const TEXTS = '3dae3c8c77'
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
