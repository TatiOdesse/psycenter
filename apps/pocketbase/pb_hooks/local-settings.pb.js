/// <reference path="../pb_data/types.d.ts" />
// Local settings only; the hosted environment retains its platform configuration.
onBootstrap((e) => {
    e.next()
    if ($os.getenv("PSYCENTER_LOCAL") !== "1") return
    const settings = e.app.settings()
    settings.meta.appName = "PSYcenter (local)"
    settings.meta.appURL = "http://127.0.0.1:8090"
    settings.meta.hideControls = false
    settings.trustedProxy.headers = []
    e.app.save(settings)
})
