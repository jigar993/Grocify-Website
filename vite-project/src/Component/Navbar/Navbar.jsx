import React, { useEffect, useState } from "react";
import { IoIosHeart } from "react-icons/io";
import { HiMiniShoppingBag } from "react-icons/hi2";
import { FaSearchengin } from "react-icons/fa6";
import { TbMenu2, TbMenu3 } from "react-icons/tb";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);

  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`bg-white fixed top-0 left-0 right-0 z-50 ${isScrolled ? "drop-shadow-[0_4px_25px_rgba(0,0,0,.08)]" : ""}`}
    >
      <nav className="max-w[1400px] mx-auto px-10 md:h-[14vh] h-[12vh] flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-3xl font-bold">
          Gr<span className="text-orange-500">o</span>cify
        </Link>

        {/* Desktop Menu */}
        <ul className="md:flex items-center gap-x-8 hidden">
          <li>
            <a href="#" className="font-semibold tracking-wide text-orange-500">
              Home
            </a>
          </li>
          <li>
            <a
              href="#"
              className="font-semibold tracking-wide text-zinc-800 hover:text-orange-500"
            >
              About Us
            </a>
          </li>
          <li>
            <a
              href="#"
              className="font-semibold tracking-wide text-zinc-800 hover:text-orange-500"
            >
              Process
            </a>
          </li>
          <li>
            <a
              href="#"
              className="font-semibold tracking-wide text-zinc-800 hover:text-orange-500"
            >
              Contact Us
            </a>
          </li>
        </ul>

        {/* Nav Actions */}
        <div className="flex items-center gap-x-5">
          {/* Search Input */}
          <div className="md:flex px-1 border-2 border-orange-500 rounded-full hidden items-center">
            <input
              type="text"
              placeholder="Search..."
              autoComplete="off"
              className=" px-3 py-1.5 focus:outline-none"
            />
            <button className="bg-linear-to-b from-orange-400 to-orange-500 text-white px-3 p-1.5 flex justify-center items-center rounded-full text-xl">
              <FaSearchengin />
            </button>
          </div>

          {/* Icons */}
          <a href="#" className="text-zinc-800 text-2xl">
            <IoIosHeart />
          </a>
          <a href="#" className="text-zinc-800 text-2xl">
            <HiMiniShoppingBag />
          </a>

          {/* Hamburger Menu */}
          <button
            className="text-zinc-800 text-3xl md:hidden"
            onClick={toggleMenu}
          >
            {showMenu ? <TbMenu3 /> : <TbMenu2 />}
          </button>
        </div>

        {/* Mobile Menu */}

        <ul
          className={`flex flex-col gap-y-12 bg-orange-500/15 backdrop-blur-xl shadow-xl rounded-xl pd-10items-center gap-x-8 md:hidden absolute top-30 -left-full transform -translate-x-1/2 transition-all duration-500 ${showMenu ? "left-1/2" : " "}`}
        >
          <li>
            <a href="#" className="font-semibold tracking-wide text-orange-500">
              Home
            </a>
          </li>
          <li>
            <a
              href="#"
              className="font-semibold tracking-wide text-zinc-800 hover:text-orange-500"
            >
              About Us
            </a>
          </li>
          <li>
            <a
              href="#"
              className="font-semibold tracking-wide text-zinc-800 hover:text-orange-500"
            >
              Process
            </a>
          </li>
          <li>
            <a
              href="#"
              className="font-semibold tracking-wide text-zinc-800 hover:text-orange-500"
            >
              Contact Us
            </a>
          </li>

          <li className="flex px-1 border-2 border-orange-500 rounded-full md:hidden items-center">
            <input
              type="text"
              placeholder="Search..."
              autoComplete="off"
              className="h-[5vh] px-3 focus:outline-none"
            />

            <button className="bg-linear-to-b from-orange-400 to-orange-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-xl">
              <FaSearchengin />
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
