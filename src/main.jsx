import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

const root = document.getElementById('root');
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
const normalizePath = path => path === '/' ? '/' : path?.replace(/\/+$/, '');
if (normalizePath(root.dataset.prerenderPath) === normalizePath(window.location.pathname)) {
  ReactDOM.hydrateRoot(root, app);
} else {
  ReactDOM.createRoot(root).render(app);
}
