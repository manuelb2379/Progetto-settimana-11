import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { Provider } from 'react-redux';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import App from './App.jsx';
import { store } from './redux/store';
import { TemaProvider } from './context/TemaContext';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <TemaProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </TemaProvider>
    </Provider>
  </StrictMode>,
);