import './hero-carousel.css'
import { heroSideImage, heroSlides } from '@/data/siteContent'
import Seo from '@/components/ui/Seo'

export default function HeroCarousel() {
  return (
    <>
      <Seo title="Fashion Store" description="Shop the latest fashion trends — clothing, accessories, and more." />
      <div className="topHeader-bg">
        <div id="carouselExampleAutoplaying" className="carousel slide carousel-left-topHeader" data-bs-ride="carousel" aria-label="Featured collections">
          <div className="carousel-inner">
            {heroSlides.map((slide, index) => (
              <div className={`carousel-item${index === 0 ? ' active' : ''}`} key={slide.src}>
                <img src={slide.src} className="d-block w-100" alt={slide.alt} />
              </div>
            ))}
          </div>
        </div>
        <div className="top-header-bg-right">
          <img src={heroSideImage.src} className="top-header-bg-right-img" alt={heroSideImage.alt} />
        </div>
      </div>
    </>
  )
}
