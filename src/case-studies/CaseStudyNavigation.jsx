import { useNavigate } from 'react-router-dom'
import { engagements } from '../content/profile'
import SectionHead from '../components/SectionHead'
import EngagementCard from '../components/EngagementCard'

// `currentCaseStudyKey` matches the engagement keys in profile.js and engagements.js
export default function CaseStudyNavigation({ currentCaseStudyKey }) {
  const navigate = useNavigate()

  const others = engagements.filter((e) => e.key !== currentCaseStudyKey)
  if (others.length === 0) return null

  return (
    <div className="case-study-navigation-section">
      <SectionHead label="More">Other engagements</SectionHead>
      <div className="engagements">
        {others.map((engagement) => (
          <EngagementCard
            key={engagement.key}
            engagement={engagement}
            compact
            onClick={() => navigate(engagement.href)}
          />
        ))}
      </div>
    </div>
  )
}
