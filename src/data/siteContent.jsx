import accessoriesImg from '@/assets/img/Categories/accessories.webp'
import bagsImg from '@/assets/img/Categories/bags.webp'
import fragrancesImg from '@/assets/img/Categories/fragrances.webp'
import shoesImg from '@/assets/img/Categories/shoes.webp'
import suitsImg from '@/assets/img/Categories/suits.webp'
import watchesImg from '@/assets/img/Categories/watches.webp'

import mensSuitImg from '@/assets/img/banners/mens-suit.webp'
import womenBrandsImg from '@/assets/img/banners/women-brands.webp'

import heroKids from '@/assets/img/hero/kids.webp'
import heroMan from '@/assets/img/hero/man.webp'
import heroWatchMan from '@/assets/img/hero/watch-man.webp'
import heroWomanWithBag from '@/assets/img/hero/woman-with-bag.webp'
import heroWomanSuit from '@/assets/img/hero/woman-suit.webp'

import customerAahser from '@/assets/img/customers/Aahser.webp'
import customerHiba from '@/assets/img/customers/Hiba.webp'
import customerNoga from '@/assets/img/customers/Noga.webp'

import teamDesigner from '@/assets/img/Team/Designer.webp'
import teamManager from '@/assets/img/Team/Manager.webp'
import teamMarketing from '@/assets/img/Team/Marketing.webp'

import productAccessories from '@/assets/img/products/accessories.webp'
import productBoots from '@/assets/img/products/boots.webp'
import productBrand from '@/assets/img/products/brand.webp'
import productCap from '@/assets/img/products/cap.webp'
import productDrone from '@/assets/img/products/drone.webp'

import shopBreak from '@/assets/img/products/break.webp'
import shopIphone from '@/assets/img/products/iphone.webp'
import shopLamp from '@/assets/img/products/lamp.webp'
import shopLaptop from '@/assets/img/products/laptop.webp'
import shopLego from '@/assets/img/products/lego.webp'
import shopPullover from '@/assets/img/products/pullover.webp'
import shopSneaker from '@/assets/img/products/sneaker.webp'

import whyExcellent from '@/assets/img/why-fashion/excellent.webp'
import whyTransparency from '@/assets/img/why-fashion/transparency.webp'
import whyUnlimited from '@/assets/img/why-fashion/unlimited.webp'

/**
 * All static marketing content in one place.
 * Previously this copy was hard-coded as repeated JSX blocks inside
 * Categories / Customer / WhyFashion / About / Grid / ShopWithUsCarousel,
 * so changing a heading meant hunting through markup.
 */

export const heroSlides = [
  { src: heroWatchMan, alt: 'Man wearing a watch' },
  { src: heroWomanWithBag, alt: 'Woman carrying a bag' },
  { src: heroMan, alt: 'Man modelling a complete outfit' },
  { src: heroKids, alt: 'Kids fashion collection' },
]
export const heroSideImage = { src: heroWomanSuit, alt: '' }

export const categories = [
  { name: 'Suits', image: suitsImg },
  { name: 'Shoes', image: shoesImg },
  { name: 'Fragrances', image: fragrancesImg },
  { name: 'Watches', image: watchesImg },
  { name: 'Accessories', image: accessoriesImg },
  { name: 'Bags', image: bagsImg },
]

export const testimonials = [
  {
    name: 'Hiba',
    image: customerHiba,
    quote: 'Absolutely stunning quality! The fabric feels premium and the fit is perfect for any occasion.',
  },
  {
    name: 'Aahser',
    image: customerAahser,
    quote: 'A true masterpiece of design. I’ve never received so many compliments on an outfit before.',
  },
  {
    name: 'Ruba',
    image: customerNoga,
    quote: 'Fast, reliable, and incredibly intuitive. This is definitely a game-changer for my daily routine.',
  },
]

export const teamMembers = [
  { name: 'Wahab', role: 'Founder & developer', image: teamManager },
  { name: 'Hiba', role: 'Designer', image: teamDesigner },
  { name: 'Rama Lois', role: 'Marketing', image: teamMarketing },
]

export const brandGridImages = [
  { src: productDrone, alt: 'Drone' },
  { src: productAccessories, alt: 'Accessories' },
  { src: productBoots, alt: 'Boots' },
  { src: productBrand, alt: 'Brand' },
  { src: productCap, alt: 'Cap' },
]

export const shopWithUsItems = [
  { id: 1, name: 'iPhone', image: shopIphone },
  { id: 2, name: 'Laptop', image: shopLaptop },
  { id: 3, name: 'Break', image: shopBreak },
  { id: 4, name: 'Pullover', image: shopPullover },
  { id: 5, name: 'Lamp', image: shopLamp },
  { id: 6, name: 'Sneaker', image: shopSneaker },
  { id: 7, name: 'Lego', image: shopLego },
]

/** The two discount banners differed only in these props. */
export const discountBanners = [
  {
    position: 'right',
    title: 'Bold & Action-Oriented',
    percent: 30,
    description: 'Visit our shop to see amazing creations from our designers.',
    image: mensSuitImg,
    imageAlt: 'Man in a suit',
  },
  {
    position: 'left',
    title: 'Modern & Tech-Forward',
    percent: 60,
    description: 'Visit our shop to see amazing creations from our designers.',
    image: womenBrandsImg,
    imageAlt: "Women's brands",
  },
]

export const whyFashionSections = [
  {
    title: '✨ Unlimited Possibilities ✨',
    image: whyUnlimited,
    text: 'More than 560 million offers from around 50,000 merchants give you a complete overview of the market and put everything you’re looking for right at your fingertips — always at the best price. With smart filtering and sorting tools, you’ll easily find the deal that fits you perfectly. 📊 Expert reviews, 💬 user opinions, and our practical guides help you make confident purchase decisions. 📝 Wish lists and price alerts make shopping simple and comfortable. You’re in control: choose what you want to buy and from which store. 🚀 Even on the go, you can rely on our app for a seamless shopping experience anywhere.',
  },
  {
    title: '✨ Transparency for You ✨',
    image: whyTransparency,
    text: 'It’s important to us that you always feel confident when shopping. Our mission is to provide transparency across millions of online offers. We want to empower you to decide what you truly need, so you can make the best purchase decision yourself. Our greatest priority is supporting you while you shop. We don’t need to sell you anything, and we don’t have warehouses to clear out — that’s why our advice is always objective. The merchants listed with us pay a small fee for our service. For you, using idealo',
  },
  {
    title: '✨ Excellent ✨',
    image: whyExcellent,
    text: 'We are quite good at what we do and continuously win awards for our reliability and service. In addition, TÜV Saarland recognized us as the first price comparison platform with the seal “Certified Comparison Portal” for transparency, up-to-date information, data protection, and quality (06/2023). We are very proud that TÜV has certified our work as a price comparison service. This does not change the fact that around 1,000 employees from over 60 nations work every day to make shopping simple, worry-free, and secure for you — while constantly improving idealo.',
  },
]

export const aboutFeatures = [
  {
    icon: 'bi bi-box-seam',
    title: 'Fast & Secure Shipping',
    text: 'Optimize your delivery experience with real-time order tracking and automated notifications designed for modern e-commerce logistics.',
  },
  {
    icon: 'bi bi-phone',
    title: 'Advanced Payment Security',
    text: 'Utilize industry-standard encryption and secure payment gateways to ensure the highest safety standards for your personal and financial data.',
  },
  {
    icon: 'bi bi-hourglass-split',
    title: 'Mobile-First Shopping',
    text: 'Access your entire shopping cart and profile from any mobile device with our seamless application synchronization features.',
  },
  {
    icon: 'bi bi-shield-check',
    title: 'Custom Order Management',
    text: 'Access uniquely designed dashboards that help you manage your orders and returns, helping you make informed decisions for your personal style growth.',
  },
  {
    icon: 'bi bi-graph-up-arrow',
    title: 'Personalized Style Analytics',
    text: 'Gain instant insights into your style preferences and shopping habits to discover curated collections that increase your wardrobe’s efficiency.',
  },
  {
    icon: 'bi bi-gear',
    title: 'Premium Quality Materials',
    text: 'Experience unmatched durability with high-grade fabrics and materials built to perform and maintain their look in the harshest daily conditions.',
  },
]

export const aboutOffers = [
  {
    title: 'Call Us Anytime',
    text: 'support team is available 24/7 to answer your qustions whenever you need it.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 6 6l1.27-1.27a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27z" />
      </svg>
    ),
  },
  {
    title: 'Free Shipping',
    text: 'We provide fast and reliable delivery directly to your location at no extra cost.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="1" y="3" width="15" height="13" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
  {
    title: 'Free Returns',
    text: '30 days for a full, hassle-free refund. Your satisfaction is our priority.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="23 4 23 10 17 10" />
        <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
      </svg>
    ),
  },
  {
    title: 'Secured Payments',
    text: 'We use industry-leading encryption and secure gateways to ensure that all your transactions are fully protected.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
      </svg>
    ),
  },
]

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]
