import { styled } from "styled-components";

export const HowCreatePortafolioContainerStyles = styled.section`
  width: 100%;
  max-width: var(--layout-max-width);
  margin: 0 auto;
  font-family: 'Fira Code';
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: var(--section-space) var(--layout-gutter) calc(var(--section-space) + 1rem);
  text-align: left;
`

export const TechStackListStyles = styled.ul`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  align-items: center;
  gap: 30px;
  padding: 0;
  margin: 0;
  list-style: none;
`

export const TechStackItemStyles = styled.li`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 16px;
  text-align: center;

  .iconTech {
    font-size: 5rem;
    color: #61dafb;
  }

  h3 {
    color: #ffffff;
    font-size: 1.5rem;
  }
`
