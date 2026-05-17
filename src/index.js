import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
// entry point for the React application
// This file is responsible for rendering the main App component into the root element of the HTML document.
// It also includes the reportWebVitals function to measure performance metrics.
// The application is wrapped in React.StrictMode to help identify potential problems in the application.
// The CSS file is imported to apply styles globally.