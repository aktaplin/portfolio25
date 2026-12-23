import '../App.css'
import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import AnalyticsPageView from '../components/AnalyticsPageView'
import ScrollManager from '../components/ScrollManager'
import { SITE_BASE } from '../siteUrls'
import { isEngagementHidden } from './engagements'
import VerizonCaseStudy from './VerizonCaseStudy'
import WexCaseStudy from './WexCaseStudy'

function GoToHomepage() {
  useEffect(() => { window.location.replace(SITE_BASE) }, [])
  return null
}

export default function CaseStudiesApp() {
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <ScrollManager />
      <AnalyticsPageView />
      <Routes>
        <Route path="/innovation-transformation-WEX/" element={<WexCaseStudy />} />
        <Route
          path="/leadership-case-study/"
          element={isEngagementHidden('verizon') ? <GoToHomepage /> : <VerizonCaseStudy />}
        />
        <Route path="*" element={<GoToHomepage />} />
      </Routes>
    </Router>
  )
}
