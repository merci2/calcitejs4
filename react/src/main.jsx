import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// Import Calcite Components
import { setAssetPath } from '@esri/calcite-components/dist/components';
import '@esri/calcite-components/dist/calcite/calcite.css';
import { defineCustomElements } from '@esri/calcite-components/dist/loader';

// Set the asset path for Calcite Components
setAssetPath(window.location.href);

// Define custom elements
defineCustomElements(window, { resourcesUrl: 'https://js.arcgis.com/calcite-components/2.13.2/assets' });

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);