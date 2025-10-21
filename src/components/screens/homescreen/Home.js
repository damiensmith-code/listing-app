import React from 'react'
import "./Home.css"
import Header from "../../header/Header"
import Listing from '../../listing/Listing'
import Sidebar from '../../sidebar/Sidebar'

function Home() {
  return (
    <div>
        <Header/>
        <div className='home-screen'>
            <Listing />
            <Sidebar />
        </div>
    </div>
  )
}

export default Home