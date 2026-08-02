import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='contactus'>
        <div className='footer-content'>
            <div className='footer-content-left'>
                <img src={assets.logo} alt="" className='logo'/>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores explicabo at nesciunt totam non, quis perspiciatis mollitia doloribus laborum eligendi labore commodi perferendis? Ipsa, voluptates!</p>
                <div className="footer-social-icon">
                    <img src={assets.facebook_icon} alt=""/>
                    <img src={assets.twitter_icon} alt=""/>
                    <img src={assets.linkedin_icon} alt=""/>
                </div>
            </div>
            <div className='footer-content-center'>
                <h2>COMPANY</h2>
                <ul>
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Delivery</li>
                    <li>Privacy Policy</li>
                </ul>
            </div>
            <div className='footer-content-right'>
                <h2>GET IN TOUCH</h2>
                <ul>
                    <li>2893475264</li>
                    <li>contacttomato@gmail.com</li>
                </ul>
            </div>
        </div>
        <hr/>
        <p className='footer-copyright'>Copyright 2024 0 Tomato.com - All Right Reserved.</p>
    </div>
  )
}

export default Footer