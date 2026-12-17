"use client";

import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  /* Reset básico */
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  * {
    margin: 0;
    padding: 0;
  }

  html {
    -webkit-text-size-adjust: 100%;
    text-size-adjust: 100%;
  }

  @media (prefers-reduced-motion: no-preference) {
    html {
      scroll-behavior: smooth;
    }
  }

  body {
    min-height: 100vh;
    font-family: ${({ theme }) => theme.typography.family.nunito};
    font-size: ${({ theme }) => theme.typography.text.base.fontSize};
    font-weight: ${({ theme }) => theme.typography.text.base.fontWeight};
    line-height: ${({ theme }) => theme.typography.text.base.lineHeight};
    color: ${({ theme }) => theme.colors.text.body};
    background-color: ${({ theme }) => theme.colors.background.default};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  h1, h2, h3, h4, h5, h6 {
    color: ${({ theme }) => theme.colors.text.heading};
    overflow-wrap: break-word;
  }

  p {
    overflow-wrap: break-word;
  }

  img, picture, video, canvas, svg {
    display: block;
    max-width: 100%;
  }

  input, button, textarea, select {
    font: inherit;
    color: inherit;
  }

  button {
    cursor: pointer;
    background: none;
    border: none;
  }

  a {
    color: inherit;
  }

  ul[role="list"], ol[role="list"] {
    list-style: none;
  }

  /* Foco visível: anel border-focus-info com respiro border-focus-offset */
  :focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.border.focusInfo};
    outline-offset: 2px;
    box-shadow: 0 0 0 2px ${({ theme }) => theme.colors.border.focusOffset};
  }

  :focus:not(:focus-visible) {
    outline: none;
  }
`;
