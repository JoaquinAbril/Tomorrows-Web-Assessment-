
import React,{useState,useEffect} from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Shield,Users,Coins,BarChart2,Plus,Trash2,Edit2,TrendingUp,TrendingDown,RefreshCw,DollarSign,Activity } from 'lucide-react';

export default function Admin(){
 const [assets,setAssets]=useState([]);
 const [users,setUsers]=useState([]);
 const [trades,setTrades]=useState([]);

 useEffect(()=>{load();},[]);

 async function load(){
  setAssets((await axios.get('/api/assets')).data);
  setUsers((await axios.get('/api/users')).data);
  setTrades((await axios.get('/api/trades')).data);
 }

 return(
 <div className="p-6 text-white">
  <h1 className="text-3xl font-bold flex gap-2"><Shield/> Admin Panel</h1>

  <h2 className="mt-6">Assets</h2>
  <table border="1" width="100%">
   <thead><tr><th>Symbol</th><th>Price</th></tr></thead>
   <tbody>
    {assets.map(a=>(
     <tr key={a._id}>
      <td>{a.symbol}</td>
      <td>${a.price}</td>
     </tr>
    ))}
   </tbody>
  </table>

  <h2 className="mt-6">Users</h2>
  <ul>{users.map(u=><li key={u._id}>{u.email}</li>)}</ul>

  <h2 className="mt-6">Trades</h2>
  <ul>{trades.map(t=><li key={t._id}>{t.asset}</li>)}</ul>
 </div>
 );
}
