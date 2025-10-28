
import React, {useEffect, useState} from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
export default function Users(){ const [users,setUsers]=useState([]); const nav=useNavigate(); const token=localStorage.getItem('token'); useEffect(()=>{ axios.get('http://localhost:5000/api/users', { headers:{ Authorization: 'Bearer ' + token } }).then(res=>setUsers(res.data)).catch(()=>{}); },[]); const start=(id)=> nav('/chat/' + id); return (<div className='container'><h3>Users</h3><ul>{users.map(u=> <li key={u._id}><img src={u.avatar||''} alt='' style={{width:32,height:32,borderRadius:16,verticalAlign:'middle',marginRight:8}}/>{u.username} {u.online? '(online)':''} <button onClick={()=>start(u._id)}>Chat</button></li>)}</ul></div>); }
