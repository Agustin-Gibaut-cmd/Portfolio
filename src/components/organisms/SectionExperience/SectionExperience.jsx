import { SectionExperienceContainerStyles } from './SectionExperienceStyles'
import TitleSections from '../../atoms/TitleSections/TitleSections'

const SectionExperience = () => {
  return (
    <SectionExperienceContainerStyles id="experiencia">
      <TitleSections title={'Experiencia'} />

      <div className='experienceItem'>
        <div className='experienceHeading'>
          <h3>Desarrollador Web Freelance</h3>
          <span className='experienceDate'>2024 - Actualidad</span>
        </div>
        <p className='experienceCompany'>Autónomo</p>
        <p className='experienceDescription'>
          Desarrollo y diseño de sitios y aplicaciones web a medida para clientes, trabajando principalmente en el frontend con React, TypeScript y Tailwind CSS, y complementando en backend con Node.js, Express, PostgreSQL y MongoDB. También realizo soluciones con WordPress y componentes personalizados, enfocándome en código limpio, rendimiento y diseño responsive.
        </p>
      </div>
    </SectionExperienceContainerStyles>
  )
}

export default SectionExperience
