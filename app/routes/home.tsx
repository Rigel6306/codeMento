import type { Route } from "./+types/home";
import '../styles/home.css'
import CustomCarousel from "~/components/customCarousel";
import AboutUsSection from "~/components/aboutUsSection";
import OurServices from "~/components/ourServices";
import { TextParallaxContentContainer } from "~/components/parallax/parallax";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}


export default function Home() {
  return <div className="homeContainer ">




  <TextParallaxContentContainer/>
 
     
  </div>;
}


