// Addresses on the site's domain, shared by both builds. server/site.conf puts the
// password on caseStudiesBase, so change them together.
export const siteBase = '/'
export const caseStudiesBase = '/case-studies/'

export const define = { __SITE_BASE__: JSON.stringify(siteBase) }
