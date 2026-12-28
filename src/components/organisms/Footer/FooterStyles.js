import { styled } from "styled-components";

export const FooterContainerStyles = styled.footer`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: var(--layout-max-width);
  margin: 0 auto;
  padding: var(--section-space) var(--layout-gutter);
  font-family: 'Red Hat Display';
  font-size: 1.2rem;
  gap: 32px;

  a {
    color: #cbd5e1;
    transition: color 0.2s ease;
  }

  a:hover {
    color: #ffffff;
  }

  .infoProfileContainer {
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex: 1 1 280px;
    min-width: 0;
  }

  .infoProfileContainer h2 {
    font-size: clamp(1.6rem, 3vw, 2.1rem);
    line-height: 1.2;
  }

  .infoProfileContainer h3 {
    font-size: clamp(1.05rem, 2.2vw, 1.3rem);
    line-height: 1.4;
  }

  .infoProfileContainer p {
    color: #d2d2d2;
    line-height: 1.6;
  }

  .iconsContainer {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    gap: 14px;
    margin-top: 8px;
    flex-wrap: wrap;
  }

  .iconsContainer a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 44px;
    min-height: 44px;
  }

  .icon {
    font-weight: 600;
    font-size: 2rem;
  }

  .contactMe {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    gap: 20px;
    flex: 1 1 320px;
    min-width: 0;
  }

  .contactMe span {
    display: flex;
    width: 100%;
    max-width: 420px;
    gap: 6px;
    align-items: flex-start;
    flex-wrap: wrap;
    line-height: 1.7;
  }

  .contactMe b {
    color: #f1f5f9;
    cursor: pointer;
    transition: color 0.2s ease;
  }

  .contactMe b:hover {
    color: #ffffff;
  }

  @media (max-width: 900px) {
    flex-direction: column;
    text-align: center;
    gap: 28px;

    .infoProfileContainer {
      align-items: center;
    }

    .iconsContainer {
      justify-content: center;
    }

    .contactMe {
      align-items: center;
    }

    .contactMe span {
      justify-content: center;
    }
  }
`
