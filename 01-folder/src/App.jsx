import HeroSection from "./components/HeroSection.jsx";
import Navbar from "./components/Navbar.jsx";
import ProfileCard from "./components/ProfileCard.jsx";


const App =()=>{
  return (
    <div>
      {<Navbar/>}
      {<HeroSection/>}
      {<ProfileCard/>}
    </div>
  )
}

export default App;