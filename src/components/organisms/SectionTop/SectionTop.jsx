import { FiGlobe, FiMail } from 'react-icons/fi'
import SocialCards from '../../molecules/SocialCards/SocialCards'
import { SectionTopContainerStyles, SectionTopContentOneStyles } from './SectionTopStyles'

const EMAIL = 'agusgibaut693@gmail.com'

const SectionTop = () => {
  return (
    <SectionTopContainerStyles>
      <SectionTopContentOneStyles>
        <h1 className='heroTitle'><b>Agustín</b> Gibaut</h1>
        <p className='heroSubtitle'>
          Software Developer
        </p>

        <div className='heroDetails'>
          <p className='detailItem'>
            <FiGlobe className='detailIcon' aria-hidden='true' />
            <span>Córdoba, Argentina.</span>
          </p>
          <p className='detailItem'>
            <FiMail className='detailIcon' aria-hidden='true' />
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
        </div>

        <SocialCards />
      </SectionTopContentOneStyles>
    </SectionTopContainerStyles>
  )
}

export default SectionTop
