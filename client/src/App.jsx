
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Trade from './pages/Trade';
import Admin from './pages/Admin';
import Login from './pages/Login';
import Register from './pages/Register';

export default function App(){
 return(
 <BrowserRouter>
  <Routes>
   <Route path="/" element={<Home/>}/>
   <Route path="/login" element={<Login/>}/>
   <Route path="/register" element={<Register/>}/>
   <Route path="/dashboard" element={<Dashboard/>}/>
   <Route path="/trade" element={<Trade/>}/>
   <Route path="/admin" element={<Admin/>}/>
  </Routes>
 </BrowserRouter>
 );
}
