import React from 'react'
import { NavLink } from 'react-router'
import "../app/styles/rootLayout.css"
import logo from '../app/assets/logo.png'
function RootLayout() {

  const handleClick = () => {
    console.log('btn Clicked')
  }

  return (
    <div className='rootLayoutContainer'>

      <div className="navSection">
        <div className="logo">
         <img src={logo} className='logo' alt="" />
         <h1>CodeMentorian.com</h1>
        </div>
        <div className="links">
          <div className="link"><NavLink>Home</NavLink> </div>
          <div className="link"><NavLink>Pages</NavLink> </div>
          <div className="link"><NavLink>Projects</NavLink> </div>
          <div className="link"><NavLink>Services</NavLink> </div>
          <div className="link"><NavLink>Blog</NavLink> </div>
          <div className="link"><NavLink>Contact</NavLink> </div>
        </div>
        <div className="getStarted">
          <i></i>
          <button onClick={handleClick} className='getStartedBtn'>Get Started</button>
        </div>
      </div>
      <div className="heroHeading">
        <h1>We <span className='spanHeading'>Develop</span>
          <br />Websites,
          <br />Applications, and
          <br />Brands.
        </h1>

        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. In nisi corrupti architecto tempore nihil </p>
        <div className="heroHeadingBtnContainer">
          <div className='contactBtn'>Contact</div>
          <div className='servicesBtn'>Services</div>
        </div>
      </div>
      <div className="heroImmage">

      </div>

    </div>
  )
}

export default RootLayout