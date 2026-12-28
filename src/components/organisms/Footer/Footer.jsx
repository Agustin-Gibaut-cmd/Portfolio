import React from 'react'
import { FooterContainerStyles } from './FooterStyles'
import { useNavigate } from 'react-router-dom';
import { BsGithub, BsLinkedin } from 'react-icons/bs';

const Footer = () => {
  const navigator = useNavigate();

  const goTo = (path) => {
    window.scroll({ top: 0, behavior: "smooth" })
    navigator(path);
  }

  return (
    <FooterContainerStyles>
      <span className='infoProfileContainer'>
        <h2>Agustín Gibaut</h2>
        <h3>Full-Stack Developer</h3>
        <p>Estudiante de Desarrollo de Software.</p>
        <span className='iconsContainer'>
          <a href="https://github.com/Agustin-Gibaut-cmd" target='_blank' rel="noopener noreferrer" aria-label="GitHub">
            <BsGithub className='icon' />
          </a>
          <a href="https://www.linkedin.com/in/fabricio-agustin-gibaut-carrizo/" target='_blank' rel="noopener noreferrer" aria-label="LinkedIn">
            <BsLinkedin className='icon' />
          </a>
        </span>
      </span>
      <span className='contactMe'>
        <span>
          <p>Si querés trabajar conmigo o contactarme:</p>
          <b onClick={() => goTo('/contact')}>hacé click acá</b>
        </span>
      </span>
    </FooterContainerStyles>
  )
}

export default Footer
