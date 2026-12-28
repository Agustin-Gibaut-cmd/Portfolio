import React from 'react'
import { HowCreatePortafolioContainerStyles, TechStackListStyles, TechStackItemStyles } from './HowCreatePortafolioStyles'
import { FaReact } from 'react-icons/fa';
import TitleSections from '../../components/atoms/TitleSections/TitleSections';
import TransitionContainer from '../../components/molecules/TransitionContainer/TransitionContainer';

const HowCreatePortafolio = () => {
  return (
    <TransitionContainer>
      <HowCreatePortafolioContainerStyles>
        <TitleSections title={'Tecnologías utilizadas'} />
        <TechStackListStyles>
          <TechStackItemStyles>
            <FaReact className='iconTech' />
            <h3>React JS</h3>
          </TechStackItemStyles>
        </TechStackListStyles>
      </HowCreatePortafolioContainerStyles>
    </TransitionContainer>
  )
}

export default HowCreatePortafolio
