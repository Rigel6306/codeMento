import { useState } from "react";
import '../styles/circularMotionImageCarousel.css'
import img1 from '../assets/circulerCarouselmages/vision.png'
import img2 from '../assets/circulerCarouselmages/mision.png'
import img3 from '../assets/circulerCarouselmages/imgC3.png'
import { ChevronLeft, ChevronRight } from "react-feather";
const CircularMotionImageCarousel = ({descriptionNextHandler}) => {
  const images = [
       img1,
       img2,
       img3
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [animationDirection, setAnimationDirection] = useState("enter");

  const handleNextImage = () => {
    setAnimationDirection("exit");
    setTimeout(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
      setAnimationDirection("enter");
      descriptionNextHandler()
    }, 500); 
  };

  return (
    <>
    <div className="circulerCarouselContainer">
      <div
        className={`imageWrapper ${animationDirection}`}
        key={currentImageIndex}
      >
        <img src={images[currentImageIndex]} alt="carousel" />
      </div>
 
    </div>
        <ChevronRight onClick={handleNextImage} size={40}/>
    </>
  );
};

export default CircularMotionImageCarousel;
