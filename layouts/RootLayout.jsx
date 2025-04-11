import React, { useEffect, useMemo,Suspense,lazy,useState,useRef  } from 'react'
import { NavLink } from 'react-router'
import "../app/styles/rootLayout.css"
import logo from '../app/assets/logo.png'
import {motion, useMotionTemplate, useMotionValue, animate} from 'framer-motion'

const Canvas = lazy(() => import('@react-three/fiber').then(module => ({ default: module.Canvas })));
const Sparkles = lazy(() => import('@react-three/drei').then(module => ({ default: module.Sparkles })));

function RootLayout() {

  const sparks = useMemo(()=> <Sparkles scale={12} count={3000} noise={1} />)

  const navRef  = useRef();
  const [frameloop, setFrameloop] = useState('always');


//importent bug fixer- root cause of laggy middle image scaling up when scrollup was the threeJs canvas. it was keep rendering even when not in the viewport. due to the high resource requirements of the canvas, motion animations were laggy. as a fix, an intersectionObserver is used to observe the itersecetion of the canvas and sets the frameloop state that controls whether the canvas should render or not
useEffect(() => {
  const observer = new IntersectionObserver(([entry])=>{
    console.log(entry.isIntersecting)
    entry.isIntersecting?setFrameloop('always'):setFrameloop('never')
    })

   observer.observe(navRef.current)
   return ()=>observer.observe(navRef.current)
}, []);



  const handleClick = () => {
    console.log('btn Clicked')
  }
  // const colorsList = ["#B6B3F2","#B0EDF0","#BAF1B4","#FCEDA8","#FCA9C9"]
  const colorsList = [ "rgba(56, 120, 179, 0.74)", "rgba(40, 160, 140, 0.74)","rgba(160, 40, 150, 0.74)",  "rgba(40, 150, 170, 0.74)",  "rgba(40, 160, 120, 0.74)"]
  const colorList2 = ["rgba(128, 136, 139, 0.97) ","rgba(40, 114, 184, 0.97)",]
  const changingColor = useMotionValue(colorsList[0])
  const changingColor2 = useMotionValue(colorList2[0])
  
  const bckImg = useMotionTemplate`radial-gradient(155% 180% at 10% 10%, black 35%, ${changingColor})`


  const shadow = useMotionTemplate`0px 5px 50px  ${changingColor}`
  const border = useMotionTemplate`1.5px solid  ${changingColor}`


  useEffect(()=>{
      animate(changingColor,colorsList,{
        ease:'easeInOut',
        duration:10,
        repeat:Infinity,
        repeatType:"mirror",
        
      
      
      })
      animate(changingColor2,colorList2,{
        ease:'easeInOut',
        duration:5,
        repeat:Infinity,
        repeatType:"mirror",

      })
  },[])

  return (
    <motion.div 
    ref={navRef}
    className='relative rootLayoutContainer'
    style={{
      backgroundImage:bckImg
    }}

    >
  <div className="absolute top-0 inset-0 z-0">
        <Suspense fallback={''}>
          <Canvas frameloop={frameloop}>
            <Suspense fallback={''}>
             {sparks}
            </Suspense>
          </Canvas>
        </Suspense>
      </div>
      <div className="navSection z-10">
    
     
        
        <div className="logo">
         <img src={logo} className='logo' alt="" />
         <h1>code<span className='logoSpan'>M</span>entorian.com</h1>
        </div>
        <motion.div className="links" style={{
              boxShadow:shadow,
              border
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
        <h1>With  Codecrafting <br/> Spells  <span className='spanHeading'>& </span>
         potions,<br/>
          We summon digital Enchantments & <br/>
            forge full-stack Web/Mobile Relms
        
        </h1>
      
      </div>
      <div className="heroImmage">
      </div>
    </motion.div>
  )
}




export default RootLayout