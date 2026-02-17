import React from "react";

export const Header = () => {
  return (
    <header>
      <div>
        <h1>OnlyReactSSR</h1>
        <img src="/images/logo.png" alt="Logo" width="100" />
      </div>
      <nav>
        <ul>
          <li>
            <a href="/">Home</a>
          </li>
          <li>
            <a href="/change">Change</a>
          </li>
          <li>
            <a href="/p404">404</a>
          </li>
        </ul>
      </nav>
    </header>
  );
};
