import './why-fashion.css'
import { whyFashionSections } from '@/data/siteContent'
import Logo from '@/components/ui/Logo'

const SECTION_CLASSES = ['first-section', 'second-section', 'third-section']

export default function WhyFashion() {
  return (
    <>
      <h2 className="text-center mt-md-4 mb-3">
        Why <span className="WhyFashion-title"><Logo bare /></span>
      </h2>
      <div className="container why-us mt-2 flex-wrap flex-md-nowrap bg-body-tertiary rounded-4 p-4">
        {whyFashionSections.map((section, index) => {
          const textBlock = (
            <div className="top-positive col-12 col-md-7 p-2 mt-3">
              <h5>{section.title}</h5>
              <p>{section.text}</p>
            </div>
          )
          const imageBlock = (
            <div className="img-section col-5 d-none d-md-block mt-3">
              <img className="img-section-img" src={section.image} alt="" />
            </div>
          )
          return (
            <div className={`${SECTION_CLASSES[index]} d-flex justify-content-around align-items-center gap-2 overflow-hidden`} key={section.title}>
              {index % 2 === 1 ? (<>{imageBlock}{textBlock}</>) : (<>{textBlock}{imageBlock}</>)}
            </div>
          )
        })}
      </div>
    </>
  )
}
