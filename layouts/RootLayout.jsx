import React, { useEffect } from 'react'
import { NavLink } from 'react-router'
import "../app/styles/rootLayout.css"
import logo from '../app/assets/logo.png'
import {motion, useMotionTemplate, useMotionValue, animate} from 'framer-motion'
function RootLayout() {

  const handleClick = () => {
    console.log('btn Clicked')
  }
  // const colorsList = ["#B6B3F2","#B0EDF0","#BAF1B4","#FCEDA8","#FCA9C9"]
  const colorsList = [ "rgba(56, 120, 179, 0.74)", "rgba(40, 160, 140, 0.74)","rgba(160, 40, 150, 0.74)",  "rgba(40, 150, 170, 0.74)",  "rgba(40, 160, 120, 0.74)"]
  const colorList2 = ["rgba(144, 73, 153, 0.88) ","rgba(80, 40, 126, 0.88)",]
  const changingColor = useMotionValue(colorsList[0])
  const changingColor2 = useMotionValue(colorList2[0])

  const bckImg = useMotionTemplate`radial-gradient(105% 105% at 15% 0%,${colorList2} 20%, ${changingColor})`

  const shadow = useMotionTemplate`0px 5px 50px  ${changingColor}`

  useEffect(()=>{
      animate(changingColor,colorsList,{
        ease:'easeInOut',
        duration:15,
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
        <h1>We <span className='spanHeading'>Develop </span>
          {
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