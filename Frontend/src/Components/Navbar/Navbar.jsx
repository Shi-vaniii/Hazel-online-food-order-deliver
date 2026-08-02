import {React,useContext,useState} from 'react'
import './Navbar.css'
import { Link, useNavigate} from 'react-router-dom'
import {assets} from '../../assets/assets'
import { StoreContext } from '../Context/StoreContext'

const Navbar = ({setshowLogin}) => {

    const [menu, SetMenu] = useState("home")
    const {getTotalCartAmount,token,setToken} = useContext(StoreContext)
    const navigate = useNavigate()
    
    const logOut = () => {
        localStorage.removeItem("token");
        setToken("");
        navigate("/")
    }

  return (
    <div id='navbar'>
        <Link to='/'><img className='logo' src={assets.logo}/></Link>
        <div id='nav-left'>
            <div onClick={()=>{SetMenu("home")}}><Link to='/' className={menu==="home"?"active":""} id="home">home</Link></div>
            <a href='#Menu' onClick={()=>{SetMenu("menu")}} className={menu==="menu"?"active":""} id='menu'>menu</a>
            <a href='#mobileapp' onClick={()=>{SetMenu("mobile-app")}} className={menu==="mobile-app"?"active":""} id='mobile'>mobile-app</a>
            <a href='#contactus' onClick={()=>{SetMenu("contact us")}} className={menu==="contact us"?"active":""} id='contact'>contact us</a>
        </div>
        <div id='nav-right'>
            <div className='nav-right-item1'>
                <img src={assets.search_icon}/>
            </div>
            <div className='nav-right-item2'>
                <Link to='/cart'><img src={assets.basket_icon}/></Link>
                <div className={getTotalCartAmount()===0?"":"dot"}></div>
            </div>
            {!token
            ? <div className='nav-right-item3'>
                 <button onClick={()=>setshowLogin(true)}>sign in</button>
              </div>
            : <div className='navbar-profile'>
                 <img src={assets.profile_icon} alt=''/>
                 <ul className='nav-profile-dropdown'>
                     <li onClick={()=>navigate('/myorders')}><img src={assets.bag_icon} alt="" /><p>Orders</p></li>
                     <hr/>
                     <li onClick={logOut}><img src={assets.logout_icon} alt=""/><p>Logout</p></li>
                 </ul>
              </div>
            }
        </div>
    </div>
  )
}

export default Navbar