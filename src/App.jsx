
// import ProfileCard from "./Component/ProfileCard";
// import MyImage from "./assets/myPic.png";
// function App() {
//   return (
//     <ProfileCard
//       image={MyImage}
//       name="Arbaz khan"
//       role="Frontend Developer Trainee"
//       bio="Passionate about building clean, accessible UIs. Currently learning React and Tailwind CSS."
//       email="arbazkhan@gmail.com"
//       phone="+91 98765 43210"
//     />
//   );
// }

// export default App;


// =============================DAY 2 TASK LANDING PAGE ============================================


import React from 'react';
import Navbar from "./Components/NavBarComponent";
import HeroSection from "./Components/HeroComponent";
import Service from "./Components/ServicesComponent";
import Footer from "./Components/FooterComponent";
import ButtonComponent from "./Components/ButtonComponent";



export default function App() {

   const services = [
    {
      icon: "🌐",
      title: "Web Development",
      description:
        "Build modern, responsive, and scalable websites using the latest technologies.",
    },
    {
      icon: "📱",
      title: "Mobile Application",
      description:
        "Develop high-performance Android and iOS applications for businesses.",
    },
    {
      icon: "🎨",
      title: "UI/UX Design",
      description:
        "Create attractive and user-friendly interfaces for the best user experience.",
    },
  ];
  return (
    <div>
     <Navbar/> 
     <HeroSection  getProp="Get Started" learnProp="Learn More"/>
     <Service   services={services}/>
     <Footer/>
     {/* <ButtonComponent  className="hidden"/> */}
    </div>
  )
}
