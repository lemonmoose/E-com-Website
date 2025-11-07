import React from 'react'
import './Offers.css'
import exclusive_image from '../Assets/exclusive_image.png'

const Offers = () => {
  return (
    <div className='offers'>
        <div className="offer-left">
            <h1>Exclusive</h1>
            <h1>Offers for you</h1>
            <p>Shop now and get up to 50% off on selected items. Don't miss out on these limited-time offers!</p>
            <p>ONLY ON BEST SELLERS PRODUCT !!</p>
            <button>Check Now</button>
    </div>
    <div className="offer-right">
        <img src={exclusive_image} alt="" />
        </div>
        </div>
  )
}

export default Offers