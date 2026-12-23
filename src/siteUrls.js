// The homepage and the case studies are built separately and live at different
// addresses. __SITE_BASE__ is the homepage's, set in site.config.js.
export const SITE_BASE = __SITE_BASE__

export const CASE_STUDIES_BASE = `${SITE_BASE}case-studies/`

// `href` is an engagement's address inside the case studies folder.
export function caseStudyUrl(href) {
  return CASE_STUDIES_BASE + href.replace(/^\//, '')
}
