import styled from "styled-components";

export const SectionExperienceContainerStyles = styled.section`
  width: 100%;
  max-width: var(--layout-max-width);
  margin: 0 auto;
  padding: 0 var(--layout-gutter);
  font-family: 'Fira Code';

  .experienceItem {
    max-width: 100%;
    display: flex;
    flex-direction: column;
  }

  .experienceHeading {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 16px;
    flex-wrap: wrap;
  }

  .experienceHeading h3 {
    margin: 0;
    font-size: clamp(1.15rem, 2.2vw, 1.5rem);
    font-weight: 700;
    color: #f5f5f5;
    line-height: 1.4;
  }

  .experienceDate {
    font-size: clamp(0.9rem, 1.6vw, 1.05rem);
    color: #93999e;
    white-space: nowrap;
  }

  .experienceCompany {
    margin: 8px 0 20px;
    font-size: clamp(0.98rem, 1.7vw, 1.15rem);
    color: #c7cbcf;
  }

  .experienceDescription {
    margin: 0;
    font-size: clamp(0.95rem, 1.5vw, 1.08rem);
    line-height: 1.8;
    color: #b4b9be;
  }

`
