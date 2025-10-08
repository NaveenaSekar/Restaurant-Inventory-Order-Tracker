import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
  :root {
    --brand-primary: #667eea;
    --brand-secondary: #764ba2;
    --text-color: #333;
    --muted-text: #666;
    --surface: #ffffff;
    --surface-alt: #f8f9fa;
    --focus: #2ed573;
  }

  html:focus-within { scroll-behavior: smooth; }

  a.skip-link {
    position: absolute;
    top: -40px;
    left: 0;
    background: var(--brand-primary);
    color: #fff;
    padding: 8px 12px;
    z-index: 10000;
    border-radius: 0 0 6px 0;
    transition: top 0.2s ease;
  }

  a.skip-link:focus { top: 0; outline: none; }

  *:focus-visible { outline: 3px solid var(--focus); outline-offset: 2px; }
`;

export default GlobalStyle;


