import { useState } from 'react'
import { LiquidIntelligenceHero } from './components/ui/liquid-intelligence-hero.jsx'
import { CrowdCanvas } from './components/CrowdCanvas.jsx'
import { links } from './config/links.js'
import { LinkCard } from './components/LinkCard.jsx'
import { Profile } from './components/Profile.jsx'
import './App.css'

function PersonalBrand() {
  return (
    <>
      <span className="personal-brand-mark">AK</span>
      <span className="personal-brand-name">ABDUL <span>KHEEYAN</span></span>
    </>
  )
}

function App() {
  const [palette, setPalette] = useState('light')

  return (
    <main className="personal-site" id="top" data-palette={palette}>
      <LiquidIntelligenceHero
        brand={<PersonalBrand />}
        onPaletteChange={setPalette}
        title="Abdul"
        emphasis="Kheeyan"
        description="Software Engineer | AI Full Stack Developer"
        details="I'm a tech enthusiast who loves building thoughtful, responsive websites and exploring new technologies. I enjoy turning ideas into clear, useful digital experiences."
        adaptive
        speed={1}
        liquidLettering
        showFinishes
        theme="light"
      />

      <section className="profile-rail" aria-label="Profile details">
        <Profile />
      </section>

      <section className="links-section" id="links" aria-labelledby="links-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow section-eyebrow"><span className="eyebrow-line" /> FIND ME ELSEWHERE</p>
            <h2 id="links-title">Open a new <span>window.</span></h2>
          </div>
          <p className="section-aside">A few places where I build,<br />share, and stay in touch.</p>
        </div>

        <div className="links-grid">
          {links.map((link, index) => (
            <LinkCard key={link.title} link={link} index={index} />
          ))}
        </div>
      </section>

      <footer className="footer" aria-label="Animated crowd illustration">
        <div className="footer-crowd">
          <CrowdCanvas
            src="https://cdn.21st.dev/assets/localized/abdb8990a7bef8c2f5af3e45f0a3c969c4b0603fba8be92e81347de4ea4e1ed7.png"
            maxPeeps={30}
          />
        </div>
      </footer>
    </main>
  )
}

export default App
