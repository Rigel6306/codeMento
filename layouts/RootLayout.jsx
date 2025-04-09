import React, { useEffect } from 'react'
import { NavLink } from 'react-router'
import "../app/styles/rootLayout.css"
import logo from '../app/assets/logo.png'
import {motion, useMotionTemplate, useMotionValue, animate} from 'framer-motion'
function RootLayout() {

  const handleClick = () => {
    console.log('btn Clicked')
  }
  const colorsList = ["#286a94","#5c1c86 ","#1c6e86 ","#6e1c86 ","#1e1c86 "]
  const colorList2 = ["#000000","#ffffff"]
  const changingColor = useMotionValue(colorsList[0])
  const changingColor2 = useMotionValue(colorList2[0])

  const bckImg = useMotionTemplate`radial-gradient(125% 125% at 50% 0%, black 50%, ${changingColor})`

  const shadow = useMotionTemplate`0px 5px 50px  ${changingColor}`

  useEffect(()=>{
      animate(changingColor,colorsList,{
        ease:'easeInOut',
        duration:10,
        repeat:Infinity,
        repeatType:"mirror",
      })
      animate(changingColor2,colorList2,{
        ease:'easeInOut',
        duration:15,
        repeat:Infinity,
        repeatType:"mirror",

      })
  },[])

  return (
    <motion.div className='rootLayoutContainer'
    style={{
      backgroundImage:bckImg
    }}

    >

      <div className="navSection">
        <div className="logo">
         <img src={logo} className='logo' alt="" />
         <h1>CodeMentorian.com</h1>
        </div>
        <motion.div className="links" style={{
              boxShadow:shadow
        }}>
          <div className="link"> <NavLink> <p>Home</p> </NavLink> </div>
          <div className="link"><NavLink><p>Pages</p></NavLink> </div>
          <div className="link"><NavLink><p>Projects</p></NavLink> </div>
          <div className="link"><NavLink><p>Services</p></NavLink> </div>
          <div className="link"><NavLink><p>Blog</p></NavLink> </div>
          <div className="link"><NavLink><p>Contact</p></NavLink> </div>
        </motion.div>
        <div className="getStarted">
          <i></i>
          <button onClick={handleClick} className='getStartedBtn'>Get Started</button>
        </div>
      </div>
      <div className="heroHeading">
        <h1>We <span className='spanHeading'>Develop</span>
          <br />{
            "Websites".split("").map((leter,i)=>(
              <span className='textHover' key={i}>{leter}</span>
            ))
          }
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

    </motion.div>
  )
}

export default RootLayout