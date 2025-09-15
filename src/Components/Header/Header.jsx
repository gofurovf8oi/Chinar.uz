import React, { useState } from "react";
import Header_img from "./images/Header_img.svg";
import { FaWhatsapp, FaTelegramPlane } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="bg-white shadow-xl rounded-xl fixed top-0 left-0 w-full z-50">
      {/* Yuqori Kontakt + Logo qismi */}
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo va matn */}
        <div className="flex items-center gap-4">
          <img
            src={Header_img}
            alt="Chinar Logo"
            className="w-[60px] h-auto object-contain"
          />
          <div className="text-sm text-black leading-tight hidden sm:block">
            Задайте вопрос, <br />
            мы онлайн
          </div>
          <div className="flex gap-2 sm:flex">
            <a
              href="https://wa.me/998914935450"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp className="text-green-600 text-2xl hover:scale-110 transition-transform" />
            </a>
            <a
              href="https://t.me/gofurov_8oi"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaTelegramPlane className="text-blue-500 text-2xl hover:scale-110 transition-transform" />
            </a>
          </div>
        </div>

        {/* Telefon va Ish vaqti */}
        <div className="hidden sm:flex flex-col items-end text-right">
          <p className="text-sm">Звоните: 10:00 - 20:00</p>
          <a
            href="tel:+998715000000"
            className="font-bold text-lg hover:text-[#94C11F]"
          >
            +998 71 500 00 00
          </a>
        </div>

        {/* Hamburger tugma */}
        <div className="sm:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? (
              <IoClose className="text-3xl" />
            ) : (
              <GiHamburgerMenu className="text-3xl" />
            )}
          </button>
        </div>
      </div>

      {/* Mobil menyu */}
      {isMenuOpen && (
        <div className="sm:hidden px-4 pb-4 space-y-3">
          <div className="text-sm">
            <p>Задайте вопрос, мы онлайн</p>
            <div className="flex gap-2 my-2">
              <a
                href="https://wa.me/998914935450"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp className="text-green-600 text-2xl" />
              </a>
              <a
                href="https://t.me/gofurov_8oi"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaTelegramPlane className="text-blue-500 text-2xl" />
              </a>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm">Звоните: 10:00 - 20:00</p>
            <a
              href="tel:+998715000000"
              className="font-bold text-lg hover:text-[#94C11F]"
            >
              +998 71 500 00 00
            </a>
          </div>
          <nav className="flex flex-col gap-2 text-sm pt-3 border-t">
            <a href="/" className="hover:text-[#94C11F]">Главная</a>
            <a href="/about" className="hover:text-[#94C11F]">Каталог</a>
            <a href="/Kafolatlar" className="hover:text-[#94C11F]">Гарантии</a>
            <a href="/Mahsulotlar" className="hover:text-[#94C11F]">Продукты</a>
            <a href="/about" className="hover:text-[#94C11F]">О компании</a>
            <a href="#Box" className="text-gray-700 hover:text-[#94C11F]">Доставка</a>
            <a href="#Production" className="text-gray-700 hover:text-[#94C11F]">Производство</a>
            <a href="#Contacts" className="text-gray-700 hover:text-[#94C11F]">Контакты</a>
          </nav>
        </div>
      )}

      {/* Katta ekranlarda navbar menyusi */}
      <div className="bg-white py-3 border-t px-4 hidden sm:block">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center md:justify-between gap-4">
          <a href="/" className="text-gray-700 hover:text-[#94C11F]">Главная</a>
          <a href="/about" className="text-gray-700 hover:text-[#94C11F]">Каталог</a>
          <a href="/Kafolatlar" className="text-gray-700 hover:text-[#94C11F]">Гарантии</a>
          <a href="/Mahsulotlar" className="text-gray-700 hover:text-[#94C11F]">Продукты</a>
          <a href="/about" className="text-gray-700 hover:text-[#94C11F]">О компании</a>
          <a href="#Box" className="text-gray-700 hover:text-[#94C11F]">Доставка</a>
          <a href="#Production" className="text-gray-700 hover:text-[#94C11F]">Производство</a>
          <a href="#Contacts" className="text-gray-700 hover:text-[#94C11F]">Контакты</a>
        </div>
      </div>
    </div>
  );
}

export default Header;
