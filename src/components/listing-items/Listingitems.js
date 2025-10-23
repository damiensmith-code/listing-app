import React from 'react'
import './Listingitems.css'
import { Link } from 'react-router-dom'

function Listingitems() {
  return (
    <div className='listing-item'>
        <img className='listing-image' src='https://images.pexels.com/photos/302769/pexels-photo-302769.jpeg'/>
        <div className='listing-details'>
            <div className='listing-categories'>
                <span className='listing-category'>Buy</span>
                <span className='listing-category'>Sell</span>
            </div>
           <Link to="/detail"><span className='listing-title'>Beautiful Family House</span></Link> 
            <hr />
            <span className='listing-location'>1234 Street, City, Country</span>
            <p className='listing-description'>Lorem Ipsum is a dummy text commonly used in the printing and typesetting industry. It has been the industry's standard placeholder text since the 1500s, when an unknown printer scrambled a galley of type to create a type specimen book</p>
        </div>
    </div>
    
  )
}

export default Listingitems