/* Stellar Optimizer service worker — makes repeat visits load from the browser cache.
 * - files that never change (content-hashed names, or `?v=<content hash>`): cache-first, in a cache
 *   that outlives the deploys
 * - other same-origin GET files: stale-while-revalidate
 * - page navigations (index.html): network-first, fall back to the cache after 2s / offline
 */
// Named after the build (stamped at build time): each deploy is a new worker. It waits while pages
// are open, and takes over when one asks for it (the update notice's Reload, which then reloads
// that page) or once they are all closed. It never reloads a page.
const CACHE = 'go-cache-my8y0fzc'
const PREFIX = 'go-cache-'
/** The files that never change, of any build: what a deploy left as it was is not fetched again */
const FILES = 'go-files'
/** This build's scripts and styles, and its texts' version (stamped at build time) */
const CODE = new Set('index-DC4KaCgL.js AddArtInfo-PT75--ee.js Alert-Cw1GZcnO.js ArtifactCard-DhfTUaP7.js ArtifactSetTooltip-DlIoZreY.js ArtifactSetTooltipTitle-CKDQ2MqR.js ArtifactTooltip-CRXG-7PJ.js ArtifactTrans-RXqVKKbU.js Artifacts-Bng-6ApI.js BulkActionsMenu-C9JTc9Ba.js CardContent-Dw2e6Jjd.js CardHeaderCustom-BMNuJypN.js ChangelogDialogContent-ZmFdwsOT.js CharIconSideElement-Q0PJOFTh.js CharacterSelectionModal-LvLHceje.js Characters-0Dpzw2E5.js Check-YAwQHc_O.js CheckBoxOutlineBlank-DWXcM0RD.js CheckCircleRounded-C-yWVOwN.js Checkbox-BTxltLQs.js Checkroom-kRupn2ow.js Chip-QUR2g0zB.js CircularProgress-CQxc0SM1.js Close-CQCQhKos.js ContentCopy-g8e22Sjh.js ContentCopyRounded-DjKkLTs0.js DatabaseCard-BWQoBrPb.js DeleteForever-dVo3rQWg.js DocumentDisplay-DnRU1LhX.js Download-C2G1QHBC.js DropdownButton-DRnYYMnx.js ElementToggle-D0-QkMfH.js EnkaImportDialog-BFpFFUWG.js ErrorFallback-DGpStli5.js ExpandMoreRounded-CYeo4qoG.js FeedbackPanel-C0adnrj9.js FieldDisplay-Dwr9dy9z.js Fold-DVxaS_xj.js FormControlLabel-qGzJQcrL.js GearCard-C_GEB5yU.js GroupAddRounded-RAVqZvVd.js HomeTileArt-BwrlDYg8.js ImgIcon-D7Sgsxnl.js InfoDisplay-coKflJRf.js InfoOutlined-vk_HU4uQ.js InfoTooltip-BRzc2nJs.js InputBase-ExaPTgWp.js LinearProgress-CJ68RYBt.js MemberArt-B1Vy4Vq1.js ModalWrapper-a2HK4IMT.js NumberInputLazy-DMF9oY9a.js OpenInNew-BWO-jmyc.js PageHeader-CtKK1U8Z.js Person-DoXY3lJN.js RecentTeams-BmupJiKH.js SandsIcon-BVonl8rf.js SearchField-DEsu12WK.js SheetUtil-a6jeG4Xe.js SolidToggleButtonGroup-tdNg3A21.js SortByButton-DnGDX4gm.js StarDisplay-Dk7YO8f5.js SubstatMultiAutocomplete-BFkyKnHT.js Switch-ze4EzYRP.js SwitchBase-eE6_zQjY.js Tabs-CZBpFGyC.js TcBuildGear-CYN24otC.js TeamCard-vMJuTruF.js TeamDelModal-C524FiaG.js TeamLinkImport-C4GPL-5L.js TextField-CtJejGSc.js ToggleButtonGroup-CilScw3i.js Trans-BdRtBFYj.js Upload-BpsS6xuj.js Upload-ClDbmLbl.js WeaponDetails-DNMwTdZG.js WeaponEditor-CRKFzNL4.js WeaponRarityToggle-DghmKsfn.js WeaponTile-B8YuMW8l.js WeaponTrans-DCmKTPPx.js WearerButton-Baa5DY9-.js _virtual_changelog-page-1-BkS_66FO.js _virtual_changelog-page-10-DNuhD-Lt.js _virtual_changelog-page-11-_wIHjELa.js _virtual_changelog-page-12-BOg66Bv4.js _virtual_changelog-page-13-DNSqeO1K.js _virtual_changelog-page-14-IHjmuhht.js _virtual_changelog-page-15-BP2UXjsD.js _virtual_changelog-page-16-C-G--s0-.js _virtual_changelog-page-17-0VbqHNge.js _virtual_changelog-page-18-D7E7fqNh.js _virtual_changelog-page-19-BpNaK_hi.js _virtual_changelog-page-2-Dix9hi05.js _virtual_changelog-page-20-DBN0-jHu.js _virtual_changelog-page-21-Bg14Wijl.js _virtual_changelog-page-22-evikGd9m.js _virtual_changelog-page-23-Bu03lQOt.js _virtual_changelog-page-24-CnccrzKq.js _virtual_changelog-page-25-BSAxWl1V.js _virtual_changelog-page-26-DC6KJGN8.js _virtual_changelog-page-27-Cam4RUc7.js _virtual_changelog-page-28-DsbQHzRS.js _virtual_changelog-page-3-Bh1POSJB.js _virtual_changelog-page-4-BgWzwrB8.js _virtual_changelog-page-5-DZiOSXa2.js _virtual_changelog-page-6-Dmd2cWEK.js _virtual_changelog-page-7-CIFx-1mL.js _virtual_changelog-page-8-BVkHCGq8.js _virtual_changelog-page-9-CjX7wYaj.js allStats-B4OmIKk9.js app-core-CWRgSH-H.js assets-BjL1ejHk.js assumedRotation-CB4EoPqI.js buildTcData-BYTrKATT.js characterNameSearchFields-Y9tPw2NM.js currentDps-DHnQBQ0c.js enkaShowcase-DJHyZQwo.js feedbackSend-ffYA9ope.js itemTile-BfF6eage.js memberNames-J4RfBsvA.js members-PUy3LV_0.js removeCharacter-D_l5P3i9.js rolldown-runtime-C0FnF6B9.js rotationReplay-BYzKOv9B.js src-1cJQwljs.js src-B1uDi8pl.js src-B9dz8AOi.js src-BAgUu0_k.js src-BOV5gD5e.js src-Ba9OpKYJ.js src-Bc2lP_Co.js src-CKNDQZid.js src-CoLM2TR-.js src-DS8-BbM1.js src-DSrnLTa1.js src-KP3JF93K.js src-yEC28Vsv.js statName-nu4KgUeG.js statPercent-UP07AVyq.js teamLink-DJWxtlDv.js teamLinkApply-CcmLe0W_.js useBoolState-QRX1CQKP.js useDataEntryBase-gufR-33D.js useDataManagerBase-Bfoc9JBF.js useMoveMembers-BKUM-hia.js useTeam-LeRimOa9.js vendor-B16LGMdi.js BackgroundWorker-CZA9EOTw.js app-core-DS9xVylJ.css index-DvaXmMGR.css kqmBuild.worker-nWuW5ysH.js kqmReplay.worker-BnCrMBZb.js kqmRun.worker-D9K_l5uZ.js optimizeTcWorker-P2djVHRR.js rotationClimb.worker-Jq5fy7b8.js rotationSearch.worker-DzLif2D-.js sensitivity.worker-Bqn2pknZ.js teamOpt.worker-DljzsbVC.js tesseract-core-lstm.wasm-CceGgixN.js tesseract-core-simd-lstm.wasm-BBKIQPud.js worker-BAB25R2u.js worker.min-BBm1duom.js writer.worker-bv7gmWtt.js'.split(' '))
const TEXTS = 'a3e215595a'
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
