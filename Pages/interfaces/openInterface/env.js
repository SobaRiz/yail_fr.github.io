// window.__vittaInterfaceSlug is set only by the Vittascience mobile app when
// running an interface downloaded on demand into a local cache instead of
// served from the real site root (see vitta-mobile/src/bridge/interface-downloader.ts) —
// unset everywhere else (the real site, and the mobile app's own bundled pages).
// CDN_PATH is the shared asset base; local interface pages use a relative base.
const _SITE_ROOT_PATH = typeof CDN_PATH !== 'undefined' && CDN_PATH
    ? CDN_PATH.replace(/\/$/, '')
    : '..';
const _IS_DOWNLOADED_INTERFACE = typeof window !== 'undefined' && window.__vittaInterfaceSlug;
const _PATH = _IS_DOWNLOADED_INTERFACE
    ? './openInterface'
    : `${_SITE_ROOT_PATH}/openInterface`;
const _SHARED_OPEN_INTERFACE_PATH = _IS_DOWNLOADED_INTERFACE
    ? `${typeof CDN_PATH !== 'undefined' ? CDN_PATH.replace(/\/$/, '') : ''}/openInterface`
    : _PATH;
const _SHARED_INTERFACES_PATH = _IS_DOWNLOADED_INTERFACE
    ? (typeof CDN_PATH !== 'undefined' ? CDN_PATH.replace(/\/$/, '') : '')
    : _SITE_ROOT_PATH;
const _PUBLIC_PATH = `${_SHARED_INTERFACES_PATH}/public`;

// Same-origin path for SVGs loaded in an <object> and read through contentDocument
// (the board of the simulator), which is null for a cross-origin document, even with CORS.
const _SAME_ORIGIN_PATH = _IS_DOWNLOADED_INTERFACE ? './openInterface' : '../openInterface';
