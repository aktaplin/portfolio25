import { engagements } from '../content/profile'
import verizonLogo from '../assets/logos/verizon.svg'
import playBanner from './img/+playBanner.png'

// Engagements that must not appear on the public homepage, in the same format as
// `engagements` in profile.js. Their pages are not reachable either. To publish
// one, move its entry to profile.js and its card image to src/assets/img/.
export const hiddenEngagements = [
  {
    key: 'verizon',
    href: '/leadership-case-study/',
    client: 'Verizon',
    title: '+play',
    summary: 'A story of leadership',
    year: '2022–2024',
    sector: 'Telecom',
    span: '5 months',
    team: '6 designers',
    mandate: 'New product launch',
    outcome: 'Full-scale redesign of MVP',
    locked: true,
    art: { logo: verizonLogo, logoAlt: 'Verizon', banner: playBanner, bannerAlt: 'Verizon +play interface' }
  }
]

export function engagementByKey(key) {
  return [...engagements, ...hiddenEngagements].find((e) => e.key === key) || null
}

export function isEngagementHidden(key) {
  return hiddenEngagements.some((e) => e.key === key)
}
