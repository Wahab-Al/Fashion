import './categories.css'
import { categories } from '@/data/siteContent'

export default function Categories() {
  return (
    <div className="container-fluid">
      <h3 className="text-center">Our <span className="categories-title">Categories</span></h3>
      <div className="categories row justify-content-center align-items-center d-flex mt-4">
        {categories.map((category) => (
          <div className="col-4 col-md-3 col-lg-2 mb-2" key={category.name}>
            <img src={category.image} width={155} height={155} alt="" className="category-img" />
            <h6 className="category-h6">{category.name}</h6>
          </div>
        ))}
      </div>
    </div>
  )
}
