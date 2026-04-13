import { Route, Routes } from "react-router-dom"
import { CONTACT_ITEMS, FOOTER_NAV_DATA, LEGAL_LINKS, NAV_LINKS, SOCIAL_LINKS, TOP_BANNER_DATA } from "./constants/data"
import About from "./pages/About"
import Academic from "./pages/Academic"
import Admissions from "./pages/Addmision"
import Contact from "./pages/Contact"
import Home from "./pages/Home"
import StudentLife from "./pages/StudentLife"
import logoImg from "/assets/imgs/logo.png"
import Footer from "./components/SharedComponents/Footer/Footer"
import TopBanner from "./components/SharedComponents/TopBanner/TopBanner"
import Navbar from "./components/SharedComponents/NavBar/NavBar"


const App = () => {

  return (

    <div className="container">
      <TopBanner
        text={TOP_BANNER_DATA.text}
        link={TOP_BANNER_DATA.link}
        icon={TOP_BANNER_DATA.icon} />
      <Navbar
        links={NAV_LINKS}
        logo={logoImg} />

      <main>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/about" element={<About />}></Route>
          <Route path="/academics" element={<Academic />}></Route>
          <Route path="/admissions" element={<Admissions />}></Route>
          <Route path="/studentlife" element={<StudentLife />}></Route>
          <Route path="/contact" element={<Contact />}></Route>
        </Routes>
      </main>

      <Footer
        navData={FOOTER_NAV_DATA}
        contactItems={CONTACT_ITEMS}
        socialLinks={SOCIAL_LINKS}
        legalLinks={LEGAL_LINKS}
      />
    </div>




  )
}

export default App
