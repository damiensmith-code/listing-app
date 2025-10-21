import React from 'react'
import './Details.css'
import ListingDetail from '../../listing-details/ListingDetail'
import Sidebar from '../../sidebar/Sidebar'

function Details() {
  return (
    <div className='details-page'>
        <ListingDetail />
        <Sidebar />
    </div>
  )
}

export default Details