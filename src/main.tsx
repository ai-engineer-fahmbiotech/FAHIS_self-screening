import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import ErrorBoundary from './components/ErrorBoundary';
import { LoadingSpinner } from './components/LoadingSpinner';
import './index.css';

// Add initial loading indicator
const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root element not found. Make sure there is a div with id="root" in your HTML.');
}

// Show initial loading state
rootElement.innerHTML = `
  <div class="initial-loading">
    <div class="loading-content">
      <div class="loading-logo">F</div>
      <h2>FAHIS</h2>
      <p>Loading application...</p>
      <div class="loading-dots">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  </div>
`;

// Add error handling for root creation and rendering
try {
  const root = createRoot(rootElement);
  
  root.render(
    <StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </StrictMode>
  );
  
  console.log('✅ FAHIS Application rendered successfully');
  
} catch (error) {
  console.error('❌ Failed to render React application:', error);
  
  // Fallback error UI
  rootElement.innerHTML = `
    <div class="critical-error">
      <div class="error-content">
        <div class="error-icon">⚠️</div>
        <h2>Critical Error</h2>
        <p>We're having trouble loading the FAHIS application.</p>
        <p class="error-details">Error: ${error.message}</p>
        <button onclick="window.location.reload()" class="retry-button">
          Refresh Page
        </button>
        <p class="help-text">
          If this problem persists, please contact support.
        </p>
      </div>
    </div>
  `;
}
