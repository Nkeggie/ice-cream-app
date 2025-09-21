import { useEffect, useState } from "react";
import Logo from "../assets/images/Logo.png"; // Adjust the path as necessary
import { Menu, X } from "lucide-react";
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  

  return (
    <nav className={` shadow-md fixed ${scrolled ? "bg-[#ffb3d6]" : "bg-transparent"} w-full top-0 left-0 z-50 transition-all duration-500 ease-in-out`}>
      <div className="flex justify-between items-center px-6 py-1">
        {/* Logo */}
        <div>
          <img src={Logo} alt="Logo" className="h-18" />
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6  font-medium">
            <li>
              <a
                href="#home"
                className="relative after:content-[''] after:absolute after:left-0  after:-bottom-0.5 after:w-0 after:h-[2px] after:bg-[#ec7c98] after:transition-all after:duration-300 hover:after:w-full"
              >
                Home
              </a>
            </li>
          <li>
            <a 
            href="#menu"
            className="relative after:content-[''] after:absolute after:left-0  after:-bottom-0.5 after:w-0 after:h-[2px] after:bg-[#ec7c98] after:transition-all after:duration-300 hover:after:w-full">
              Menu
            </a>
            </li>
          <li>
            <a href="#about"
              className="relative after:content-[''] after:absolute after:left-0  after:-bottom-0.5 after:w-0 after:h-[2px] after:bg-[#ec7c98] after:transition-all after:duration-300 hover:after:w-full"
            >
              About
            </a>
          </li>
          <li>
            <a href="#contact"
              className="relative after:content-[''] after:absolute after:left-0  after:-bottom-0.5 after:w-0 after:h-[2px] after:bg-[#ec7c98] after:transition-all after:duration-300 hover:after:w-full"
            >
              Contact
            </a>
          </li>
        </ul>

        {/* Desktop Button */}
        <div className="hidden md:block">
          <button
            className="bg-[#ec7c98] px-6 py-3 rounded-2xl 
                       text-white 
                       hover:bg-[#e592ba] 
                       transition-colors duration-300 ease-in-out">
            Order Now
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-gray-700 focus:outline-none"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Sliding Menu */}
      <div
        className={`md:hidden fixed top-0 left-0 h-screen w-3/4 bg-white shadow-lg transform transition-transform duration-500 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-4 border-b">
          <img src={Logo} alt="Logo" className="h-18" />
          <button onClick={toggleMenu}>
            <X size={28} />
          </button>
        </div>
        <ul className="flex flex-col mt-6 px-6 space-y-6 text-gray-700 font-medium">
          <li><a href="#home" >Home</a></li>
          <li><a href="#menu" >Menu</a></li>
          <li><a href="#about" >About</a></li>
          <li><a href="#contact" >Contact</a></li>
        </ul>
        <div className="px-6 mt-6">
          <button
            className="w-full bg-[#ec7c98] px-6 py-3 rounded-2xl 
                       text-white 
                       hover:bg-[#e592ba] 
                       transition-colors duration-300 ease-in-out"
          >
            Order Now
          </button>
        </div>
      </div>
    </nav>

  )
}

export default Navbar

// import { useState, useEffect } from "react";
// import { Menu, X } from "lucide-react";
// import Logo from "../assets/images/Logo.png"; // Adjust the path as necessary

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   const toggleMenu = () => setIsOpen(!isOpen);

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 100);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <nav
//       className={`fixed  top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${
//         scrolled ? "bg-white/80 backdrop-blur-sm shadow-md" : "bg-transparent"
//       }`}
//     >
//       <div className="max-w-7xl mx-auto px-4 py-5 flex items-center justify-between relative">
//         {/* Left - Spacer for logo centering */}
//         <div className="hidden md:block w-1/3"></div>

//         {/* Centered Logo */}
//         <div className="absolute z-20 text-xl font-bold text-indigo-600">
//           <img src={Logo} alt="Logo" className="h-18" />
//         </div>

//         {/* Right - Desktop Links */}
//         <ul className="hidden md:flex justify-end w-1/3 space-x-6 text-gray-700 font-medium">
//           <li><a href="#home" className="hover:text-indigo-600">Home</a></li>
//           <li><a href="#about" className="hover:text-indigo-600">Menu</a></li>
//           <li><a href="#services" className="hover:text-indigo-600">Order Online</a></li>
//           <li><a href="#contact" className="hover:text-indigo-600">About</a></li>
//           <li><a href="#contact" className="hover:text-indigo-600">Contact</a></li>
//         </ul>

//         {/* Mobile Menu Toggle */}
//         <div className="md:hidden z-50 ml-auto">
//           <button className="text-black" onClick={toggleMenu}>
//             {isOpen ? <X size={28} /> : <Menu size={28} />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Slide-in Menu */}
//       <div
//         className={`md:hidden fixed top-0 left-0 h-screen w-full bg-white transition-transform duration-500 ease-in-out ${
//           isOpen ? "translate-x-0" : "-translate-x-full"
//         }`}
//       >
//         <div className="flex items-center justify-between px-4 py-4 border-b">
//         </div>
//         <ul className="flex flex-col mt-4 items-start px-6 py-4 space-y-4 text-gray-700 font-medium">
//             <li><a href="#home" onClick={toggleMenu} className="hover:text-indigo-600">Home</a></li>
//             <li><a href="#about" onClick={toggleMenu} className="hover:text-indigo-600">Menu</a></li>
//             <li><a href="#services" className="hover:text-indigo-600">Order Online</a></li>
//             <li><a href="#services" className="hover:text-indigo-600">About </a></li>
//             <li><a href="#contact" className="hover:text-indigo-600">Contact</a></li> 
//         </ul>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;




// {/**
//   <li><a href="#home" onClick={toggleMenu} className="hover:text-indigo-600">Home</a></li>
//           <li><a href="#about" onClick={toggleMenu} className="hover:text-indigo-600">Menu</a></li>
//           <li><a href="#services" className="hover:text-indigo-600">Order Online</a></li>
//           <li><a href="#services" className="hover:text-indigo-600">About </a></li>
//           <li><a href="#contact" className="hover:text-indigo-600">Contact</a></li> */}
