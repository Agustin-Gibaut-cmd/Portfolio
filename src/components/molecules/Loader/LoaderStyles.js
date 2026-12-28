import styled, { css, keyframes } from 'styled-components';

const rotateDots = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

const pulseDot = keyframes`
  0%, 100% {
    transform: translate(0, 0) scale(0.9);
    opacity: 0.8;
  }
  50% {
    transform: translate(var(--pulse-x, 0px), var(--pulse-y, 0px)) scale(1.22);
    opacity: 1;
  }
`;

const fadeOut = keyframes`
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
`;

export const LoaderContainerStyles = styled.div`
  position: fixed;
  inset: 0;
  z-index: 9999;
  background-color: #111;
  display: flex;
  justify-content: center;
  align-items: center;

  ${props => props.$isLeaving && css`
    animation: ${fadeOut} 0.55s ease-in-out forwards;
    pointer-events: none;
  `}

  @media (prefers-reduced-motion: reduce) {
    animation-duration: 0.01ms !important;
  }
`;

export const LoaderDotsStyles = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 20px);
  grid-template-rows: repeat(3, 20px);
  gap: 16px;
  place-content: center;
  animation: ${rotateDots} 5s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const LoaderDotStyles = styled.span`
  width: 20px;
  height: 20px;
  border-radius: 50%;
  grid-area: ${props => props.$area};
  background-color: ${props => props.$color};
  box-shadow: 0 0 16px ${props => props.$glow};
  animation: ${pulseDot} 1.8s ease-in-out infinite;
  animation-delay: ${props => props.$delay};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
