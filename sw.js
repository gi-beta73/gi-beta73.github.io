/* Stellar Optimizer service worker — makes repeat visits load from the browser cache.
 * - files that never change (content-hashed names, or `?v=<content hash>`): cache-first, in a cache
 *   that outlives the deploys
 * - other same-origin GET files: stale-while-revalidate
 * - page navigations (index.html): network-first, fall back to the cache after 2s / offline
 */
// Named after the build (stamped at build time): each deploy is a new worker. It waits while pages
// are open, and takes over when one asks for it (the update notice's Reload, which then reloads
// that page) or once they are all closed. It never reloads a page.
const CACHE = 'go-cache-mya1kkhb'
const PREFIX = 'go-cache-'
/** The files that never change, of any build: what a deploy left as it was is not fetched again */
const FILES = 'go-files'
/** This build's scripts and styles, and its texts' version (stamped at build time) */
const CODE = new Set('index-B_DY71Od.js AddArtInfo-eT9uHC65.js Alert-BtU19f1p.js ArtifactCard-B9tW2dky.js ArtifactSetTooltip-1UHiwCbW.js ArtifactSetTooltipTitle-BCizXsk5.js ArtifactTooltip-Fe4z78q5.js ArtifactTrans-Bz9iusfa.js Artifacts-BMAJRykn.js BulkActionsMenu-g8x8Q4fA.js CardContent-BdjACuIP.js CardHeaderCustom-Bg61MJEQ.js ChangelogDialogContent-CKYngCWb.js CharIconSideElement-whEl0cuW.js CharacterSelectionModal-CZ3iYpSv.js Characters-BhZFL-xh.js Check-DQKDHinU.js CheckCircleRounded-eAMFLg0M.js Checkbox-B6-tXSME.js Checkroom-xDiILSAu.js Chip-WGXAsLKV.js CircularProgress-COM_PeoB.js Close-M93CvzdE.js ContentCopy-Dfydfdlx.js ContentCopyRounded-Byk1yzhD.js DatabaseCard-SJj18DH7.js DeleteForever-BLaxSlBA.js DeleteOutlineRounded-Ce--8YrU.js DocumentDisplay-C7ehR6Uv.js Download-CUZdHgOG.js DropdownButton-C77GpJPR.js ElementToggle-dXajWS8p.js EnkaImportDialog-Dkh2NHzS.js ErrorFallback-IZ8KJYne.js ExpandMoreRounded-kQ8lQB2X.js FeedbackPanel-CfKLAFAj.js FieldDisplay-CM28dDRE.js Fold-CPvJ9Olb.js FormControlLabel-BmcURfXp.js GearCard-DBMAa2zr.js GroupAddRounded-B7whhF7N.js HomeTileArt-CqepitNx.js ImgIcon-LWuTijl2.js InfoDisplay-BxL9j6nI.js InfoOutlined-CZv4z6so.js InfoTooltip-CfNScGuN.js InputBase-CHjRnqUo.js LinearProgress-Ccx4bdoh.js MemberArt-C3jCDhbc.js ModalWrapper-CKjSQv1G.js NumberInputLazy-ClMEmOit.js OpenInNew-DiikV5Qq.js PageHeader-JZIdgrhh.js Person-BXHL97ET.js RecentTeams-DjRe2Nit.js SandsIcon-ulZWpUzm.js SearchField-CwHiFxJ5.js SheetUtil-B325jFuZ.js SolidToggleButtonGroup-ojWqnO_l.js SortByButton-BbGtFx-f.js StarDisplay-BJ34JeDV.js SubstatMultiAutocomplete-EUS8CmYF.js Switch-DIZoj5ay.js SwitchBase-Df_HcL1T.js SyncRounded-Dk1Psltw.js Tabs-DFDPdhX0.js TcBuildGear-BUqGPn0P.js TeamCard-BOTkiFyi.js TeamDelModal-DHCVyZtb.js TeamLinkImport-DB2MToio.js TextField-C2opOPnW.js ToggleButtonGroup-CJcwOq6a.js Trans-Bdi_uOJo.js Upload-CLXe-bJS.js Upload-xRQJkKKw.js WeaponDetails-B8PWjLVK.js WeaponEditor-DwLxkYe2.js WeaponRarityToggle-CEC-WpGq.js WeaponTile--8sbEK6Q.js WeaponTrans-CTTbojEU.js WearerButton-BTZQXg8N.js _virtual_changelog-page-1-7CdntEQV.js _virtual_changelog-page-10-BVkHCGq8.js _virtual_changelog-page-11-CjX7wYaj.js _virtual_changelog-page-12-DNuhD-Lt.js _virtual_changelog-page-13-_wIHjELa.js _virtual_changelog-page-14-BOg66Bv4.js _virtual_changelog-page-15-DNSqeO1K.js _virtual_changelog-page-16-IHjmuhht.js _virtual_changelog-page-17-BP2UXjsD.js _virtual_changelog-page-18-C-G--s0-.js _virtual_changelog-page-19-0VbqHNge.js _virtual_changelog-page-2-0Sx5VAsr.js _virtual_changelog-page-20-D7E7fqNh.js _virtual_changelog-page-21-BpNaK_hi.js _virtual_changelog-page-22-DBN0-jHu.js _virtual_changelog-page-23-Bg14Wijl.js _virtual_changelog-page-24-evikGd9m.js _virtual_changelog-page-25-Bu03lQOt.js _virtual_changelog-page-26-CnccrzKq.js _virtual_changelog-page-27-BSAxWl1V.js _virtual_changelog-page-28-DC6KJGN8.js _virtual_changelog-page-29-Cam4RUc7.js _virtual_changelog-page-3-BkS_66FO.js _virtual_changelog-page-30-DsbQHzRS.js _virtual_changelog-page-4-Dix9hi05.js _virtual_changelog-page-5-Bh1POSJB.js _virtual_changelog-page-6-BgWzwrB8.js _virtual_changelog-page-7-DZiOSXa2.js _virtual_changelog-page-8-Dmd2cWEK.js _virtual_changelog-page-9-CIFx-1mL.js allStats-05avHT-w.js app-core-pSK9HLr9.js assets-BjL1ejHk.js assumedRotation-CWmL2tBU.js buildTcData-Ri0ioPuj.js characterNameSearchFields-DEGQHi5U.js connection-CabITSYO.js currentDps-DFyEUlUu.js enkaShowcase-N5B0yzQ6.js feedbackSend-VpzzhxR2.js itemTile-B2ysljl-.js memberNames-yg115vTZ.js members-DFT3RHj-.js possible-a-tu3UyB.js removeCharacter-D_l5P3i9.js rolldown-runtime-C0FnF6B9.js rotationReplay-CDx1aUyb.js src-B4NAAYoq.js src-BNg226I1.js src-BSpI1lF2.js src-BWKujKoy.js src-BdC2emuH.js src-C7xFKzlR.js src-CIKqtaGR.js src-CqJBZP4I.js src-Cxibhf0p.js src-DDh_VZgr.js src-DTNc7Z-b.js src-dghoex7L.js src-yEC28Vsv.js statName-CCT7DgE3.js statPercent-UP07AVyq.js steadyWorker-m1HV-i7Q.js store-CoJfxuGR.js teamLink-DNfBMBrg.js teamLinkApply-CcmLe0W_.js useBoolState-Bpl9RijS.js useDataEntryBase-i7vscS8a.js useDataManagerBase-hpluQsy_.js useMoveMembers-DPL9vYE3.js useTeam-DdOJsqtl.js vendor-C9MBZAY7.js BackgroundWorker-CYrBKQaj.js app-core-DS9xVylJ.css index-DvaXmMGR.css kqmBuild.worker-C8AAhn9X.js kqmReplay.worker-ic2CxsIF.js kqmRun.worker-nxvKYGRw.js optimizeTcWorker-BLqx4i8S.js rotationClimb.worker-DZ8lRadJ.js rotationSearch.worker-BVGxSQG4.js sensitivity.worker-DaI-yt56.js teamOpt.worker-D9BRmSvE.js tesseract-core-lstm.wasm-CceGgixN.js tesseract-core-simd-lstm.wasm-BBKIQPud.js worker-CStSne7_.js worker.min-BBm1duom.js workers-evaluate-C6Ygzj6l.js workers-kqm-DMOOOUiC.js workers-kqmBuildSent-BgZpAEp2.js workers-kqmTriedRun-D9CzM4cL.js workers-optimizeTc-BwB3Tpx-.js workers-preprocess-CX09Tf-u.js workers-rolldown-runtime-DK3Fl9T5.js workers-rotationFirst-gyISoAvv.js workers-runTeam-Dc3Zi0PD.js workers-search-BuuWV0ik.js workers-sensitivityJobs-DNwo2YYy.js workers-src-dzu3TyjR.js workers-src-e3bXZ5Ym.js workers-workerError-DSUjTIf1.js workers-writerJobs-C6zb3-Oe.js writer.worker-DxDCqcG5.js'.split(' '))
const TEXTS = 'd2bbd21e28'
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
