import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { FiArrowUpRight } from 'react-icons/fi'
import { SocialCardStyles, SocialCardsListStyles } from './SocialCardsStyles'

const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    href: 'https://github.com/Agustin-Gibaut-cmd',
    description: 'Repositorios, proyectos y código abierto',
    handle: '@Agustin-Gibaut-cmd',
    Icon: FaGithub,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/fabricio-agustin-gibaut-carrizo/',
    description: 'Perfil profesional y contacto',
    handle: 'in/fabricio-agustin-gibaut-carrizo',
    Icon: FaLinkedin,
  },
]

const SocialCards = () => {
  return (
    <SocialCardsListStyles>
      {SOCIAL_LINKS.map(({ name, href, description, handle, Icon }) => (
        <SocialCardStyles
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} de Agustín Gibaut (se abre en una pestaña nueva)`}
        >
          <div className='socialCardTop'>
            <span className='socialCardBrand'>
              <Icon className='socialCardIcon' aria-hidden='true' />
              <span className='socialCardName'>{name}</span>
            </span>
            <FiArrowUpRight className='socialCardArrow' aria-hidden='true' />
          </div>
          <p className='socialCardDescription'>{description}</p>
          <span className='socialCardHandle'>{handle}</span>
        </SocialCardStyles>
      ))}
    </SocialCardsListStyles>
  )
}

export default SocialCards
