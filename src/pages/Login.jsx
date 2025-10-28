
import React, {useState} from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
export default function Login(){ const [form,setForm]=useState({username:'',password:''}); const nav=useNavigate(); const submit=async()=>{ try{ const res=await axios.post('http://localhost:5000/api/auth/login', form); localStorage.setItem('token', res.data.token); localStorage.setItem('userId', res.data.userId); localStorage.setItem('username', res.data.username); nav('/users'); }catch(e){ alert(e.response?.data?.message || 'Login failed'); } }; return (<div className='container'><h2>Login</h2><input placeholder='username' onChange={e=>setForm({...form, username:e.target.value})} /><input placeholder='password' type='password' onChange={e=>setForm({...form, password:e.target.value})} /><button onClick={submit}>Login</button><p>Or <Link to='/register'>Register</Link></p></div>); }
