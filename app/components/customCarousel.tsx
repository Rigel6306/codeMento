import { ChevronLeft, ChevronRight } from "react-feather";
import { useEffect} from 'react'
import slides from "~/data/slides";
    const CustomCarousel = (  {
        setCurr,
        prev,
        next,
        curr,
        autoSlide = false,
        autoSlideInterval = 3000,
      }) => {

  
        useEffect(() => {
          if (!autoSlide) return
          const slideInterval = setInterval(next, autoSlideInterval)
          return () => clearInterval(slideInterval)
        }, [])
        return (
          <div className="overflow-hidden w-full relative">
            <div
              className="flex w-full transition-transform ease duration-900"
              style={{ transform: `translateX(-${curr * 100}%)` }}
            >
    
                {slides.map((Slide, index) => (
                    <div key={index} className="flex-shrink-0 w-full">
                        {<Slide/>}
                    </div>
        ))}
               
            </div>
      
     
            <div className="absolute bottom-4 right-0 left-0">
              <div className="flex items-center justify-center gap-2">
                {slides.map((_, i) => (
                  <div
                  key={i}
                    className={`
                    transition-all w-3 h-3 bg-black rounded-full
                    ${curr === i ? "bg-white" : "bg-black"}
                  `}
                  />
                ))}
              </div>
            </div>
          </div>
        )
    }
     
    export default CustomCarousel;