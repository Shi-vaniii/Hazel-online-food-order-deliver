import React from 'react'
import './AppDownload.css';
import { assets } from '../../assets/assets';

const AppDownload = () => {
  return (
    <div className='app-download' id='mobileapp'>
        <p>For Better Eperience Download <br/>Tomato App</p>
        <div className='app-download-plateforms'>
          <img src={assets.play_store} />
          <img src={assets.app_store}/>
        </div>
    </div>
  )
}

export default AppDownload