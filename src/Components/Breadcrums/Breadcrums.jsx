import React from 'react'
import './Breadcrums.css'
import arrow_icon from '../Assets/breadcrum_arrow.png'

const Breadcrums = ({ product }) => {
  const { category, name } = product || {}
  
  return (
    <div className='breadcrum'>
      HOME <img src={arrow_icon} alt="arrow" /> 
      SHOP <img src={arrow_icon} alt="arrow" /> 
      {category?.toUpperCase()} <img src={arrow_icon} alt="arrow" /> 
      {name}
    </div>
  )
}

export default Breadcrums