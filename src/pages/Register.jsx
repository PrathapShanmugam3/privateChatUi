
import React, {useState} from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
export default function Register(){ const [form,setForm]=useState({ username:'', password:'' }); const nav=useNavigate(); const submit=async()=>{ try{ const res=await axios.post('http://localhost:5000/api/auth/register', form); alert('Registered: ' + res.data.username); nav('/'); }catch(e){ alert(e.response?.data?.message || 'Register failed'); } }; return (<div className='container'><h2>Register</h2><input placeholder='username' onChange={e=>setForm({...form, username:e.target.value})} /><input placeholder='password' type='password' onChange={e=>setForm({...form, password:e.target.value})} /><button onClick={submit}>Register</button></div>); }
