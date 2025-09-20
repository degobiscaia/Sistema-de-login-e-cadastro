import React from 'react';
import './App.css'
import Login from './Componentes/Login';
import Register from './Componentes/Register';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Register/>}/>
        <Route path='/Login' element={<Login/>}/>
        <Route path='*' element={<h1>Not found</h1>}/>
      </Routes>    
    </BrowserRouter>
    </>
  );
}

export default App;
