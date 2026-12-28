import { createGlobalStyle } from "styled-components";
const GlobalStyles = createGlobalStyle`

:root {
    --layout-max-width: 1320px;
    --layout-gutter: 40px;
    --section-space: 2.5rem;
  }

  @media (max-width: 768px) {
    :root {
      --layout-gutter: 24px;
      --section-space: 2rem;
    }
  }

  @media (max-width: 520px) {
    :root {
      --layout-gutter: 16px;
      --section-space: 1.75rem;
    }
  }

* {
    box-sizing: border-box;
    padding: 0;
    margin: 0;
    text-decoration: none;
    list-style: none;
 }

 html, body {
    width: 100%;
    max-width: 100%;
    overflow-x: hidden;
 }

 body{
    background-color: #14161a;
    color: white;
    overflow-y: ${props => props.isOpen ? 'hidden' : 'auto'};
 }

 img {
    max-width: 100%;
    height: auto;
 }

 #root {
    width: 100%;
    overflow-x: clip;
 }
`
export default GlobalStyles;
