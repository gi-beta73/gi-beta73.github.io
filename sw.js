/* Stellar Optimizer service worker — makes repeat visits load from the browser cache.
 * - files that never change (content-hashed names, or `?v=<content hash>`): cache-first, in a cache
 *   that outlives the deploys
 * - other same-origin GET files: stale-while-revalidate
 * - page navigations (index.html): network-first, fall back to the cache after 2s / offline
 */
// Named after the build (stamped at build time): each deploy is a new worker. It waits while pages
// are open, and takes over when one asks for it (the update notice's Reload, which then reloads
// that page) or once they are all closed. It never reloads a page.
const CACHE = 'go-cache-myeiub7m'
const PREFIX = 'go-cache-'
/** The files that never change, of any build: what a deploy left as it was is not fetched again */
const FILES = 'go-files'
/** This build's scripts and styles, and its texts' version (stamped at build time) */
const CODE = new Set('calculator-BYCKbSiQ.js index-C-Kw4iOC.js AddArtInfo-Dc-iw-QC.js AddRounded-ClXaT5qy.js Alert-C6GYDDky.js ArtifactCard-C--B_2i-.js ArtifactSetTooltip-CmZVNYEg.js ArtifactSetTooltipTitle-BFNQW7ZD.js ArtifactTooltip-CEO9WL_Z.js ArtifactTrans-DCDte75g.js Artifacts-FbAtYFom.js BulkActionsMenu-B_hw1eOY.js CardContent-DjkCIwtm.js CardHeaderCustom-DaOPJHuq.js ChangelogDialogContent-Bt7LLLmc.js CharIconSideElement-wSUiQxib.js CharacterSelectionModal-Ic6Gelgc.js Characters-DzRu7wd8.js Check-CfOvpUbG.js CheckCircleRounded-Bo8Qfe-3.js Checkbox-TPGA50WT.js Checkroom-B7FeOYPq.js Chip-DasW-FRH.js CircularProgress-To9hz5lR.js Close-h76rJC4m.js CodeBlock-Um823d4V.js ContentCopy-DXvGragJ.js ContentCopyRounded-nv732x3W.js DatabaseCard-L3Rk01zi.js DeleteForever-CnusKDKh.js DeleteOutlineRounded-BrQvABg_.js DocumentDisplay-CX8cjSWh.js Download-DhvQ7bk0.js DropdownButton-B5rYjmdX.js ElementToggle-DjeUjiqR.js EnkaImportDialog-DD7HYfuN.js ErrorFallback-PzCsp1TQ.js ExpandMoreRounded-Bg2Ze8W1.js FeedbackPanel-vDvbPsUQ.js FieldDisplay-Bv3vUoEP.js Fold-595Vcpdd.js FormControlLabel-DDH5MDzW.js GearCard-BV_qofLg.js GroupAddRounded-CSnLmNxT.js HomeTileArt-CeWuOSdD.js ImgIcon-Cp-aNkCk.js InfoDisplay-BxUbkY-C.js InfoOutlined-CuKsj-dE.js InfoTooltip-BC0gDBG-.js InputBase-Bs4p7GuZ.js KeyboardArrowDownRounded-rvRBdlsb.js LinearProgress-63KfrSre.js MemberArt-B28cRlM_.js ModalWrapper-GAILd-Wq.js NumberInputLazy-CQ1izBIO.js OpenInNew-D02llQhG.js PageHeader-CTtTcL_0.js Person-rX6qyflR.js RecentTeams-CjyXsI4e.js ReplayRounded-CPqnHZnS.js SandsIcon-viiZ5PnN.js SearchField-Bjg_GpEn.js SheetUtil-Bpa1yPw9.js SolidToggleButtonGroup-ojWqnO_l.js SortByButton-DpOaEHDu.js StarDisplay-DdWSP5-b.js SubstatMultiAutocomplete-CZx7rZPy.js Switch-kZYVQThK.js SwitchBase-7rQCkHxQ.js SyncRounded-s9vqs5gL.js Tabs-BmX1ag-b.js TcBuildGear-CB2plv8T.js TeamCard-D34kV63Q.js TeamDelModal-XLy2iwgT.js TeamLinkImport-DY09fhgE.js TextField-CS0HNbY7.js ToggleButtonGroup-ClVrHWxC.js Trans-C1hsG-Gc.js Upload-BL2YyoUm.js Upload-BeLb27fZ.js WeaponDetails-C52EcHQd.js WeaponEditor-DvKqxlDJ.js WeaponRarityToggle-D6OVyfAH.js WeaponTile-BCBWr8PU.js WeaponTrans-D2ns5DDX.js WearerButton-USmrEJ8S.js _virtual_changelog-page-1-DSu-rH4c.js _virtual_changelog-page-10-prIITMm0.js _virtual_changelog-page-11-BCJAvs-U.js _virtual_changelog-page-12-DkQ1nLNa.js _virtual_changelog-page-13-BSFXB5aN.js _virtual_changelog-page-14-C8SGp_Sh.js _virtual_changelog-page-15-ByN8vOVB.js _virtual_changelog-page-16-Ceo3mhoA.js _virtual_changelog-page-17-KL-4GpL4.js _virtual_changelog-page-18-DfQx62c8.js _virtual_changelog-page-19-BbT0O9q5.js _virtual_changelog-page-2-LhW7sdLs.js _virtual_changelog-page-20-CVSJcwgO.js _virtual_changelog-page-21-Cw-RYOW3.js _virtual_changelog-page-22-Dvz8QUx4.js _virtual_changelog-page-23-CkUYvcoo.js _virtual_changelog-page-24-WYYM8q9r.js _virtual_changelog-page-25-B5fau87I.js _virtual_changelog-page-26-DLk4w5kp.js _virtual_changelog-page-27-BQM_Xlih.js _virtual_changelog-page-28-gj6tLuvz.js _virtual_changelog-page-29-CXzJilDL.js _virtual_changelog-page-3-v9kEiTsh.js _virtual_changelog-page-30-DxgLlLU4.js _virtual_changelog-page-31-Ubr82iUL.js _virtual_changelog-page-32-D5E8qvcG.js _virtual_changelog-page-33-DwZUAqYx.js _virtual_changelog-page-34-Cb_os8X_.js _virtual_changelog-page-35-akVrnyA_.js _virtual_changelog-page-36-D0ep1ayh.js _virtual_changelog-page-4-3_gbMzEP.js _virtual_changelog-page-5-BbsCIb0b.js _virtual_changelog-page-6-TdAcL0i_.js _virtual_changelog-page-7-VxD4Ij8p.js _virtual_changelog-page-8-DqtpqE0B.js _virtual_changelog-page-9-sK8UglTQ.js allStats-YxxJgy7u.js app-core-CbvkiYph.js artifacts-CuS3eNKh.js assets-BjL1ejHk.js assumedRotation-CzzXWiJL.js buildTcData-CCktQbKy.js calculatorSettings-x-wfzbSh.js charData-DaOBtUzJ.js characterNameSearchFields-B6DxmO9C.js characters-BHRYVjin.js connection-BNP224y8.js create-xUKUCGF7.js currentDps-KQvutTSu.js enkaShowcase-DOEHK3_u.js feedbackSend-BC7hU_9n.js format-DNXBKBGz.js itemTile-Cw_mRgDs.js makeLink-COeT9HSQ.js memberNames-CcP0cet9.js members-C0aB-b56.js pageAgent-CNNyDfNN.js possible-DIGJbpcC.js read-Cr8N5faQ.js removeCharacter-D_l5P3i9.js rightToLeftStyles-BC6QXEkQ.js rolldown-runtime-C0FnF6B9.js rotationReplay-Bd-odaj2.js src-0hs8WGjw.js src-8Ky4-Hi4.js src-BhHcgsrN.js src-BkPBXddO.js src-C73k2QML.js src-CFY4qhUE.js src-CL8SLutH.js src-CjQkCf6G.js src-DBtFgZP2.js src-DOVXX48j.js src-Dg9uku6m.js src-pvTafXym.js src-q1kXl1r7.js src-yEC28Vsv.js statName-B9mY7306.js statPercent-UP07AVyq.js steadyWorker-ADvR2U5u.js store-B0Tz7PWv.js teamLinkApply-DpMz8kfK.js useBoolState-BtQB-b09.js useDataEntryBase-SGox3RT-.js useDataManagerBase-NieSapq8.js useMoveMembers-CLrjgGMN.js useTeam-DInqNgM7.js utils-BRuAlXw4.js vendor-z6RT76Af.js writtenRotation-bwt_Gthu.js BackgroundWorker-DWcP0-5p.js agent.worker-BLRCWu0e.js app-core-DS9xVylJ.css index-BUFjllNw.css kqmBuild.worker-BpeCcoXc.js kqmReplay.worker-Ci08rkzo.js kqmRun.worker-DGQ672zu.js optimizeTcWorker-CvepiI9E.js rotationClimb.worker-CT1uABVD.js rotationSearch.worker-Duo0yTcB.js sensitivity.worker-DtVX3D0Y.js teamOpt.worker-BFpFzE2E.js tesseract-core-lstm.wasm-CceGgixN.js tesseract-core-simd-lstm.wasm-BBKIQPud.js worker-BU05YZYv.js worker.min-BBm1duom.js workers-evaluate-NzcxyFP9.js workers-kqm-B65Z7QsO.js workers-kqmBuildSent-DqR7itGH.js workers-kqmTriedRun-DpSwxnYm.js workers-optimizeTc-B1Z3HSiB.js workers-preprocess-DL-JbyeX.js workers-rolldown-runtime-DK3Fl9T5.js workers-rotationClimbJobs-Cx04MXhb.js workers-rotationFirst-sul2D1f3.js workers-rotationSearchScore-fnhm7XCh.js workers-runTeam-CSJIvR9V.js workers-search-I2a2_aOT.js workers-sensitivityJobs-BzMdiuis.js workers-src-D6AR7m5u.js workers-src-zxnFcRKI.js workers-workerError-DSUjTIf1.js workers-writerJobs-BT-5vgTz.js writer.worker-Db2v_0tO.js'.split(' '))
const TEXTS = 'cecf7b8bf6'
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
