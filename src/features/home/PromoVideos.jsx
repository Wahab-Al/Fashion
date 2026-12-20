import './promo-videos.css'

const VIDEOS = [
  { src: '/promos/Passa.mp4', label: 'Passa fashion promo video' },
  { src: '/promos/Simo.mp4', label: 'Simo fashion promo video' },
]

export default function PromoVideos() {
  return (
    <div className="promo-videos p-4 m-2">
      <div className="row g-0 overflow-hidden rounded">
        {VIDEOS.map((video, index) => (
          <div className={index === 0 ? 'col-md-8 col-12' : 'col-md-4 col-12'} key={video.src}>
            <div className="ratio ratio-21x9 h-100">
              <video autoPlay muted loop playsInline preload="auto" className="object-fit-cover" aria-label={video.label}>
                <source src={video.src} type="video/mp4" />
              </video>
            </div>
          </div>
        ))}
      </div>
      <h2 className="promo-title">Style Without Limits</h2>
    </div>
  )
}
