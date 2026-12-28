import styled from "styled-components";

export const SectionTopContainerStyles = styled.section`
  width: 100%;
  max-width: var(--layout-max-width);
  min-height: clamp(340px, 58vh, 560px);
  margin: 0 auto;
  padding: var(--section-space) var(--layout-gutter);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
`

export const SectionTopContentOneStyles = styled.div`
  width: 100%;
  max-width: 100%;
  font-family: 'Montserrat';
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 0;

  .heroTitle {
    margin: 0 0 clamp(10px, 1.2vw, 14px);
    font-size: clamp(2.8rem, 7.5vw, 6.2rem);
    line-height: 1.06;
    font-weight: 300;
    letter-spacing: -0.03em;
    color: #f5f5f5;
  }

  .heroTitle b {
    color: inherit;
    font-weight: 700;
  }

  .heroSubtitle {
    margin: 0 0 clamp(20px, 2.2vw, 26px);
    font-family: 'Fira Code';
    font-size: clamp(1rem, 2vw, 1.35rem);
    line-height: 1.6;
    font-weight: 300;
    color: #c7cbcf;
    max-width: 760px;
  }

  .heroDetails {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 0 0 clamp(20px, 2.2vw, 26px);
    font-family: 'Fira Code';
    font-size: clamp(0.92rem, 1.6vw, 1.1rem);
    color: #93999e;
  }

  .detailItem {
    display: flex;
    align-items: center;
    gap: 12px;
    line-height: 1.5;
    flex-wrap: wrap;
  }

  .detailIcon {
    flex: 0 0 auto;
    font-size: 1.15em;
    color: #93999e;
    transition: color 0.25s ease;
  }

  .detailItem:hover .detailIcon {
    color: #f1f5f9;
  }

  .detailItem a {
    color: inherit;
    transition: color 0.25s ease;
    word-break: break-word;
  }

  .detailItem a:hover {
    color: #ffffff;
  }

  @media (max-width: 420px) {
    .heroTitle {
      font-size: clamp(2.3rem, 11vw, 3.2rem);
    }
  }
`
