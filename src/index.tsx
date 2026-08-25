import React from 'react';
import ReactDOM from 'react-dom/client';
import 'leaflet/dist/leaflet.css';
import './index.css';
import './styling/scss/main.scss';

import App from './App';
import { Provider } from 'react-redux';
import { store } from './utils/redux/store';
// import persistStore from 'redux-persist/es/persistStore';
import { BrowserRouter } from 'react-router-dom';
// import { PersistGate } from 'redux-persist/integration/react';
const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);

root.render(
  <Provider store={store}>
    {/* <PersistGate loading={null} persistor={persistStore(store)}> */}
      <BrowserRouter>
        <App />
      </BrowserRouter>
    {/* </PersistGate> */}
  </Provider>,
);