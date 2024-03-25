import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import {BrowserRouter} from "react-router-dom";
import {Provider} from "react-redux";
import {store} from "./Features/store";
import {AuthContextProvider} from "./kontext/authorizationContext";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
      <BrowserRouter>
          <Provider store={store}>
              //TODO:keine Ahnung ob es so funktioniert, evtl authkntext Provider verschieben
              <AuthContextProvider>
              <App />
              </AuthContextProvider>
          </Provider>
      </BrowserRouter>
  </React.StrictMode>
);


