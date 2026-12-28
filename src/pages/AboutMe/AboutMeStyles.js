import { styled } from "styled-components";

export const AboutMeContainerStyles = styled.section`
  width: 100%;
  max-width: var(--layout-max-width);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  font-family: 'Poppins';
  padding: var(--section-space) var(--layout-gutter) calc(var(--section-space) + 1rem);

  p {
    color: #ffffffcc;
    width: 100%;
    max-width: 900px;
    font-size: clamp(1rem, 2.2vw, 1.15rem);
    line-height: 1.9;
    font-weight: 400;
    letter-spacing: 0.3px;
    padding: 0;

    & + p {
      margin-top: 1rem;
    }
  }

  strong {
    color: white;
  }

  a {
    color: #d0d0d0;
  }

  small, h4 {
    font-size: inherit;
    color: #fffff0;
  }

  @media (max-width: 580px) {
    p {
      text-align: left;
      line-height: 1.8;
    }
  }
`
