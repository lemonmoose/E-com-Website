import React from 'react'
import './Hero.css'
import hand_icon from '../Assets/hand_icon.png'
import arrow_icon from '../Assets/arrow.png'
import hero_image from '../Assets/hero_image.png'

const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-left">
        <h2>NEW ARRIVALS ONLY</h2>
        <div>
          <div className="hero-hand-icon">
            <p>new</p>
            <img src={hand_icon} alt="Waving hand icon" />
          </div>
          <p>Collections</p>
          <p>for everyone</p>
        </div>
        <button className="hero-latest-btn">
          Latest Collections
          <img src={arrow_icon} alt="Arrow icon" />
        </button>
      </div>
      <div className="hero-right">
        <img src={hero_image} alt="Showcase of new collections" />
      </div>
    </div>
  )
}

export default Hero
