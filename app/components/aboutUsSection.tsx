

import { ChevronLeft } from "react-feather";
import CustomCarousel from "./customCarousel";
import {useState} from 'react'
import CircularMotionImageCarousel from "./circularMotionImageCarousal";

const AboutUsSection = () => {

    const [curr, setCurr] = useState(0)

    const prev = () =>
      setCurr((curr) => (curr === 0 ? 3 - 1 : curr - 1))
    const next = () =>
      setCurr((curr) => (curr === 3 - 1 ? 0 : curr + 1))

    return ( 
    
      <div className="aboutUsContainer">
               
                <div className="circularAnimation">       
                        <CircularMotionImageCarousel descriptionNextHandler={next} />
                </div>

                <div className="carouselContainer">
                    <CustomCarousel setCurr={setCurr} prev ={prev} next ={next} curr={curr}  />
                </div>
                
    </div>
     );
}
 
export default AboutUsSection;