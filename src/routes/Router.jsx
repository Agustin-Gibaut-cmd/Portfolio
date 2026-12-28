import { Routes as RoutesRouterDom, Route, BrowserRouter } from "react-router-dom";
import React from 'react'
import Home from "../pages/Home/Home";
import NavbarHeader from "../components/organisms/NavbarHeader/NavbarHeader";
import Footer from "../components/organisms/Footer/Footer";
import Contact from "../pages/Contact/Contact";
import AboutMe from "../pages/AboutMe/AboutMe";
import HowCreatePortafolio from "../pages/HowCreatePortafolio/HowCreatePortafolio";

const Router = () => {
  return (
    <BrowserRouter>
      <NavbarHeader />
      <RoutesRouterDom>
        <Route path="/" element={<Home />} />
        <Route path='/aboutme' element={<AboutMe />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/howcreateportafolio" element={<HowCreatePortafolio />} />
      </RoutesRouterDom>
      <Footer />
    </BrowserRouter>
  )
}

export default Router
