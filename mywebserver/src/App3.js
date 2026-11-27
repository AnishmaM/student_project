// App.js
import React from 'react';
import { ThemeProvider } from './ThemeContext';
import ThemeToggler from './ThemeToggler';

function App3() {
  return (
    <ThemeProvider>
      <div>
        <h1>Welcome to My App</h1>
        <ThemeToggler />
      </div>
    </ThemeProvider>
  );
}

export default App3;
