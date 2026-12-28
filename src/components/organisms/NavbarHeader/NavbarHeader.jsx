import { useContext } from 'react'
import { NavbarHeaderContainerStyles, NavbarHeaderInnerStyles, NavbarHeaderItemStyles, NavbarHeaderListStyles } from './NavbarHeaderStyles'
import MenuHamburguer from '../../atoms/HamburguerMenu/MenuHamburguer'
import { GlobalContext } from '../../../Context/GlobalContext'
import { useLocation, useNavigate } from 'react-router-dom'

const NavbarHeader = () => {
  const { isOpenMenu, setIsOpenMenu } = useContext(GlobalContext);
  const navigator = useNavigate();
  const location = useLocation();

  const goTo = (path) => {
    window.scroll({ top: 0, behavior: "smooth" })
    setIsOpenMenu(false)
    navigator(path);
  }

  const goToExperience = () => {
    setIsOpenMenu(false)
    if (window.location.pathname !== '/') {
      navigator('/')
      setTimeout(() => {
        document.getElementById('experiencia')?.scrollIntoView({ behavior: 'smooth' })
      }, 120)
    } else {
      document.getElementById('experiencia')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <NavbarHeaderContainerStyles>
      <NavbarHeaderInnerStyles>
        <MenuHamburguer />
        <NavbarHeaderListStyles isOpenMenu={isOpenMenu}>
          <NavbarHeaderItemStyles isActive={location.pathname === '/'} onClick={() => goTo('/')}><p>Home</p></NavbarHeaderItemStyles>
          <NavbarHeaderItemStyles onClick={goToExperience}><p>Experiencia</p></NavbarHeaderItemStyles>
          <NavbarHeaderItemStyles isActive={location.pathname === '/aboutme'} onClick={() => goTo('/aboutme')}><p>About Me</p></NavbarHeaderItemStyles>
          <NavbarHeaderItemStyles isActive={location.pathname === '/contact'} onClick={() => goTo('/contact')}><p>Contacto</p></NavbarHeaderItemStyles>
        </NavbarHeaderListStyles>
        <NavbarHeaderListStyles />
      </NavbarHeaderInnerStyles>
    </NavbarHeaderContainerStyles>
  )
}

export default NavbarHeader
