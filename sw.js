/* Stellar Optimizer service worker — makes repeat visits load from the browser cache.
 * - files that never change (content-hashed names, or `?v=<content hash>`): cache-first, in a cache
 *   that outlives the deploys
 * - other same-origin GET files: stale-while-revalidate
 * - page navigations (index.html): network-first, fall back to the cache after 2s / offline
 */
// Named after the build (stamped at build time): each deploy is a new worker. It waits while pages
// are open, and takes over when one asks for it (the update notice's Reload, which then reloads
// that page) or once they are all closed. It never reloads a page.
const CACHE = 'go-cache-myaef0d2'
const PREFIX = 'go-cache-'
/** The files that never change, of any build: what a deploy left as it was is not fetched again */
const FILES = 'go-files'
/** This build's scripts and styles, and its texts' version (stamped at build time) */
const CODE = new Set('index-DqLhyBTo.js AddArtInfo-C4s6sCfC.js Alert-Bi9XJQYN.js ArtifactCard-pYb9SKAT.js ArtifactSetTooltip-BawsS5P4.js ArtifactSetTooltipTitle-a-EymXoM.js ArtifactTooltip-BpRyySMF.js ArtifactTrans-5Y4-YNJd.js Artifacts-CHNhYNyp.js BulkActionsMenu-CcN6-izP.js CardContent-CU4M5lyI.js CardHeaderCustom-Bg61MJEQ.js ChangelogDialogContent-DyC4G0IU.js CharIconSideElement-D2kPlhaC.js CharacterSelectionModal-HrdU-ArR.js Characters-L6ZrHUAb.js Check-D-MZKHqr.js CheckCircleRounded-CHsvrlAP.js Checkbox-CDGitdoi.js Checkroom-Dz6RbD8v.js Chip-CJN7UqnF.js CircularProgress-DNIQ_3pJ.js Close-BErjDt8s.js ContentCopy-BSKOkWvf.js ContentCopyRounded-CAhAyBYm.js DatabaseCard-fdeyyHFb.js DeleteForever-pzoAAnXr.js DeleteOutlineRounded-4OlazcsD.js DocumentDisplay-CWK4bXsB.js Download-Byv6qQLC.js DropdownButton-pxlD46uV.js ElementToggle-DouupYBd.js EnkaImportDialog-WX5qh0aO.js ErrorFallback-mjTgzTW9.js ExpandMoreRounded-iS-ycfZQ.js FeedbackPanel-ByvhMQL0.js FieldDisplay-BZB7KZs2.js Fold-CJYsakup.js FormControlLabel-toiR9eJT.js GearCard-bu60SWPS.js GroupAddRounded-D2xCN5B7.js HomeTileArt-8AomV7i9.js ImgIcon-Du10zDGs.js InfoDisplay-De_PiF2_.js InfoOutlined-lDHXTHpc.js InfoTooltip-Br3OePjp.js InputBase-CXBvUr7X.js LinearProgress-HKaVpdnV.js MemberArt-CDlGdAII.js ModalWrapper-BCisF3Ze.js NumberInputLazy-CokUECLF.js OpenInNew-B1uZFPRb.js PageHeader-JZIdgrhh.js Person-BdICuLWI.js RecentTeams-DU0XawRW.js SandsIcon-zP06LzTY.js SearchField-CComkHxZ.js SheetUtil-DbfSLKHK.js SolidToggleButtonGroup-8R66SZu6.js SortByButton-BqZRw1FJ.js StarDisplay-_KKL5bBB.js SubstatMultiAutocomplete-BIGGM7m6.js Switch-D3URVuR2.js SwitchBase-BYLHfJsk.js SyncRounded-D_fqJU5d.js Tabs-BMqNGFbo.js TcBuildGear-m2JvXAAq.js TeamCard-Di0OySrs.js TeamDelModal-DafviXNV.js TeamLinkImport-Dh_0AO5u.js TextField-MkgCTRJU.js ToggleButtonGroup-C6OxvPXX.js Trans-BzDEBxnt.js Upload-BxFngSqw.js Upload-CSsEPgfa.js WeaponDetails-DUev-8Em.js WeaponEditor-D5BCIgTt.js WeaponRarityToggle-COb3yabE.js WeaponTile-CG5KC_Eq.js WeaponTrans-CJ1i9YpN.js WearerButton-DdUGKsUx.js _virtual_changelog-page-1-rAlg413F.js _virtual_changelog-page-10-BeRi3dyU.js _virtual_changelog-page-11-3pxayidV.js _virtual_changelog-page-12-BNE9GAT-.js _virtual_changelog-page-13-C4qLbxmA.js _virtual_changelog-page-14-1vWYpcoT.js _virtual_changelog-page-15-DEnly2Ra.js _virtual_changelog-page-16-DsHYacSV.js _virtual_changelog-page-17-DXlmFChk.js _virtual_changelog-page-18-DVzT5-Pi.js _virtual_changelog-page-19-CKHuUppk.js _virtual_changelog-page-2-dbHulFUW.js _virtual_changelog-page-20-B9ys-hcw.js _virtual_changelog-page-21-Bm02TVS8.js _virtual_changelog-page-22-qdUSKyaR.js _virtual_changelog-page-23-PQT1_rZx.js _virtual_changelog-page-24-CmJ4I-BI.js _virtual_changelog-page-25-DMVV1Tjp.js _virtual_changelog-page-26-Cd9hh5ET.js _virtual_changelog-page-27-BH4EgKgb.js _virtual_changelog-page-28-BeI3mL97.js _virtual_changelog-page-29-BVZDQ22Q.js _virtual_changelog-page-3-G8vKBh9c.js _virtual_changelog-page-30-Cwbvok8k.js _virtual_changelog-page-31-BaPiOcqC.js _virtual_changelog-page-4-BukC3Bjc.js _virtual_changelog-page-5-CF6jVAdZ.js _virtual_changelog-page-6-Bx1F3O-o.js _virtual_changelog-page-7-De4Ay3VN.js _virtual_changelog-page-8-MDqSfe-V.js _virtual_changelog-page-9-P46Alr-8.js allStats-D-nd40xx.js app-core-Bw5KnFLZ.js assets-BjL1ejHk.js assumedRotation-DORYCq5i.js buildTcData-CBfHDcMC.js characterNameSearchFields-BcG_gsFv.js connection-DbQMYrx4.js currentDps-BVLhVgZK.js enkaShowcase-CKxQPcTZ.js feedbackSend-BPeKX-e9.js itemTile-uEpxZcOk.js memberNames-D0Uemd05.js members-Ch1OPFRd.js possible-DFvZFwvP.js removeCharacter-D_l5P3i9.js rolldown-runtime-C0FnF6B9.js rotationReplay-gYuVokpV.js src-BbFxHcU_.js src-BzqFs2Mm.js src-C3USSi1D.js src-CExowkc0.js src-DnAsh0Iv.js src-DxTqgOc4.js src-SUDxLvLl.js src-TdYcYd3g.js src-XWp_TPSD.js src-lTPMyJbo.js src-pLHlq9pN.js src-s4FPEFga.js src-yEC28Vsv.js statName-CbMydAGe.js statPercent-UP07AVyq.js steadyWorker-m1HV-i7Q.js store-CoJfxuGR.js teamLink-BKaKWEck.js teamLinkApply-C0M0VOJ6.js useBoolState-CJHJuMJX.js useDataEntryBase-D_14Nc7V.js useDataManagerBase-0asKk7sH.js useMoveMembers-D5Kd6Jkf.js useTeam-ZrV8-7BS.js vendor-Bthhag1w.js BackgroundWorker-CYrBKQaj.js app-core-DS9xVylJ.css index-DvaXmMGR.css kqmBuild.worker-BUOLXkiY.js kqmReplay.worker-B32J5tWb.js kqmRun.worker-Cl6Nwpl5.js optimizeTcWorker-BLqx4i8S.js rotationClimb.worker-D1bfWZay.js rotationSearch.worker-B81Tdgu2.js sensitivity.worker-syc0nS_k.js teamOpt.worker-Bft94fiC.js tesseract-core-lstm.wasm-CceGgixN.js tesseract-core-simd-lstm.wasm-BBKIQPud.js worker-CStSne7_.js worker.min-BBm1duom.js workers-evaluate-csFsIfyO.js workers-kqm-DiStlWfk.js workers-kqmBuildSent-DUSEEln8.js workers-kqmTriedRun-CNJizhzw.js workers-optimizeTc-BwB3Tpx-.js workers-preprocess-CX09Tf-u.js workers-rolldown-runtime-DK3Fl9T5.js workers-rotationFirst-BPGN6LEU.js workers-runTeam-D4NOR0DJ.js workers-search-BuuWV0ik.js workers-sensitivityJobs-DzHNvWJF.js workers-src-DFKnCDuX.js workers-src-dzu3TyjR.js workers-workerError-DSUjTIf1.js workers-writerJobs-BbSxACs4.js writer.worker-BkJ6asop.js'.split(' '))
const TEXTS = 'bef2cb0738'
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
