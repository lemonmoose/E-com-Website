import React from 'react'
import './CSS/LoginSignUp.css'

const LoginSignUp = () => {
  return (
    <div className='loginsignup-page'>
      <div className='loginsignup-container'>
        <h1>SignUp Page</h1>
        <div className='loginsignup-fields'>
          <input type="text" placeholder='Username' />
          <input type="email" placeholder='Email' />
          <input type="password" placeholder='Password' />
          
        </div>
        <button>Continue</button>
        <p className='loginsignup-login'>Already have an account? <span>Login</span></p>
        <div className='loginsignup-agree'>
          <input type="checkbox" name='' id='' />
          <p>By signing up, you agree to our Terms , Data Policy and Cookies Policy .</p>
      </div>
    </div>
    </div>

  )
}
export default LoginSignUp