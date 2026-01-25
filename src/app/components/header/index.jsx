"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import "../../styles/style.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
<header
  suppressHydrationWarning
  className={`bg-white sticky top-0 z-50 p-2 flex items-center transition-shadow duration-300 ${isScrolled ? "shadow-lg" : "shadow-sm"}`}
>      <div className="container flex items-center justify-between">
        <h1 className="text-[26px] min-[350px]:text-[28px] md:text-[30px] lg:text-[32px] xl:text-[38px] cursor-pointer text-blue-600 font-bold">
          Андижан школы №56
        </h1>

        <div className="hidden lg:flex items-center gap-4">
          <Link className="text-[17px] xl:text-[18px] hover:text-gray-500" href={"/"}>Главная</Link>
          <Link className="text-[17px] xl:text-[18px] hover:text-gray-500" href={"/courses"}>Курсы</Link>
          <Link className="text-[17px] xl:text-[18px] hover:text-gray-500" href={"/about"}>О школе</Link>
          <Link className="text-[17px] xl:text-[18px] hover:text-gray-500" href={"/brain-test"}>Тест на знание</Link>
          <Link className="text-[17px] xl:text-[18px] hover:text-gray-500" href={"/books"}>Книги</Link>
          <Link className="text-[17px] xl:text-[18px] hover:text-gray-500" href={"/contact"}>Связаться</Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button className="lg:hidden" onClick={() => setMenuOpen(true)}>
            <i className="fa-solid fa-bars fa-xl"></i>
          </button>
        </div>
      </div>

      <div className={`fixed top-0 left-0 w-64 h-full bg-gray-200 shadow-lg transform ${menuOpen ? "translate-x-0" : "-translate-x-full"} transition-transform duration-300 ease-in-out`}>
        <button className="absolute top-4 right-4 text-gray-600" onClick={() => setMenuOpen(false)}>
          <i className="fa-solid fa-xmark fa-xl"></i>
        </button>
        <nav className="flex flex-col mt-10 p-4">
          <Link href={"/"} className="py-1 text-blue-600" onClick={() => setMenuOpen(false)}>Главная страница</Link>
          <Link href={"/courses"} className="py-1 text-blue-600" onClick={() => setMenuOpen(false)}>Курсы</Link>
          <Link href={"/about"} className="py-1 text-blue-600" onClick={() => setMenuOpen(false)}>О школе</Link>
          <Link href={"/brain-test"} className="py-1 text-blue-600" onClick={() => setMenuOpen(false)}>Тест на знание</Link>
          <Link href={"/books"} className="py-1 text-blue-600" onClick={() => setMenuOpen(false)}>Книги</Link>
          <Link href={"/contact"} className="py-1 text-blue-600" onClick={() => setMenuOpen(false)}>Связаться</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
