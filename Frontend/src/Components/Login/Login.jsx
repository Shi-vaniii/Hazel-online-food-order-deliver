import {React,useContext,useState} from 'react'
import './Login.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../Context/StoreContext'
import axios from 'axios';

const Login = ({setshowLogin,}) => {

    const {url,setToken} = useContext(StoreContext)
    const [currState, setcurrState] = useState('Sign Up')
    const [data, setData] = useState({
        name:"",
        email:"",
        password:""
    })

    const onChangeHandler = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setData(data => ({...data,[name]:value}))
    }

    const onLogin =async (event) => {
        event.preventDefault()
        let newUrl = url;
        if(currState === "Login"){
            newUrl += "/api/login"
        }
        else{
            newUrl += "/api/signup"
        }

        const response = await axios.post(newUrl,data);

        if(response.data.success){
            setToken(response.data.token);
            localStorage.setItem("token",response.data.token)
            setshowLogin(false)
        }
        else{
            alert(response.data.messase)
        }
    }


  return (
    <div className='login'>
        <form onSubmit={onLogin} className='login-container'>
            <div className='title'>
                <h2>{currState}</h2>
                <img onClick={()=>setshowLogin(false)} src={assets.cross_icon} alt=''/>
            </div>
            <div className='login-inputs'>
                {currState==="Login"?<></>:<input name='name' value={data.name}  onChange={onChangeHandler} type='text' placeholder='enter your name' required/>}
                <input name='email' value={data.email} onChange={onChangeHandler} type='email' placeholder='enter your email' required/>
                <input name='password' value={data.password} onChange={onChangeHandler} type='password' placeholder='enter your password' required/>
            </div>
            <button type='submit'>{currState==="Sign Up"?"Create account":"Login"}</button>
            <div className='login-condition'>
                <input type='checkbox' required/>
                <p>By continuing, I agree to the terms of use & privacy policy. </p>
            </div>
            {currState==="Login"
            ?<p>Create a new account? <span onClick={()=>setcurrState("Sign up")}> Click here</span></p>
            :<p>Already have an account? <span onClick={()=>setcurrState("Login")}> Login here</span></p>
            }
        </form>
    </div>
  )
}

export default Login