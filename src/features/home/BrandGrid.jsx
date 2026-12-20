import './brand-grid.css'
import { brandGridImages } from '@/data/siteContent'

const CELL_CLASSES = [
  'first-most-bought',
  'second-most-bought',
  'third-most-bought',
  'fourth-most-bought',
  'fifth-most-bought',
]

export default function BrandGrid() {
  return (
    <div className="container-fluid d-none d-md-block bg-body-tertiary rounded rounded-5 p-3 mt-3 mt-md-5">
      <div className="container-fluid container-md most-bought m-auto mt-2 mt-md-4">
        <div className="title bg-body-secondary border-1 border-bottom border-end border-secondary rounded rounded-3 m-1 pe-1 pt-2 shadow text-center">
          <h4 className="mt-4 fs-5 fs-md-4">FLAT <span className="title-span">45% DISCOUNT</span> ON ALL THESE BRANDS</h4>
        </div>
        {brandGridImages.map((image, index) => (
          <div
            key={image.src}
            className={`${CELL_CLASSES[index]} border-1 border-bottom border-end border-secondary rounded rounded-3 m-1 pe-1 pb-1 shadow${index === 3 ? ' overflow-hidden ps-1' : ''}`}
          >
            <img className="w-100 h-100 rounded-1" src={image.src} alt={image.alt} />
          </div>
        ))}
      </div>
    </div>
  )
}
