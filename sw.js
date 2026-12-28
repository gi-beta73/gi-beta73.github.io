/* Stellar Optimizer service worker — makes repeat visits load from the browser cache.
 * - files that never change (content-hashed names, or `?v=<content hash>`): cache-first, in a cache
 *   that outlives the deploys
 * - other same-origin GET files: stale-while-revalidate
 * - page navigations (index.html): network-first, fall back to the cache after 2s / offline
 */
// Named after the build (stamped at build time): each deploy is a new worker. It waits while pages
// are open, and takes over when one asks for it (the update notice's Reload, which then reloads
// that page) or once they are all closed. It never reloads a page.
const CACHE = 'go-cache-my6lmuzw'
const PREFIX = 'go-cache-'
/** The files that never change, of any build: what a deploy left as it was is not fetched again */
const FILES = 'go-files'
/** This build's scripts and styles, and its texts' version (stamped at build time) */
const CODE = new Set('index-BApQV0D0.js AddArtInfo-9V7EmuIq.js Alert-IccNDST-.js ArtifactCard-9UIYAbVJ.js ArtifactSetTooltip-HL2_SWP9.js ArtifactSetTooltipTitle-Dsajhk3s.js ArtifactTooltip-Cx6yP_dK.js ArtifactTrans-DA4ZVc1Q.js Artifacts-OVsLYhjD.js BulkActionsMenu-DD631dn5.js CardContent-D_8x8jbU.js CardHeaderCustom-Cv7IrPuj.js ChangelogDialogContent-BLMy5tAQ.js CharIconSideElement-BWiYTKOM.js CharacterSelectionModal-Bwmdc9pA.js Characters-pU89tSg_.js Check-kr77HQpx.js CheckBoxOutlineBlank-IoqLXLBN.js CheckCircleRounded-54Myb4Dr.js Checkbox-jZPsi_zA.js Checkroom-CiPxf5IJ.js Chip-D-ld-Uif.js CircularProgress-CNcd6a4h.js Close-C6miL11T.js ContentCopy-VctU9CDF.js ContentCopyRounded-BL1TDKWo.js DatabaseCard-BcQQwTdE.js DeleteForever-CAmqiZ4I.js DocumentDisplay-CNKkWZ9M.js Download-Di1dSYx7.js DropdownButton-Bo-GQdPk.js ElementToggle-ClcnxaFQ.js EnkaImportDialog-D3AIWfPi.js ErrorFallback-CkfBU0tF.js ExpandMoreRounded-BfBSoawD.js FeedbackPanel-CRTZ-tGS.js FieldDisplay-CHhq5_8U.js Fold-CaajOpd4.js FormControlLabel-BioEqdbD.js GearCard-Cb0RsXPI.js GroupAddRounded-CesXbK5P.js HomeTileArt-C9Ff6q0x.js ImgIcon-DKvIuLvQ.js InfoDisplay-CgcHTYML.js InfoOutlined-DMF56dhM.js InfoTooltip-hNdjVWMn.js InputBase-Bm4cef-c.js LinearProgress-CjJNJpyO.js MemberArt-Ctum0Jnq.js ModalWrapper-yzYqMF_2.js NumberInputLazy-B-dj4Y5S.js OpenInNew-Di_vMXuR.js PageHeader-DXQ3EfaC.js Person-CZ9-bKYT.js RecentTeams-Dl3dLx7g.js SandsIcon-1poDkZat.js SearchField-DhH628Kg.js SheetUtil-C408c9yk.js SolidToggleButtonGroup-BLoPv8zF.js SortByButton-Ct0gKRwI.js StarDisplay-BGsWCVBr.js SubstatMultiAutocomplete-DL3HCA0j.js SwitchBase-Coi5BKqO.js Tabs-CkTk-Zhn.js TcBuildGear-lsY1uijc.js TeamCard-DM1QNjG5.js TeamDelModal-Cx8dWZUg.js TeamLinkImport-C4nbMfIU.js TextField-Cv0LtV-m.js ToggleButtonGroup-DmY2Plmh.js Trans-CZw1_uQF.js Upload-CKuG7_Hs.js Upload-D4LiQFXZ.js WeaponDetails-ChF-ovaP.js WeaponEditor-gyJSOY7n.js WeaponRarityToggle-D1Y0pXw8.js WeaponTile-CZdu2BBn.js WeaponTrans-qwCDIhVT.js WearerButton-KKAjD-NQ.js _virtual_changelog-page-1-DWOZ6X1n.js _virtual_changelog-page-10-DRjtzUsc.js _virtual_changelog-page-11-CiqtvEKz.js _virtual_changelog-page-12-FU3oNOTT.js _virtual_changelog-page-13-Bfm_TXCI.js _virtual_changelog-page-14-jd_mWE2m.js _virtual_changelog-page-15-CC_dj8FF.js _virtual_changelog-page-16-DQXtWyfM.js _virtual_changelog-page-17-Cxt9h6AW.js _virtual_changelog-page-18-D3zuCZRE.js _virtual_changelog-page-19-DCW6lr59.js _virtual_changelog-page-2-BDf7vFJ_.js _virtual_changelog-page-20-CcKy72Ko.js _virtual_changelog-page-21-BHE1UO6g.js _virtual_changelog-page-22-B_kpimw6.js _virtual_changelog-page-23-D1CwrmWg.js _virtual_changelog-page-24-BOtR2vlE.js _virtual_changelog-page-25-TwghtnVT.js _virtual_changelog-page-3-Crrjxc3m.js _virtual_changelog-page-4-BQg_mfNW.js _virtual_changelog-page-5-2neRGpQV.js _virtual_changelog-page-6-CGGBhHnc.js _virtual_changelog-page-7-C3EZ0cGC.js _virtual_changelog-page-8-okAEgn-4.js _virtual_changelog-page-9-Bc-jIAME.js allStats-CwMbzArg.js app-core-AVV7_gdj.js assets-BjL1ejHk.js assumedRotation-Btnolpsh.js buildTcData-BUwe71qC.js characterNameSearchFields-clOoyEj4.js currentDps-N0iDABV0.js enkaShowcase-0iE67sZy.js feedbackSend-BaiICtiX.js itemTile-DlJ-_yR8.js memberNames-CIkUE1tf.js members-CGBoiv-g.js removeCharacter-D_l5P3i9.js rolldown-runtime-C0FnF6B9.js rotationReplay-CC0Ns69g.js src-BCntHkiX.js src-Bv7Od_RZ.js src-CEFqCCRP.js src-CasnXfTI.js src-CaxMKFjl.js src-Chwke32_.js src-D2LzI3zQ.js src-DsGLu_Uo.js src-M5sAU_k6.js src-kDK_VVAV.js src-pvrp43_x.js src-yEC28Vsv.js statName-D8OQ1M12.js statPercent-48n6spom.js teamLink-BfTLcCRK.js teamLinkApply-nQjMO5eq.js useBoolState-CvimHC3N.js useDataEntryBase-42IfCw7t.js useDataManagerBase-D6oOicvs.js useMoveMembers-DYnluzky.js useTeam-BATu71g7.js vendor-BvkZigWk.js BackgroundWorker-BIG7C8tB.js app-core-DS9xVylJ.css index-DvaXmMGR.css kqmBuild.worker-DL8fhZNz.js kqmReplay.worker-DO3_f18_.js kqmRun.worker-Cv0KJH8W.js optimizeTcWorker-y3XPpLDP.js rotationClimb.worker-Dppa6JE4.js rotationSearch.worker-BBVriIuh.js sensitivity.worker-Daf9yW6J.js teamOpt.worker-_1MHsOle.js worker-DxUxxAbK.js writer.worker-CpUoGXPP.js'.split(' '))
const TEXTS = '2889cff20a'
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

/** Store a copy of a complete (200) response, stamped with the time it was cached. */
async function store(cache, req, res, stamps) {
  if (res.status !== 200 || res.type !== 'basic') return // skip e.g. 206 range responses
  // (a page sent in a script's or a text's place would stay)
  const isPage = res.headers.get('content-type')?.includes('text/html')
  if (isPage && req.mode !== 'navigate') return
  const headers = new Headers(res.headers)
  headers.set(CACHED_AT, String(Date.now()))
  for (const name in stamps) headers.set(name, stamps[name])
  const body = await res.blob()
  await cache.put(
    req,
    new Response(body, { status: 200, statusText: res.statusText, headers })
  )
}

/**
 * Fetch from the network; a copy is stored in the cache in the background.
 * `event.waitUntil` is registered while the response is still pending, as required.
 */
function fetchAndStore(cache, req, event, request = fetch(req), stamps = {}) {
  let stored = Promise.resolve()
  const response = request.then((res) => {
    stored = store(cache, req, res.clone(), stamps)
    return res
  })
  event.waitUntil(response.then(() => stored).catch(() => undefined))
  return response
}

/** Asked for once more when it fails: a page that misses one of its scripts doesn't start */
const fetchTwice = (req) => fetch(req).catch(() => fetch(req))

async function cacheFirst(req, event) {
  let files
  let hit
  try {
    files = await caches.open(FILES)
    // (or in the cache of an earlier build, not moved yet: see `tidy`)
    hit = (await files.match(req)) ?? (await caches.match(req))
  } catch {
    return fetchTwice(req)
  }
  if (!hit) return fetchAndStore(files, req, event, fetchTwice(req))
  // A text fetched while a deploy was being published may be the one before, under the new version:
  // asked for once more, at its second use
  if (isText(new URL(req.url)) && !hit.headers.has(CHECKED)) {
    const again = fetch(req, { cache: 'no-cache' })
    fetchAndStore(files, req, event, again, { [CHECKED]: '1' }).catch(() => {})
  }
  return hit
}

async function staleWhileRevalidate(req, event) {
  const cache = await caches.open(CACHE)
  const hit = await cache.match(req)
  const update = fetchAndStore(cache, req, event)
  return hit ?? update
}

async function networkFirst(req, event) {
  const cache = await caches.open(CACHE)
  const cached = async () =>
    // (none of this build yet: the page an earlier build's worker stored)
    (await cache.match(req)) ?? (await caches.match(req))
  const preloaded = Promise.resolve(event.preloadResponse)
  const network = fetchAndStore(
    cache,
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
  if (req.mode === 'navigate') {
    event.respondWith(networkFirst(req, event))
  } else if (neverChanges(url)) {
    event.respondWith(cacheFirst(req, event))
  } else {
    event.respondWith(staleWhileRevalidate(req, event))
  }
})
