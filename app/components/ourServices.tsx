
import '../styles/ourServices.css'
import webImg from '../assets/images/servicesImages/web.png'
import mobileImg from '../assets/images/servicesImages/mobile.png'
import commerceImg from '../assets/images/servicesImages/eCommerce.png'
import uiImg from '../assets/images/servicesImages/ui.png'
import maintenenceImg from '../assets/images/servicesImages/maintenance.png'
import optimizeImg from '../assets/images/servicesImages/performence.png'

const OurServices = () => {
    return ( 

        <div className="servicesContainer">
           
            <div className="serviceCard">
                <div className="serviceIcon">
                    <img src={webImg} alt="" />
                </div>
                <div className="serviceHeading">
                    <h1>Full-Stack Web Development</h1>
                </div>
                <div className="serviceContent">
                    <p>Creating visually stunning and user-friendly websites tailored to your brand.</p>
                </div>
            </div>
       

            <div className="serviceCard">
                <div className="serviceIcon">
                <img src={mobileImg} alt="" />
                </div>
                <div className="serviceHeading">
                    <h1> Mobile App Development</h1>
                </div>
                <div className="serviceContent">
                    <p>Crafting cross platform mobile relm for your brand</p>
                </div>
            </div>
            <div className="serviceCard">
                <div className="serviceIcon">
                <img src={commerceImg} alt="" />
                </div>
                <div className="serviceHeading">
                    <h1>E-Commerce Development</h1>
                </div>
                <div className="serviceContent">
                    <p>Building secure and scalable online stores with seamless shopping experiences..</p>
                </div>
            </div>
            <div className="serviceCard">
                <div className="serviceIcon">
                <img src={uiImg} alt="" />
                </div>
                <div className="serviceHeading">
                    <h1>Brand Identity & UI/UX Design</h1>
                </div>
                <div className="serviceContent">
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis expedita magnam provident, voluptas et in asperiores! Error, dignissimos numquam veniam quidem voluptates odit repudiandae impedit suscipit quae dolores, animi et.</p>
                </div>
            </div>
            <div className="serviceCard">
                <div className="serviceIcon">
                <img src={maintenenceImg} alt="" />
                </div>
                <div className="serviceHeading">
                    <h1>Website Maintenance & Support</h1>
                </div>
                <div className="serviceContent">
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis expedita magnam provident, voluptas et in asperiores! Error, dignissimos numquam veniam quidem voluptates odit repudiandae impedit suscipit quae dolores, animi et.</p>
                </div>
            </div>
            <div className="serviceCard">
                <div className="serviceIcon">
                <img src={optimizeImg} alt="" />
                </div>
                <div className="serviceHeading">
                    <h1>Performance Optimization</h1>
                </div>
                <div className="serviceContent">
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis expedita magnam provident, voluptas et in asperiores! Error, dignissimos numquam veniam quidem voluptates odit repudiandae impedit suscipit quae dolores, animi et.</p>
                </div>
            </div>
        </div>
     );
}
 
export default OurServices;