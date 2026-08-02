import {React,useState} from 'react'
import {BrowserRouter, Routes,Route } from 'react-router-dom'
import Home from './Pages/Home/Home'
import Navbar from './Components/Navbar/Navbar';
import Cart from './Pages/Cart/Cart';
import PlaceOrder from './Pages/PlaceOrder/PlaceOrder';
import Footer from './Components/Footer/Footer';
import Login from './Components/Login/Login';
import Verify from './Pages/Verify/Verify';
import MyOrders from './Pages/MyOrders/MyOrders';

function App() {
  const [showLogin, setshowLogin] = useState(false)
  return (
    < >
    {showLogin?<Login setshowLogin={setshowLogin}/>:<></>}
    <div className='app'>
    <Navbar setshowLogin={setshowLogin}/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/cart' element={<Cart/>}/>
      <Route path='/order' element={<PlaceOrder/>}/>
      <Route path='/verify' element={<Verify/>}/>
      <Route path ='/myorders' element={<MyOrders/>}/>
    </Routes>
   </div>
   <Footer/>
    </>

  );
}

export default App;
