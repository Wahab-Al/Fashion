import './shop-with-us.css'
import { shopWithUsItems } from '@/data/siteContent'

export default function ShopWithUs() {
  return (
    <div className="container">
      <h2 className="text-center">
        SHOP WITH <span className="Shop-with-us-title">US</span>
      </h2>
      <div className="wrapper">
        {shopWithUsItems.map((item, index) => (
          <div key={item.id} className={`carousel-card item${index + 1}`}>
            <img className="object-fit-contain mt-1" src={item.image} alt={item.name} />
          </div>
        ))}
      </div>
    </div>
  )
}
