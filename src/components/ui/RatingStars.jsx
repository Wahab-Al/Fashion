export default function RatingStars({ rating }) {
  if (!rating || rating <= 0) return null

  return (
    <>
      {Array.from({ length: 5 }, (_, index) => {
        const starNumber = index + 1
        const icon = starNumber <= rating
          ? 'bi-star-fill'
          : starNumber - 0.5 <= rating
            ? 'bi-star-half'
            : 'bi-star'
        return <i key={starNumber} className={`stars bi ${icon} text-warning`} aria-hidden="true" />
      })}
      <span className="text-warning stars">({rating})</span>
    </>
  )
}
