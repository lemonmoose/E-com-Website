import React from 'react';
import './Description.css';

export const Description = () => {
  return (
    <div className='description'>
      <div className='description-navigator'>
        <div className='description-nav-box'>Description</div>
        <div className='description-nav-box fade'>Reviews (122)</div>
      </div>

      <div className='description-content'>
        <p>
          This is the product description area. You can include product details, features, 
          specifications, or any relevant information that helps users understand 
          what makes the product valuable. You can style this text in your 
          <code>Description.css</code> file.
        </p>
      </div>
    </div>
  );
};

