const path = window.location.pathname;
export const assetBase = /\/eclipse-legends\/?$/.test(path)
  ? path.endsWith('/')
    ? '../'
    : './'
  : import.meta.env.BASE_URL;
