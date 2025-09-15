import React from 'react';
import Navbar_img1 from "./images/Navbar_img1.png";
import Navbar_img2 from "./images/Navbar_img2.png";
import Navbar_img3 from "./images/Navbar_img3.jpg";

function Navbar() {
  return (
    <div className="bg-white py-4 pt-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
          
          {/* Matn qismi */}
          <div className="space-y-2 max-w-lg text-center lg:text-left">
            <h1 className="text-black text-[18px] font-extralight font-roboto">
              ---- от производителя
            </h1>
            <h2 className="text-black text-4xl font-bold font-roboto w-full lg:w-[480px]">
              Плетённая мебель для вашего бизнеса
            </h2>
            <p className="text-black text-[18px] font-extralight font-roboto w-full lg:w-[480px]">
              Представляем специальную коллекцию плетеной мебели для бизнеса – от элегантных стульев и столов для кафе и ресторанов до уютных уголков для отдыха и лаунж-зон.
            </p>
            <button className="border p-2.5 bg-[#94C11F] text-[14px] text-white font-medium font-roboto hover:bg-[#b1f504] mt-5 mb-5">
              СКАЧАТЬ КАТАЛОГ
            </button>

            {/* Checkboxlar */}
            <div className="flex space-x-2">
              <div className="flex items-center gap-2">
                <input type="checkbox" />
                <p className="text-[14px] font-extralight font-opensans">
                  Гарантия от 3 лет на всю продукцию
                </p>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" />
                <p className="text-[14px] font-extralight font-opensans">
                  Доставка от 30.000 сум до двери
                </p>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" />
                <p className="text-[14px] font-extralight font-opensans">
                  Оплата по факту просмотра мебели
                </p>
              </div>
            </div>
          </div>

          {/* Rasmlar qismi */}
          <div className="flex flex-col lg:flex-row items-center gap-4">
            {/* Asosiy katta rasm */}
            <img
              className="w-full max-w-[450px] h-[332px] object-cover rounded-2xl"
              src={Navbar_img2}
              alt="main"
            />
            {/* Pastki ikki rasm */}
            <div className="flex flex-col items-end space-y-4">
              <img
                className="w-full max-w-[165px] h-[87px] object-cover rounded-2xl"
                src={Navbar_img3}
                alt="top"
              />
              <img
                className="w-full max-w-[165px] h-[216px] object-cover rounded-2xl"
                src={Navbar_img1}
                alt="bottom"
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Navbar;
