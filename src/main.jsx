
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Users from './pages/Users';
import Chat from './pages/Chat';
import './styles.css';
createRoot(document.getElementById('root')).render(<BrowserRouter><Routes><Route path='/' element={<Login/>} /><Route path='/register' element={<Register/>} /><Route path='/users' element={<Users/>} /><Route path='/chat/:userId' element={<Chat/>} /></Routes></BrowserRouter>);
