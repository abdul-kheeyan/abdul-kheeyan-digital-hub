import { MapPin } from 'lucide-react'

export function Profile() {
  return (
    <div className="profile">
      <div className="profile-avatar" aria-hidden="true">
        <span>AK</span>
        <i />
      </div>
      <div className="profile-details">
        <p className="profile-title">Software Engineer <span>|</span> AI Full Stack Developer</p>
        <p className="profile-description">
          Building digital experiences, exploring AI, and turning ideas into real products.
        </p>
        <div className="profile-meta">
          <span className="availability"><i /> Open to opportunities</span>
          <span className="profile-location"><MapPin size={12} /> India</span>
        </div>
      </div>
    </div>
  )
}
