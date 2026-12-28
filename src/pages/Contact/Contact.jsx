import React from 'react'
import { ContactContainerStyles, FormContactContainerStyles } from './ContactStyles'
import TitleSections from '../../components/atoms/TitleSections/TitleSections'
import SocialCards from '../../components/molecules/SocialCards/SocialCards'
import TransitionContainer from '../../components/molecules/TransitionContainer/TransitionContainer';

const Contact = () => {
  return (
    <TransitionContainer>
      <ContactContainerStyles>
        <TitleSections title={'Contacto'} />
        <FormContactContainerStyles as="div">
          <p className='contactIntro'>
            Podés contactarme a través de mis perfiles profesionales:
          </p>
          <SocialCards />
          <p className='contactDetails'>
            GitHub: <a href="https://github.com/Agustin-Gibaut-cmd" target="_blank" rel="noopener noreferrer">github.com/Agustin-Gibaut-cmd</a>
            <br />
            LinkedIn: <a href="https://www.linkedin.com/in/fabricio-agustin-gibaut-carrizo/" target="_blank" rel="noopener noreferrer">linkedin.com/in/fabricio-agustin-gibaut-carrizo</a>
          </p>
        </FormContactContainerStyles>
      </ContactContainerStyles>
    </TransitionContainer>
  )
}

export default Contact
