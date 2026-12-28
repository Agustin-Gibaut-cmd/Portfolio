import styled from "styled-components";

export const SectionSkillsContainerStyles = styled.div`
  width: 100%;
  max-width: var(--layout-max-width);
  margin: 0 auto;
  padding: 6rem var(--layout-gutter) var(--section-space);

  @media (max-width: 768px) {
    padding: 4.5rem var(--layout-gutter) var(--section-space);
  }
`

export const ListSkillsHomeIconsStyles = styled.ul`
  width: 100%;
  max-width: 100%;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: stretch;
  gap: 20px;
  padding: 0;

  @media (max-width: 900px) {
    gap: 16px;
  }
`

export const IconItemSkillsStyles = styled.li`
  flex: 0 1 calc((100% - 5 * 20px) / 6);
  min-height: 170px;
  font-family: 'Fira Code';
  font-weight: 600;
  display: flex;
  flex-direction: column-reverse;
  justify-content: center;
  align-items: center;
  gap: 16px;
  text-align: center;
  padding: 12px 8px;

  p {
    font-size: clamp(1rem, 2.2vw, 1.25rem);
    line-height: 1.3;
    min-height: 2.6em;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    transition: color 0.25s ease;
  }

  .iconSkill {
    width: clamp(56px, 10vw, 80px);
    height: clamp(56px, 10vw, 80px);
    color: #93999E;
    transition: color 0.25s ease, scale 0.25s ease;
  }

  &:hover .iconSkill {
    color: #f5f5f5;
    scale: 1.06;
  }

  &:hover p {
    color: #f5f5f5;
  }

  @media (max-width: 900px) {
    flex: 0 1 calc((100% - 3 * 16px) / 4);
  }

  @media (max-width: 600px) {
    flex: 0 1 calc((100% - 16px) / 2);
  }

  @media (max-width: 520px) {
    min-height: 140px;
  }
`
