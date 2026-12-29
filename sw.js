/* Stellar Optimizer service worker — makes repeat visits load from the browser cache.
 * - files that never change (content-hashed names, or `?v=<content hash>`): cache-first, in a cache
 *   that outlives the deploys
 * - other same-origin GET files: stale-while-revalidate
 * - page navigations (index.html): network-first, fall back to the cache after 2s / offline
 */
// Named after the build (stamped at build time): each deploy is a new worker. It waits while pages
// are open, and takes over when one asks for it (the update notice's Reload, which then reloads
// that page) or once they are all closed. It never reloads a page.
const CACHE = 'go-cache-my8t9ri6'
const PREFIX = 'go-cache-'
/** The files that never change, of any build: what a deploy left as it was is not fetched again */
const FILES = 'go-files'
/** This build's scripts and styles, and its texts' version (stamped at build time) */
const CODE = new Set('index-Cc4avPiJ.js AddArtInfo-Y5cUU_m1.js Alert-Cw1GZcnO.js ArtifactCard-Dejk0w8p.js ArtifactSetTooltip-Dnz0AQvx.js ArtifactSetTooltipTitle-CKDQ2MqR.js ArtifactTooltip-BO0pv8L-.js ArtifactTrans-RXqVKKbU.js Artifacts-DS8bKyh7.js BulkActionsMenu-C9JTc9Ba.js CardContent-Dw2e6Jjd.js CardHeaderCustom-BMNuJypN.js ChangelogDialogContent-lSQv9crx.js CharIconSideElement-Q0PJOFTh.js CharacterSelectionModal-aywhQIlt.js Characters-Cdcpi7MZ.js Check-YAwQHc_O.js CheckBoxOutlineBlank-DWXcM0RD.js CheckCircleRounded-C-yWVOwN.js Checkbox-BTxltLQs.js Checkroom-kRupn2ow.js Chip-QUR2g0zB.js CircularProgress-CQxc0SM1.js Close-CQCQhKos.js ContentCopy-g8e22Sjh.js ContentCopyRounded-DjKkLTs0.js DatabaseCard-CQR9asrS.js DeleteForever-dVo3rQWg.js DocumentDisplay-DnRU1LhX.js Download-C2G1QHBC.js DropdownButton-DRnYYMnx.js ElementToggle-Do5PY0qD.js EnkaImportDialog-BFpFFUWG.js ErrorFallback-BsZj5EOk.js ExpandMoreRounded-CYeo4qoG.js FeedbackPanel-C0adnrj9.js FieldDisplay-Dwr9dy9z.js Fold-DVxaS_xj.js FormControlLabel-qGzJQcrL.js GearCard-C_GEB5yU.js GroupAddRounded-D71qmzZb.js HomeTileArt-BwrlDYg8.js ImgIcon-D7Sgsxnl.js InfoDisplay-JlhgiuRQ.js InfoOutlined-vk_HU4uQ.js InfoTooltip-BRzc2nJs.js InputBase-ExaPTgWp.js LinearProgress-CJ68RYBt.js MemberArt-Bx0x32-x.js ModalWrapper-a2HK4IMT.js NumberInputLazy-DMF9oY9a.js OpenInNew-BWO-jmyc.js PageHeader-CtKK1U8Z.js Person-DoXY3lJN.js RecentTeams-BmupJiKH.js SandsIcon-BVonl8rf.js SearchField-DEsu12WK.js SheetUtil-BAEmDbOC.js SolidToggleButtonGroup-tdNg3A21.js SortByButton-DnGDX4gm.js StarDisplay-Dk7YO8f5.js SubstatMultiAutocomplete-BFkyKnHT.js Switch-ze4EzYRP.js SwitchBase-eE6_zQjY.js Tabs-CZBpFGyC.js TcBuildGear-CYN24otC.js TeamCard-vMJuTruF.js TeamDelModal-C524FiaG.js TeamLinkImport-DwzP8zwC.js TextField-CtJejGSc.js ToggleButtonGroup-CilScw3i.js Trans-BdRtBFYj.js Upload-BpsS6xuj.js Upload-ClDbmLbl.js WeaponDetails-DNMwTdZG.js WeaponEditor-CRKFzNL4.js WeaponRarityToggle-DBRsgoZ0.js WeaponTile-BWxDFtkB.js WeaponTrans-DCmKTPPx.js WearerButton-Baa5DY9-.js _virtual_changelog-page-1-CaaP0Co9.js _virtual_changelog-page-10-Br9DptUn.js _virtual_changelog-page-11-6ZIqgrpQ.js _virtual_changelog-page-12-JLsNvvnF.js _virtual_changelog-page-13-C74tz9ZU.js _virtual_changelog-page-14--Sqx8e62.js _virtual_changelog-page-15-D9OHuPQB.js _virtual_changelog-page-16-Bjx-k17N.js _virtual_changelog-page-17-BHmrEMCz.js _virtual_changelog-page-18-BeEVtOWj.js _virtual_changelog-page-19-D8JbpWVB.js _virtual_changelog-page-2-C-cq3xNy.js _virtual_changelog-page-20-qQmM2K93.js _virtual_changelog-page-21-BkOU5Ew9.js _virtual_changelog-page-22-DbXcX3Bx.js _virtual_changelog-page-23-BYM1ecBz.js _virtual_changelog-page-24-CC6ThS7R.js _virtual_changelog-page-25-ByZUDHai.js _virtual_changelog-page-26--MjKnIbY.js _virtual_changelog-page-27-6LlS15dw.js _virtual_changelog-page-28-BwUaUxBj.js _virtual_changelog-page-3-2eCEjkYp.js _virtual_changelog-page-4-BU5rhgFP.js _virtual_changelog-page-5-DkV3fRYN.js _virtual_changelog-page-6-BOPNuphK.js _virtual_changelog-page-7-BSljl1O6.js _virtual_changelog-page-8-DUt-q4Ux.js _virtual_changelog-page-9-B7N6Z0KD.js allStats-B4OmIKk9.js app-core-CSFixaQZ.js assets-BjL1ejHk.js assumedRotation-DGeCVs28.js buildTcData-BYTrKATT.js characterNameSearchFields-Y9tPw2NM.js currentDps-CD_eFrYH.js enkaShowcase-DJHyZQwo.js feedbackSend-B6CPMA7c.js itemTile-BfF6eage.js memberNames-J4RfBsvA.js members-D3PzkAV5.js removeCharacter-D_l5P3i9.js rolldown-runtime-C0FnF6B9.js rotationReplay-Cap_hyg0.js src-19D4t7vy.js src-5yHARZsx.js src-B1uDi8pl.js src-BOV5gD5e.js src-BjhLYc_L.js src-C0w43RxK.js src-CljK7vA1.js src-Cm5EUPO1.js src-CoLM2TR-.js src-DLRkDMdP.js src-DS8-BbM1.js src-DSrnLTa1.js src-yEC28Vsv.js statName-nu4KgUeG.js statPercent-UP07AVyq.js teamLink-DJWxtlDv.js teamLinkApply-CcmLe0W_.js useBoolState-QRX1CQKP.js useDataEntryBase-gufR-33D.js useDataManagerBase-Bfoc9JBF.js useMoveMembers-BKUM-hia.js useTeam-LeRimOa9.js vendor-B16LGMdi.js BackgroundWorker-CZA9EOTw.js app-core-DS9xVylJ.css index-DvaXmMGR.css kqmBuild.worker-CgVbsvnU.js kqmReplay.worker-CYOg3oGN.js kqmRun.worker-CPNm7BYd.js optimizeTcWorker-P2djVHRR.js rotationClimb.worker-BG0tTsGt.js rotationSearch.worker-BBZmf-Us.js sensitivity.worker-Kv599z1X.js teamOpt.worker-CcEQNMu5.js tesseract-core-lstm.wasm-CceGgixN.js tesseract-core-simd-lstm.wasm-BBKIQPud.js worker-BAB25R2u.js worker.min-BBm1duom.js writer.worker-DDDLEG5y.js'.split(' '))
const TEXTS = '4988462703'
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
