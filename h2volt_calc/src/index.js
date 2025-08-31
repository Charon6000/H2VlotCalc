import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import Form from './Form';
import Calc from './Calc';
import NavBar from './NavBar';
import reportWebVitals from './reportWebVitals';
import { useState, useEffect } from 'react';

const navbar = ReactDOM.createRoot(document.getElementById('navbar'))
navbar.render(
  <React.StrictMode>
    <NavBar/>
  </React.StrictMode>
)

const form = ReactDOM.createRoot(document.getElementById('form'))
form.render(
  <React.StrictMode>
    <Form/>
  </React.StrictMode>
)


const calc = ReactDOM.createRoot(document.getElementById('calc'))
calc.render(
  <React.StrictMode>
  <Calc/>
  </React.StrictMode>
)

reportWebVitals();
