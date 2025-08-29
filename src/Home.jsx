import ContactUs from './Components/ContactUs/ContactUs';
import Navbar from './Components/Navbar/Navbar';
import AboutMe from './Components/AboutMe/AboutMe';
import Education from './Components/Education/Education';
import Certifications from './Components/Certifications/Certifications';
import AboutMyArt from './Components/AboutMyArt/AboutMyArt';
import HeroVideo from './Components/HeroVideo/HeroVideo';
import DelveSection from './Components/DelveSection/DelveSection'
import ParallaxReveal from './Components/ParallaxReveal/ParallaxReveal';



export default function Home() {
  return (
    <>
      <Navbar />
      <AboutMe />
      <HeroVideo/>
      
      
      <AboutMyArt />
      <ParallaxReveal/>
      <DelveSection/>
      <Education />
  
      <Certifications />
      <ContactUs />
    </>
  );
}
