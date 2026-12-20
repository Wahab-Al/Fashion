import { discountBanners } from '@/data/siteContent'
import HeroCarousel from '@/features/home/HeroCarousel'
import Categories from '@/features/home/Categories'
import TopSalesBanner from '@/features/home/TopSalesBanner'
import ShopWithUs from '@/features/home/ShopWithUs'
import TrendingProducts from '@/features/home/TrendingProducts'
import ProductCarousel from '@/features/home/ProductCarousel'
import BrandGrid from '@/features/home/BrandGrid'
import DiscountBanner from '@/features/home/DiscountBanner'
import PromoVideos from '@/features/home/PromoVideos'
import PremiumBanner from '@/features/home/PremiumBanner'
import Testimonials from '@/features/home/Testimonials'
import WhyFashion from '@/features/home/WhyFashion'
import Newsletter from '@/features/home/Newsletter'

/**
 * Route composition only. Section order matches the original App.jsx:
 * hero -> categories/sales/shop-with-us -> trending -> top sales ->
 * brand grid -> mens banner -> promos -> womens banner -> premium ->
 * testimonials -> why-fashion -> newsletter.
 */
export default function HomePage() {
  return (
    <>
      <HeroCarousel />
      <Categories />
      <TopSalesBanner />
      <ShopWithUs />
      <TrendingProducts />
      <ProductCarousel />
      <BrandGrid />
      <DiscountBanner {...discountBanners[0]} />
      <PromoVideos />
      <DiscountBanner {...discountBanners[1]} />
      <PremiumBanner />
      <Testimonials />
      <WhyFashion />
      <Newsletter />
    </>
  )
}
