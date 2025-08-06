import React from 'react';
import ReactDOM from 'react-dom/client';

// Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap";

// Styles
import '../styles/index.css';

// Components
import Home from './components/Home';


let seconds = 0.0000;
setInterval(() => {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <Home segundos={seconds} />
    </React.StrictMode>,
  )
  seconds++;

}, 1000)
