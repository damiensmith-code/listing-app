import React from 'react'
import './Sidebar.css'
function Sidebar() {
  return (
    <div className='sidebar-section'>
       <div className='sidebar-subsection'>
        <span className='sidebar-title'>About Us</span>
        <img className='sidebar-image'src='https://images.pexels.com/photos/1821095/pexels-photo-1821095.jpeg'/>
        <p>Lorem Ipsum is a dummy text commonly used in the printing and typesetting industry. It has been the industry's standard placeholder text since the 1500s, when an unknown printer scrambled a galley of type to create a type specimen book</p>
       </div>

       <div className='sidebar-subsection'>
        <span className='sidebar-title'>Categories</span>
            <ul className='sidebar-categories'>
                <li className='sidebar-category'>Buy</li>
                <li className='sidebar-category'>Sell</li>
                <li className='sidebar-category'>Rent</li>
                <li className='sidebar-category'>Commercial</li>
                <li className='sidebar-category'>Swap</li>
                <li className='sidebar-category'>AirBnB</li>
            </ul>
       </div>
        <div className='sidebar-subsection'>
            <span className='sidebar-title'>follow us:</span>
            <div className='sidebar-social-icons'>
                <i className="sidebar-social-icon fa-brands fa-instagram"></i>
                <i className="sidebar-social-icon fa-brands fa-facebook"></i>
                <i className="sidebar-social-icon fa-brands fa-linkedin"></i>
                <i className="sidebar-social-icon fa-brands fa-square-x-twitter"></i>
            </div>
        </div>
        
    </div>
  )
}

export default Sidebar