import './About.css'
import headerImg from '@/assets/img/misc/team-header.webp'
import { aboutFeatures, aboutOffers, teamMembers } from '@/data/siteContent'
import PageHeader from '@/components/ui/PageHeader'
import Seo from '@/components/ui/Seo'

const SOCIALS = ['fab fa-facebook-f', 'fab fa-twitter', 'fab fa-linkedin-in', 'fab fa-google-plus-g']

export default function AboutPage() {
  return (
    <>
      <Seo title="About Us Fashion Store" description="Learn about Fashion Store and our mission to bring you the best styles." />
      <PageHeader image={headerImg} />

      <div className="services-container py-5">
        <section className="team-section py-5">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="fw-bold">MEET THE <span className="text-brand">TEAM</span></h2>
            </div>
            <div className="row g-4 justify-content-center">
              {teamMembers.map((member) => (
                <div key={member.name} className="col-md-4">
                  <div className="team-card">
                    <div className="team-img-wrapper">
                      <img src={member.image} alt={member.name} className="img-fluid" />
                      <div className="team-info-box shadow-sm">
                        <h5 className="fw-bold mb-1">{member.name}</h5>
                        <p className="text-muted small mb-3">{member.role}</p>
                        <div className="team-socials">
                          {SOCIALS.map((icon) => (
                            <a key={icon} href="#team" aria-label={`${member.name} on social media`}><i className={icon} aria-hidden="true" /></a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="features-section py-5 position-relative overflow-hidden">
          <div className="features-bg-overlay" />
          <div className="container position-relative z-2 py-5">
            <div className="row g-5">
              {[aboutFeatures.slice(0, 3), aboutFeatures.slice(3)].map((column, columnIndex) => (
                <div className="col-lg-6" key={columnIndex}>
                  <div className="row g-4">
                    {column.map((feature, index) => (
                      <div className={`col-12 feature-item d-flex align-items-start ${index > 0 ? 'mt-5' : ''}`} key={feature.title}>
                        <div className="feature-icon me-3 mt-1">
                          <i className={`${feature.icon} text-orange fs-3`} aria-hidden="true" />
                        </div>
                        <div>
                          <h4 className="text-white fw-bold h5">{feature.title}</h4>
                          <p className="text-light opacity-75 small">{feature.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="container">
          <div className="services-header text-center mb-5">
            <h2 className="main-title fw-bold">WHAT WE <span className="highlight text-brand">OFFER</span></h2>
          </div>
          <div className="row g-4 justify-content-center">
            {aboutOffers.map((offer) => (
              <div className="col-lg-6" key={offer.title}>
                <div className="card h-100 border-0 shadow-sm">
                  <div className="row g-0 align-items-center h-100">
                    <div className="col-md-4 d-flex justify-content-center align-items-center p-3">
                      <div style={{ width: '50px', height: '50px', color: '#ff7b00' }}>{offer.icon}</div>
                    </div>
                    <div className="col-md-8">
                      <div className="card-body">
                        <h5 className="card-title fw-bold m-0">{offer.title}</h5>
                        <p className="card-text text-muted small mt-2">{offer.text}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
