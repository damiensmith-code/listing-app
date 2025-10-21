import React from 'react'
import "./Header.css"

function header() {
  return (
    <div className='header-section'>
      <div className='hero-text'>
        <span className='hero-text-title'>Listing application</span>
        <span className='hero-text-subtitle'>Listings</span>
      </div>
      <img className='hero-img' src="https://images.pexels.com/photos/1308881/pexels-photo-1308881.jpeg"/> 
    </div>
  )
}
 
export default header