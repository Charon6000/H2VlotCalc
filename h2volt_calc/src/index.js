import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import Form from './Form';
import Calc from './Calc';
import NavBar from './NavBar';
import reportWebVitals from './reportWebVitals';
import { useState } from 'react';

function App()
{
  let [user_type, Set_user_type] = useState("")

  return (
    <>
      <NavBar/>
      <Form user_type={user_type} Set_user_type={Set_user_type}/>
      <Calc userType={user_type}/>
    </>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(
  <React.StrictMode>
  <App/>
  </React.StrictMode>
)

reportWebVitals();
