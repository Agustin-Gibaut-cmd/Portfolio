import React, { useEffect, useState, useRef } from 'react';
import styled, { keyframes } from 'styled-components';

const typingAnimation = keyframes`
  from {
    width: 0;
  }
`;

const blinkAnimation = keyframes`
  50% {
    border-color: transparent;
  }
`;

const TypewriterContainer = styled.div`
  font-family: 'Fira Code';
  position: relative;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding-top: 8px;
  min-width: 0;
`;

const TypewriterLine = styled.p`
  width: fit-content;
  max-width: 100%;
  display: block;
  white-space: normal;
  word-break: break-word;
  font-size: clamp(0.95rem, 2.4vw, 1.3rem);
  overflow: hidden;
  line-height: 1.5;
  padding-right: ${props => (props.isLastLine ? '10px' : '0')};
  border-right: ${props => (props.isLastLine ? '3px solid white' : 'none')};
  animation: ${typingAnimation} 0.4s steps(30), ${blinkAnimation} 0.2s infinite step-end alternate;
  color: #2EDF37;
  margin: 0;
`;

const Typewriter = ({ lines }) => {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    setVisibleLines(0);
  }, [lines]);

  useEffect(() => {
    if (visibleLines >= lines.length) return;
    const timeout = setTimeout(() => {
      setVisibleLines(prevLines => prevLines + 1);
    }, 800);

    return () => {
      clearTimeout(timeout);
    };
  }, [visibleLines, lines.length]);

  return (
    <TypewriterContainer>
      {lines.slice(0, visibleLines).map((line, index) => (
        <TypewriterLine key={index} isLastLine={index === visibleLines - 1}>
          {`"${line}" ,`}
        </TypewriterLine>
      ))}
      <p style={{ margin: 0 }}>{`]`}</p>
    </TypewriterContainer>
  );
};

export default Typewriter;
