

const IMG_PADDING = 12
import { useRef,useMemo, useState } from "react"
import AboutUsSection from "../aboutUsSection"
import OurServices from "../ourServices"
import { motion, useScroll, useTransform } from 'framer-motion'

import '../../styles/parallax.css'
import Experties from "../experties"

export const TextParallaxContentContainer = () => {

    const parallexMemoized  = useMemo(()=>(
    
    <div > 
            <TextParallaxContent
                img={'app/assets/images/parallax1.jpg'}
                subHeading={"Hello there, delightful essence"}
                heading={"Welcome!"}
            >       
                <div className="aboutUsSection">
                    <h1 className="parallaxPageHeading">What Drives Us</h1>
                    <AboutUsSection />
                </div>   
        </TextParallaxContent >

        <TextParallaxContent
            img={'app/assets/images/parallax2.jpg'}
            subHeading={"We do witchery in"}
            heading={"Web and Mobile Development"}
        >
            <div className="servicesSection">
                <h1 className="parallaxPageHeading">What We Offer</h1>
                <OurServices />
                <h1 className="parallaxPageHeading">We Are Experts in</h1>
                <Experties/>
            </div>
        </TextParallaxContent> 

        <TextParallaxContent
            img={'app/assets/images/parallax3.jpg'}
            subHeading={"join with us"}
            heading={"www.codementorian.com"}
        >             
            <p>Footer Comming Soon</p>
        </TextParallaxContent>
    </div>),[]
)
    return parallexMemoized

}

const TextParallaxContent = ({ img, subHeading, heading, children }) => {

    return (
        <div style={{
            paddingLeft: "10px",
            paddingRight: "10px"
        }} >
            <div className='relative h-[150vh]'>
                <StickyImage img={img} />
                <TextOverlay heading={heading} subHeading={subHeading} />
            </div>
            {children}
        </div>
    )
}

const StickyImage = ({ img }) => {
    const refTarget = useRef(null)
    const { scrollYProgress } = useScroll({
        target: refTarget,
        offset: ["end end", "end start"]
    })

    const scale = useTransform(scrollYProgress, [0, 1], [1, 0])
    const opacity = useTransform(scrollYProgress, [0, 1], [1, 0])

    return (
        <motion.div
            style={{
                backgroundImage: `url(${img})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                height: `calc(100vh - ${IMG_PADDING * 2}px)`,
                top: IMG_PADDING,
                scale,
                willChange:"transform",
            }}
            ref={refTarget}
            className='sticky z-0 overflow-hidden rounded-3xl'
        >
            <motion.div
                style={{
                    opacity
                }}
                className="absolute inset-0 bg-neutral-950/60 rounded-3xl"
            />
        </motion.div>
    )
}

const TextOverlay = ({ heading, subHeading }) => {

    const refTarget = useRef(null)
    const { scrollYProgress } = useScroll({
        target: refTarget,
        offset: ["start end", "end start"]
    })
    const y = useTransform(scrollYProgress, [0, 1], [250, -250])
    const opacity = useTransform(scrollYProgress, [0.10, 0.50, 0.75], [0, 1, 0])
    return (
        <motion.div
            ref={refTarget}
            style={{ y, opacity,
               
             }}
            className="absolute left-0 top-50 flex h-screen w-full flex-col items-center justify-center text-white"
        >
            <div className="overlaySubHead mb-2 text-center  text-white">{subHeading}</div>
            <div className="overlayHead text-center text-4xl font-bold">{heading}</div>
        </motion.div>
    )
}