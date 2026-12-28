import React from 'react';
import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const Wrapper = styled.div`
  background-color: transparent;
  width: 100%;
  animation: ${fadeIn} 0.3s ease-in;
`;

const TransitionContainer = ({ children }) => {
  return <Wrapper className="box">{children}</Wrapper>;
};

export default TransitionContainer;