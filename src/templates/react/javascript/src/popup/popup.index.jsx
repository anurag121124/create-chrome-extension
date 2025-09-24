import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './popup.css';

// Create root and render the app
const container = document.getElementById('root');
const root = createRoot(container);
root.render(<App />);