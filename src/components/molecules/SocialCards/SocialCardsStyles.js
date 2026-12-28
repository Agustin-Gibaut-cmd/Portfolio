import styled, { keyframes } from "styled-components";

const rotateBorderLight = keyframes`
  from {
    transform: translate(-50%, -50%) rotate(0deg);
  }
  to {
    transform: translate(-50%, -50%) rotate(360deg);
  }
`

export const SocialCardsListStyles = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`

export const SocialCardStyles = styled.a`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 20px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  font-family: 'Fira Code';
  transition: background-color 0.25s ease;

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 240%;
    aspect-ratio: 1;
    background: conic-gradient(
      from 0deg,
      transparent 0deg,
      transparent 235deg,
      rgba(56, 189, 248, 0) 250deg,
      rgba(56, 189, 248, 0.45) 285deg,
      #7dd3fc 320deg,
      rgba(125, 211, 252, 0.55) 335deg,
      rgba(56, 189, 248, 0) 355deg,
      transparent 360deg
    );
    animation: ${rotateBorderLight} 6s linear infinite;
    z-index: -2;
    pointer-events: none;
  }

  &::after {
    content: '';
    position: absolute;
    inset: 1px;
    border-radius: 11px;
    background: rgba(16, 19, 24, 0.92);
    z-index: -1;
    pointer-events: none;
    transition: background-color 0.25s ease;
  }

  &:hover {
    background: rgba(255, 255, 255, 0.16);
  }

  &:hover::after {
    background: rgba(26, 29, 34, 0.95);
  }

  .socialCardTop {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .socialCardBrand {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }

  .socialCardIcon {
    flex: 0 0 auto;
    font-size: 1.35rem;
    color: #f5f5f5;
  }

  .socialCardName {
    color: #ffffff;
    font-size: clamp(0.98rem, 1.6vw, 1.1rem);
    font-weight: 700;
  }

  .socialCardArrow {
    flex: 0 0 auto;
    font-size: 1.2rem;
    color: #93999e;
    transition: transform 0.25s ease, color 0.25s ease;
  }

  &:hover .socialCardArrow {
    color: #f5f5f5;
    transform: translate(3px, -3px);
  }

  .socialCardDescription {
    color: #93999e;
    font-size: clamp(0.82rem, 1.4vw, 0.92rem);
    line-height: 1.5;
  }

  .socialCardHandle {
    margin-top: auto;
    color: #93999e;
    font-size: clamp(0.72rem, 1.2vw, 0.8rem);
    opacity: 0.8;
    word-break: break-word;
  }

  @media (max-width: 600px) {
    padding: 16px;
  }
`
