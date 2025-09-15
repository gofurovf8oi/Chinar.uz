import { Link } from 'react-router-dom';
import Aside_img from "./images/Aside_img.png"

function Aside() {
  return (
    <div className="bg-white py-4 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">

        <div className='flex flex-col justify-center items-center space-y-2'>
          <h1 className='text-4xl font-bold'>
            Каталог готовых изделий
          </h1>
          <h2 className='text-[16px]'>
            которые можно купить здесь и сейчас
          </h2>

          <div className="flex flex-wrap justify-center gap-4 text-sm pt-3">
            <Link to="/" className="hover:text-white hover:bg-black rounded-xl p-2.5">Главная</Link>
            <Link to="/catalog" className="hover:text-white hover:bg-black rounded-xl p-2.5">Каталог</Link>
            <Link to="/guarantees" className="hover:text-white hover:bg-black rounded-xl p-2.5">Гарантии</Link>
            <Link to="/products" className="hover:text-white hover:bg-black rounded-xl p-2.5">Продукты</Link>
          </div>
        </div>

        {/* 🟩 Responsiv flex-wrap qilingan */}
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6 place-items-center">
          <div className="border border-gray-300 w-[280px] flex flex-col justify-center p-2.5 shadow-xl transform transition duration-300 hover:scale-105 cursor-pointer">
            <img className="w-[280px] h-[265px] bg-gray-300 rounded-[7px]" src={Aside_img} alt="" />
            <h3 className="text-black text-[14px] font-bold pt-2.5">Стул Венеция</h3>
            <h4 className="text-[12px] text-gray-600 font-extralight">Белый</h4>
          </div>

          <div className="border border-gray-300 w-[280px] flex flex-col justify-center p-2.5 shadow-xl transform transition duration-300 hover:scale-105 cursor-pointer">
            <img className="w-[280px] h-[265px] bg-gray-300 rounded-[7px]" src={Aside_img} alt="" />
            <h3 className="text-black text-[14px] font-bold pt-2.5">Стул ALLY VBP-206</h3>
            <h4 className="text-[12px] text-gray-600 font-extralight">Светло бежевый</h4>
          </div>

          <div className="border border-gray-300 w-[280px] flex flex-col justify-center p-2.5 shadow-xl transform transition duration-300 hover:scale-105 cursor-pointer">
            <img className="w-[280px] h-[265px] bg-gray-300 rounded-[7px]" src={Aside_img} alt="" />
            <h3 className="text-black text-[14px] font-bold pt-2.5">Стул Рио</h3>
            <h4 className="text-[12px] text-gray-600 font-extralight">Велюрово синий</h4>
          </div>

          <div className="border border-gray-300 w-[280px] flex flex-col justify-center p-2.5 shadow-xl transform transition duration-300 hover:scale-105 cursor-pointer">
            <img className="w-[280px] h-[265px] bg-gray-300 rounded-[7px]" src={Aside_img} alt="" />
            <h3 className="text-black text-[14px] font-bold pt-2.5">Стул Виктория</h3>
            <h4 className="text-[12px] text-gray-600 font-extralight">Желтый</h4>
          </div>

          <div className="border border-gray-300 w-[280px] flex flex-col justify-center p-2.5 shadow-xl transform transition duration-300 hover:scale-105 cursor-pointer">
            <img className="w-[280px] h-[265px] bg-gray-300 rounded-[7px]" src={Aside_img} alt="" />
            <h3 className="text-black text-[14px] font-bold pt-2.5">Стул Венеция</h3>
            <h4 className="text-[12px] text-gray-600 font-extralight">Белый</h4>
          </div>

          <div className="border border-gray-300 w-[280px] flex flex-col justify-center p-2.5 shadow-xl transform transition duration-300 hover:scale-105 cursor-pointer">
            <img className="w-[280px] h-[265px] bg-gray-300 rounded-[7px]" src={Aside_img} alt="" />
            <h3 className="text-black text-[14px] font-bold pt-2.5">Стул ALLY VBP-206</h3>
            <h4 className="text-[12px] text-gray-600 font-extralight">Светло бежевый</h4>
          </div>

          <div className="border border-gray-300 w-[280px] flex flex-col justify-center p-2.5 shadow-xl transform transition duration-300 hover:scale-105 cursor-pointer">
            <img className="w-[280px] h-[265px] bg-gray-300 rounded-[7px]" src={Aside_img} alt="" />
            <h3 className="text-black text-[14px] font-bold pt-2.5">Стул Рио</h3>
            <h4 className="text-[12px] text-gray-600 font-extralight">Велюрово синий</h4>
          </div>

          <div className="border border-gray-300 w-[280px] flex flex-col justify-center p-2.5 shadow-xl transform transition duration-300 hover:scale-105 cursor-pointer">
            <img className="w-[280px] h-[265px] bg-gray-300 rounded-[7px]" src={Aside_img} alt="" />
            <h3 className="text-black text-[14px] font-bold pt-2.5">Стул Виктория</h3>
            <h4 className="text-[12px] text-gray-600 font-extralight">Желтый</h4>
          </div>
        </div>
        <div className='flex justify-center mt-3.5'>
 <button className=" border p-2.5 bg-[#94C11F] text-[14px] text-white font-medium font-roboto hover:bg-[#b1f504] mt-5 mb-5 ">
              СКАЧАТЬ КАТАЛОГ
            </button>
        </div>
        
      </div>
    </div>
  )
}

export default Aside;
