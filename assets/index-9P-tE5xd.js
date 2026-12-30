(async () => {
  try {
    if (sessionStorage.getItem('go-start-reload')) return
    sessionStorage.setItem('go-start-reload', '1')
  } catch {
    return
  }
  try {
    // the old page, which the service worker shows when the connection is slow
    for (const name of await caches.keys())
      await (await caches.open(name)).delete(location.href.split('#')[0], { ignoreVary: true })
  } catch {}
  location.reload()
})()
