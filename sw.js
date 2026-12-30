/* Stellar Optimizer service worker — makes repeat visits load from the browser cache.
 * - files that never change (content-hashed names, or `?v=<content hash>`): cache-first, in a cache
 *   that outlives the deploys
 * - other same-origin GET files: stale-while-revalidate
 * - page navigations (index.html): network-first, fall back to the cache after 2s / offline
 */
// Named after the build (stamped at build time): each deploy is a new worker. It waits while pages
// are open, and takes over when one asks for it (the update notice's Reload, which then reloads
// that page) or once they are all closed. It never reloads a page.
const CACHE = 'go-cache-mya8fiua'
const PREFIX = 'go-cache-'
/** The files that never change, of any build: what a deploy left as it was is not fetched again */
const FILES = 'go-files'
/** This build's scripts and styles, and its texts' version (stamped at build time) */
const CODE = new Set('index-CBUGt5du.js AddArtInfo-CifEyCTg.js Alert-Bi9XJQYN.js ArtifactCard-CCJfUA46.js ArtifactSetTooltip-CH3hKr6E.js ArtifactSetTooltipTitle-CjEq86Pq.js ArtifactTooltip-DoxnxWin.js ArtifactTrans-BQfPQWdP.js Artifacts-BBu8Xj0s.js BulkActionsMenu-BVYm6bjg.js CardContent-CU4M5lyI.js CardHeaderCustom-Bg61MJEQ.js ChangelogDialogContent-Bg0kMzTU.js CharIconSideElement-6BTK1w9g.js CharacterSelectionModal-BcYq_wKR.js Characters-D2E1a4Hy.js Check-D-MZKHqr.js CheckCircleRounded-CHsvrlAP.js Checkbox-CDGitdoi.js Checkroom-Dz6RbD8v.js Chip-CJN7UqnF.js CircularProgress-DNIQ_3pJ.js Close-BErjDt8s.js ContentCopy-BSKOkWvf.js ContentCopyRounded-CAhAyBYm.js DatabaseCard-BzJ6anba.js DeleteForever-pzoAAnXr.js DeleteOutlineRounded-4OlazcsD.js DocumentDisplay-DreC0sdu.js Download-Byv6qQLC.js DropdownButton-pxlD46uV.js ElementToggle-DlWI4_Vp.js EnkaImportDialog-aD8mK7aO.js ErrorFallback-BlHTXm62.js ExpandMoreRounded-iS-ycfZQ.js FeedbackPanel-B5qbJBwf.js FieldDisplay-CT7vRTS1.js Fold-CJYsakup.js FormControlLabel-toiR9eJT.js GearCard-tFL6hsHM.js GroupAddRounded-B3mjvF2U.js HomeTileArt-DosSmwEh.js ImgIcon-Du10zDGs.js InfoDisplay-CUR3LUmJ.js InfoOutlined-lDHXTHpc.js InfoTooltip-CB8dY-3V.js InputBase-CXBvUr7X.js LinearProgress-HKaVpdnV.js MemberArt-BDVE7mDn.js ModalWrapper-BCisF3Ze.js NumberInputLazy-CokUECLF.js OpenInNew-B1uZFPRb.js PageHeader-JZIdgrhh.js Person-BdICuLWI.js RecentTeams-DAHYZpeq.js SandsIcon-Bj1ELLb8.js SearchField-CComkHxZ.js SheetUtil-B_6S6aP_.js SolidToggleButtonGroup-8R66SZu6.js SortByButton-BMyAhuhz.js StarDisplay-DkUEBMYe.js SubstatMultiAutocomplete-BIGGM7m6.js Switch-D3URVuR2.js SwitchBase-BYLHfJsk.js SyncRounded-D_fqJU5d.js Tabs-BMqNGFbo.js TcBuildGear-BdZD5PVY.js TeamCard-DpKL7-4I.js TeamDelModal-D3mwUm1i.js TeamLinkImport-CyrLCzBJ.js TextField-MkgCTRJU.js ToggleButtonGroup-C6OxvPXX.js Trans-CvoUgZIu.js Upload-BxFngSqw.js Upload-CSsEPgfa.js WeaponDetails-SZNPWHBi.js WeaponEditor-BuFgEQrc.js WeaponRarityToggle-CICI4smI.js WeaponTile-Dy9MVb7W.js WeaponTrans-BmTlMpQ0.js WearerButton-hUI_E5oF.js _virtual_changelog-page-1-DPfqtyjD.js _virtual_changelog-page-10-8bGZhbPQ.js _virtual_changelog-page-11-DNOZG1UA.js _virtual_changelog-page-12-ByBmMeFa.js _virtual_changelog-page-13-DFt1t5u8.js _virtual_changelog-page-14-D4fFf4pm.js _virtual_changelog-page-15-CHAzrGo6.js _virtual_changelog-page-16-VaZKa-h8.js _virtual_changelog-page-17-Dmd1Moqu.js _virtual_changelog-page-18-Dkcn4zzQ.js _virtual_changelog-page-19-DGxseoKk.js _virtual_changelog-page-2-B5uzd5xv.js _virtual_changelog-page-20-TtkLHeRm.js _virtual_changelog-page-21-DjITVHaQ.js _virtual_changelog-page-22-CzDfsoR_.js _virtual_changelog-page-23-Dn2Tx_HU.js _virtual_changelog-page-24-g_WCbmhc.js _virtual_changelog-page-25--_v6YRHP.js _virtual_changelog-page-26-BUUYcJbo.js _virtual_changelog-page-27-Au-Ej72K.js _virtual_changelog-page-28-CRBG6yvM.js _virtual_changelog-page-29-T-hnCFGd.js _virtual_changelog-page-3-BPlP613p.js _virtual_changelog-page-30-cXQCJlrB.js _virtual_changelog-page-4-Byf4mqSt.js _virtual_changelog-page-5-BC4GHTjF.js _virtual_changelog-page-6-PBsLRntc.js _virtual_changelog-page-7-CzK5A7cf.js _virtual_changelog-page-8-OfjrbCUH.js _virtual_changelog-page-9-BHz-YBMp.js allStats-BHhMAM8-.js app-core-ClOIffzD.js assets-BjL1ejHk.js assumedRotation-DORYCq5i.js buildTcData-k2Dx5Rha.js characterNameSearchFields-DsZoS3_t.js connection-BkNTMzl0.js currentDps-CkGbFHb5.js enkaShowcase-B_OZ-otR.js feedbackSend-C7GwFSXv.js itemTile-xRJnWcYt.js memberNames-CrZu4m5j.js members-DDiUXgyy.js possible-CAaDQa3E.js removeCharacter-D_l5P3i9.js rolldown-runtime-C0FnF6B9.js rotationReplay-SxoE-maF.js src-7i2H6E8h.js src-BUQnCxAY.js src-BUhwJfuk.js src-BiXl8K2P.js src-BohJsRnT.js src-CA87GIGC.js src-CVOEs_SS.js src-Cfc8Gv4y.js src-DBhR-bbQ.js src-cdN4fxhl.js src-e4ScvZtF.js src-pY9Wevag.js src-yEC28Vsv.js statName-CUWMi3Jb.js statPercent-UP07AVyq.js steadyWorker-m1HV-i7Q.js store-CoJfxuGR.js teamLink-BECJJA6T.js teamLinkApply-C0M0VOJ6.js useBoolState-CJHJuMJX.js useDataEntryBase-D_14Nc7V.js useDataManagerBase-0asKk7sH.js useMoveMembers-Ceteqghk.js useTeam-0m34ooY4.js vendor-Bthhag1w.js BackgroundWorker-CYrBKQaj.js app-core-DS9xVylJ.css index-DvaXmMGR.css kqmBuild.worker-LzeplQVp.js kqmReplay.worker-DWqv4h_H.js kqmRun.worker-DlpQAkBK.js optimizeTcWorker-BLqx4i8S.js rotationClimb.worker-CikFtXJr.js rotationSearch.worker-BUW87dv9.js sensitivity.worker-2GV8Kdix.js teamOpt.worker-CsZaSds7.js tesseract-core-lstm.wasm-CceGgixN.js tesseract-core-simd-lstm.wasm-BBKIQPud.js worker-CStSne7_.js worker.min-BBm1duom.js workers-evaluate-BjWWmkPS.js workers-kqm-BbaZtvpU.js workers-kqmBuildSent-DOsb41OD.js workers-kqmTriedRun-tBERr_KU.js workers-optimizeTc-BwB3Tpx-.js workers-preprocess-CX09Tf-u.js workers-rolldown-runtime-DK3Fl9T5.js workers-rotationFirst-ChKbzc7X.js workers-runTeam-CjwWILox.js workers-search-BuuWV0ik.js workers-sensitivityJobs-BkJ9g3c0.js workers-src-CuyZtSNn.js workers-src-dzu3TyjR.js workers-workerError-DSUjTIf1.js workers-writerJobs-DJan2eW6.js writer.worker-lWygJma9.js'.split(' '))
const TEXTS = 'd87446835e'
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
