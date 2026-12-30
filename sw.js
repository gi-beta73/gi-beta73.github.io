/* Stellar Optimizer service worker — makes repeat visits load from the browser cache.
 * - files that never change (content-hashed names, or `?v=<content hash>`): cache-first, in a cache
 *   that outlives the deploys
 * - other same-origin GET files: stale-while-revalidate
 * - page navigations (index.html): network-first, fall back to the cache after 2s / offline
 */
// Named after the build (stamped at build time): each deploy is a new worker. It waits while pages
// are open, and takes over when one asks for it (the update notice's Reload, which then reloads
// that page) or once they are all closed. It never reloads a page.
const CACHE = 'go-cache-myahafc3'
const PREFIX = 'go-cache-'
/** The files that never change, of any build: what a deploy left as it was is not fetched again */
const FILES = 'go-files'
/** This build's scripts and styles, and its texts' version (stamped at build time) */
const CODE = new Set('index-C1RXU2wi.js AddArtInfo-kytcMVWw.js Alert-Bi9XJQYN.js ArtifactCard-N1Rkzvtn.js ArtifactSetTooltip-BciSk_OK.js ArtifactSetTooltipTitle-CCnj33Tt.js ArtifactTooltip-Blk1FZrb.js ArtifactTrans-jQt6rzD6.js Artifacts-CmHY5G9O.js BulkActionsMenu-0BRa1qPj.js CardContent-CU4M5lyI.js CardHeaderCustom-Bg61MJEQ.js ChangelogDialogContent-CF6T0c9r.js CharIconSideElement-D2kPlhaC.js CharacterSelectionModal-EYVXLX8u.js Characters-CXro3VEa.js Check-D-MZKHqr.js CheckCircleRounded-CHsvrlAP.js Checkbox-CDGitdoi.js Checkroom-Dz6RbD8v.js Chip-CJN7UqnF.js CircularProgress-DNIQ_3pJ.js Close-BErjDt8s.js ContentCopy-BSKOkWvf.js ContentCopyRounded-CAhAyBYm.js DatabaseCard-BI9K3e9q.js DeleteForever-pzoAAnXr.js DeleteOutlineRounded-4OlazcsD.js DocumentDisplay-DyynHXKB.js Download-Byv6qQLC.js DropdownButton-pxlD46uV.js ElementToggle-BOx3GZj9.js EnkaImportDialog-Br9TWXTJ.js ErrorFallback-9hc4ldd3.js ExpandMoreRounded-iS-ycfZQ.js FeedbackPanel-ByvhMQL0.js FieldDisplay-CxSbhz-Q.js Fold-CJYsakup.js FormControlLabel-toiR9eJT.js GearCard-BbXb_wrs.js GroupAddRounded-9i5vi1_c.js HomeTileArt-8AomV7i9.js ImgIcon-Du10zDGs.js InfoDisplay-Tx-nUb_6.js InfoOutlined-lDHXTHpc.js InfoTooltip-DOuC296P.js InputBase-CXBvUr7X.js LinearProgress-HKaVpdnV.js MemberArt-s8uY6BlS.js ModalWrapper-BCisF3Ze.js NumberInputLazy-CokUECLF.js OpenInNew-B1uZFPRb.js PageHeader-JZIdgrhh.js Person-BdICuLWI.js RecentTeams-DU0XawRW.js SandsIcon-zP06LzTY.js SearchField-CComkHxZ.js SheetUtil-DCObhZ2B.js SolidToggleButtonGroup-8R66SZu6.js SortByButton-C4p9csP1.js StarDisplay-BRW87TAs.js SubstatMultiAutocomplete-BIGGM7m6.js Switch-D3URVuR2.js SwitchBase-BYLHfJsk.js SyncRounded-D_fqJU5d.js Tabs-BMqNGFbo.js TcBuildGear-g2VBjWwU.js TeamCard-Do8kciF3.js TeamDelModal-CD25VuWk.js TeamLinkImport-DZfQSQjz.js TextField-MkgCTRJU.js ToggleButtonGroup-C6OxvPXX.js Trans-CtJg3y0-.js Upload-BxFngSqw.js Upload-CSsEPgfa.js WeaponDetails-DHbUGkAH.js WeaponEditor-DPiAcYuB.js WeaponRarityToggle-BnKzxCSR.js WeaponTile-BvWuML2A.js WeaponTrans-BPIJmB1v.js WearerButton-CtxAW-nh.js _virtual_changelog-page-1-CyAD2fNo.js _virtual_changelog-page-10-BSljl1O6.js _virtual_changelog-page-11-DUt-q4Ux.js _virtual_changelog-page-12-B7N6Z0KD.js _virtual_changelog-page-13-Br9DptUn.js _virtual_changelog-page-14-6ZIqgrpQ.js _virtual_changelog-page-15-JLsNvvnF.js _virtual_changelog-page-16-C74tz9ZU.js _virtual_changelog-page-17--Sqx8e62.js _virtual_changelog-page-18-D9OHuPQB.js _virtual_changelog-page-19-Bjx-k17N.js _virtual_changelog-page-2-DaVF8ABY.js _virtual_changelog-page-20-BHmrEMCz.js _virtual_changelog-page-21-BeEVtOWj.js _virtual_changelog-page-22-D8JbpWVB.js _virtual_changelog-page-23-qQmM2K93.js _virtual_changelog-page-24-BkOU5Ew9.js _virtual_changelog-page-25-DbXcX3Bx.js _virtual_changelog-page-26-BYM1ecBz.js _virtual_changelog-page-27-CC6ThS7R.js _virtual_changelog-page-28-ByZUDHai.js _virtual_changelog-page-29--MjKnIbY.js _virtual_changelog-page-3-DJIYgY2Y.js _virtual_changelog-page-30-6LlS15dw.js _virtual_changelog-page-31-BwUaUxBj.js _virtual_changelog-page-4-CaaP0Co9.js _virtual_changelog-page-5-C-cq3xNy.js _virtual_changelog-page-6-2eCEjkYp.js _virtual_changelog-page-7-BU5rhgFP.js _virtual_changelog-page-8-DkV3fRYN.js _virtual_changelog-page-9-BOPNuphK.js allStats-BIbEApA_.js app-core-DRrQweGd.js assets-BjL1ejHk.js assumedRotation-CTKOD9KN.js buildTcData-C4M3IDJW.js characterNameSearchFields-P49KHFGU.js connection-C9vmigVB.js currentDps-CdC_slFJ.js enkaShowcase-DZJIpDTq.js feedbackSend-B84Wc8C7.js itemTile-D7LYkDhK.js makeLink-D7O3ivmd.js memberNames-DNx7Xcfk.js members-BJoLCNzU.js possible-Cq8lnV6W.js removeCharacter-D_l5P3i9.js rolldown-runtime-C0FnF6B9.js rotationReplay-CLCXDuON.js src-BUx_PpWT.js src-BgKWbv4i.js src-C8ahdJPj.js src-CLm6QmyL.js src-CXtbz6kB.js src-CfbwIzV1.js src-CjjaBesX.js src-D4VJlHVA.js src-DX4KsqWc.js src-bIx-PuuZ.js src-eEWNIG1h.js src-jGsMmTzg.js src-yEC28Vsv.js statName-C6DeFXfj.js statPercent-UP07AVyq.js steadyWorker-m1HV-i7Q.js store-DMJkeDgW.js teamLink-CErqNBeu.js teamLinkApply-EV-ftMGH.js useBoolState-CJHJuMJX.js useDataEntryBase-D_14Nc7V.js useDataManagerBase-0asKk7sH.js useMoveMembers-D6OOh_p-.js useTeam-Cj3RZvMc.js vendor-Bthhag1w.js BackgroundWorker-ByOga-8F.js app-core-DS9xVylJ.css index-DvaXmMGR.css kqmBuild.worker-CRqi9TQE.js kqmReplay.worker-DmWPdWqS.js kqmRun.worker-DRzKu22y.js optimizeTcWorker-Bb6f46Tn.js rotationClimb.worker-DhI8A2r9.js rotationSearch.worker-BaFYm1Jk.js sensitivity.worker-vv9dQhjQ.js teamOpt.worker-Djzil2HH.js tesseract-core-lstm.wasm-CceGgixN.js tesseract-core-simd-lstm.wasm-BBKIQPud.js worker-E8XrWvvr.js worker.min-BBm1duom.js workers-evaluate-qm_AwahB.js workers-kqm-dAQLLT_C.js workers-kqmBuildSent-Df_Rv52l.js workers-kqmTriedRun-CArZKxsT.js workers-optimizeTc-DUa-40gG.js workers-preprocess-n6QssILO.js workers-rolldown-runtime-DK3Fl9T5.js workers-rotationFirst-CHfTvCRS.js workers-runTeam-DMRbYbeG.js workers-search-B28i06DF.js workers-sensitivityJobs-DibZw6u3.js workers-src-B9CPGJVu.js workers-src-CPK8KJNJ.js workers-workerError-DSUjTIf1.js workers-writerJobs-HizY16U1.js writer.worker-CWpw6Onh.js'.split(' '))
const TEXTS = '09fb94e4fd'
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
