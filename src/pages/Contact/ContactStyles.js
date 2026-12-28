import styled from 'styled-components';

export const ContactContainerStyles = styled.section`
  width: 100%;
  max-width: var(--layout-max-width);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  padding: var(--section-space) var(--layout-gutter) calc(var(--section-space) + 1rem);
`

export const FormContactContainerStyles = styled.div`
  width: 100%;
  max-width: 100%;
  margin: 0;
  font-family: 'Fira Code';
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 22px;

  .contactIntro {
    font-size: 1.2rem;
    line-height: 1.8;
    color: #d0d0d0;
  }

  .contactDetails {
    font-size: 1rem;
    line-height: 2;
    color: #93999E;
    word-break: break-word;
  }

  .contactDetails a {
    color: #cbd5e1;
    word-break: break-word;
    transition: color 0.2s ease;
  }

  .contactDetails a:hover {
    color: #ffffff;
  }

  @media (max-width: 580px) {
    .contactDetails {
      width: 100%;
    }
  }
`
