import React from 'react'
import { AboutMeContainerStyles } from './AboutMeStyles';
import TitleSections from '../../components/atoms/TitleSections/TitleSections';
import TransitionContainer from '../../components/molecules/TransitionContainer/TransitionContainer';

const AboutMe = () => {
  return (
    <TransitionContainer>
      <style>{`
        @keyframes fadeInDownSoft {
          from {
            opacity: 0;
            transform: translateY(-18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .about-animate > * {
          opacity: 0;
          animation: fadeInDownSoft 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .about-animate > *:nth-child(1) { animation-delay: 0.05s; }
        .about-animate > *:nth-child(2) { animation-delay: 0.15s; }
        .about-animate > *:nth-child(3) { animation-delay: 0.25s; }
        .about-animate > *:nth-child(4) { animation-delay: 0.35s; }
        .about-animate > *:nth-child(5) { animation-delay: 0.45s; }
        .about-animate > *:nth-child(6) { animation-delay: 0.55s; }
        .about-animate > *:nth-child(7) { animation-delay: 0.65s; }
      `}</style>

      <AboutMeContainerStyles className="about-animate">
        <TitleSections title={'Sobre mí'} />
        <p>Mi nombre es <strong>Agustín Gibaut</strong>, soy desarrollador de software y mi trabajo se centra en construir soluciones digitales claras, funcionales y pensadas para las personas.</p>
        <p>Creo firmemente en la <small>colaboración</small> y el <small>trabajo en equipo</small> como la base para lograr buenos resultados. Disfruto compartir ideas, escuchar distintos puntos de vista y aportar de manera activa en cada etapa de un proyecto.</p>
        <p>Más allá del código, priorizo la comunicación clara, la organización y el compromiso con los objetivos comunes. Me adapto con facilidad a distintos entornos y busco siempre sumar valor junto a quienes trabajo.</p>
        <p>Me considero responsable, constante y con muchas ganas de seguir creciendo profesionalmente. Valoro el <small>esfuerzo</small>, el aprendizaje continuo y el respeto dentro de cada equipo.</p>
        <p>Gracias por visitar mi portfolio. Si querés conocer más sobre mi trabajo o ponerte en contacto, vas a encontrar mis datos en la sección de contacto.</p>
        <p>Saludos!</p>
      </AboutMeContainerStyles>
    </TransitionContainer>
  )
}

export default AboutMe