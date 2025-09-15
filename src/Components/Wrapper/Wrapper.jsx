import Wrapper_img from "./images/Wrapper_img.png";
import Wrapper_img1 from "./images/Wrapper_img1.jpg";
import Wrapper_img2 from "./images/Wrapper_img2.jpg";
import Wrapper_img3 from "./images/Wrapper_img3.jpg";
import Wrapper_img4 from "./images/Wrapper_img4.jpg";
import Wrapper_img5 from "./images/Wrapper_img5.jpg";
import Wrapper_img6 from "./images/Wrapper_img6.jpg";
import Wrapper_img7 from "./images/Wrapper_img7.jpg";
import Wrapper_img8 from "./images/Wrapper_img8.jpg";



import { useState } from "react";
import { FaHeart } from "react-icons/fa";

function Wrapper() {
  // Har bir kartochka uchun alohida like state
  const [liked1, setLiked1] = useState(false);
  const [liked2, setLiked2] = useState(false);
    const [liked3, setLiked3] = useState(false);
    const [liked4, setLiked4] = useState(false);
     const [liked5, setLiked5] = useState(false);
    const [liked8, setLiked8] = useState(false);
    const [liked6, setLiked6] = useState(false);
    const [liked7, setLiked7] = useState(false);


  return (
    <div className="bg-white py-10 pt-40">
      <div className="max-w-7xl mx-auto px-4">
        {/* Banner */}
        <div
          className="bg-white py-10 bg-cover bg-center h-[464px] rounded-xl  "
          style={{ backgroundImage: `url(${Wrapper_img})` }}
        >
          <h1 className="text-[40px] font-normal leading-[100%] tracking-normal text-white px-16">
            Комплекты плетённой мебели
          </h1> 
        </div>

        {/* Catalog */}
        <div className="mt-10">
          <h2 className="text-[40px] font-normal leading-[100%] tracking-normal text-center">
            Каталог готовых изделий
          </h2>
          <h3 className="text-[18px] font-normal leading-[100%] tracking-normal text-center pt-3">
            которые можно купить здесь и сейчас
          </h3>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-8">

          {/* 1-kartochka */}
          <div className="relative bg-white rounded-2xl shadow-md p-4 mt-8 max-w-xs mx-auto">
            <button
              onClick={() => setLiked1(!liked1)}
              className="absolute top-3 right-3 text-2xl focus:outline-none cursor-pointer"
            >
              <FaHeart
                className={`transition-colors duration-300 ${
                  liked1 ? "text-red-500" : "text-gray-400"
                }`}
              />
            </button>

            <img
              src={Wrapper_img1}
              alt="Шерона Barhat Grey"
              className="w-full h-56 object-cover rounded-lg"
            />

            <h4 className="text-lg font-semibold mt-3">Шерона Barhat Grey</h4>
            <h5 className="text-sm text-gray-500">Двухспальные кровати</h5>
            <h6 className="text-xl font-bold text-gray-900 mt-2">21 990</h6>
          </div>

          {/* 2-kartochka */}
          <div className="relative bg-white rounded-2xl shadow-md p-4 mt-8 max-w-xs mx-auto">
            <button
              onClick={() => setLiked2(!liked2)}
              className="absolute top-3 right-3 text-2xl focus:outline-none cursor-pointer"
            >
              <FaHeart
                className={`transition-colors duration-300 ${
                  liked2 ? "text-red-500" : "text-gray-400"
                }`}
              />
            </button>

            <img
              src={Wrapper_img2}
              alt="Авиньон-1"
              className="w-full h-56 object-cover rounded-lg"
            />

            <h4 className="text-lg font-semibold mt-3">Авиньон-1</h4>
            <h5 className="text-sm text-gray-500">Комоды</h5>
            <h6 className="text-xl font-bold text-gray-900 mt-2">8 990</h6>
          </div>

              <div className="relative bg-white rounded-2xl shadow-md p-4 mt-8 max-w-xs mx-auto">
            <button
              onClick={() => setLiked3(!liked3)}
              className="absolute top-3 right-3 text-2xl focus:outline-none cursor-pointer"
            >
              <FaHeart
                className={`transition-colors duration-300 ${
                  liked3 ? "text-red-500" : "text-gray-400"
                }`}
              />
            </button>

            <img
              src={Wrapper_img3}
              alt="Равенна-1 Light"
              className="w-full h-56 object-cover rounded-lg"
            />

            <h4 className="text-lg font-semibold mt-3">Равенна-1 Light</h4>
            <h5 className="text-sm text-gray-500">Комоды</h5>
            <h6 className="text-xl font-bold text-gray-900 mt-2">14 990</h6>
          </div>
         
              <div className="relative bg-white rounded-2xl shadow-md p-4 mt-8 max-w-xs mx-auto">
            <button
              onClick={() => setLiked4(!liked4)}
              className="absolute top-3 right-3 text-2xl focus:outline-none cursor-pointer"
            >
              <FaHeart
                className={`transition-colors duration-300 ${
                  liked4 ? "text-red-500" : "text-gray-400"
                }`}
              />
            </button>

            <img
              src={Wrapper_img4}
              alt="Стелла Дуб Сонома"
              className="w-full h-56 object-cover rounded-lg"
            />

            <h4 className="text-lg font-semibold mt-3">Стелла Дуб Сонома</h4>
            <h5 className="text-sm text-gray-500">Комоды</h5>
            <h6 className="text-xl font-bold text-gray-900 mt-2">8 990</h6>
          </div>

               <div className="relative bg-white rounded-2xl shadow-md p-4 mt-8 max-w-xs mx-auto">
            <button
              onClick={() => setLiked5(!liked5)}
              className="absolute top-3 right-3 text-2xl focus:outline-none cursor-pointer"
            >
              <FaHeart
                className={`transition-colors duration-300 ${
                  liked5 ? "text-red-500" : "text-gray-400"
                }`}
              />
            </button>

            <img
              src={Wrapper_img5}
              alt="Бенфлит Grey"
              className="w-full h-56 object-cover rounded-lg"
            />

            <h4 className="text-lg font-semibold mt-3">Бенфлит Grey</h4>
            <h5 className="text-sm text-gray-500">Журнальные столы</h5>
            <h6 className="text-xl font-bold text-gray-900 mt-2">7 290</h6>
          </div>

                <div className="relative bg-white rounded-2xl shadow-md p-4 mt-8 max-w-xs mx-auto">
            <button
              onClick={() => setLiked6(!liked6)}
              className="absolute top-3 right-3 text-2xl focus:outline-none cursor-pointer"
            >
              <FaHeart
                className={`transition-colors duration-300 ${
                  liked6 ? "text-red-500" : "text-gray-400"
                }`}
              />
            </button>

            <img
              src={Wrapper_img6}
              alt="Тиффани Вудлайн Крем"
              className="w-full h-56 object-cover rounded-lg"
            />

            <h4 className="text-lg font-semibold mt-3">Тиффани Вудлайн Крем</h4>
            <h5 className="text-sm text-gray-500">Письменные столы</h5>
            <h6 className="text-xl font-bold text-gray-900 mt-2">10 990</h6>
          </div>
          
                <div className="relative bg-white rounded-2xl shadow-md p-4 mt-8 max-w-xs mx-auto">
            <button
              onClick={() => setLiked7(!liked7)}
              className="absolute top-3 right-3 text-2xl focus:outline-none cursor-pointer"
            >
              <FaHeart
                className={`transition-colors duration-300 ${
                  liked7 ? "text-red-500" : "text-gray-400"
                }`}
              />
            </button>

            <img
              src={Wrapper_img7}
              alt="Валенсия Beige"
              className="w-full h-56 object-cover rounded-lg"
            />

            <h4 className="text-lg font-semibold mt-3">Валенсия Beige</h4>
            <h5 className="text-sm text-gray-500">Шкафы</h5>
            <h6 className="text-xl font-bold text-gray-900 mt-2">19 990</h6>
          </div>
                <div className="relative bg-white rounded-2xl shadow-md p-4 mt-8 max-w-xs mx-auto">
            <button
              onClick={() => setLiked8(!liked8)}
              className="absolute top-3 right-3 text-2xl focus:outline-none cursor-pointer"
            >
              <FaHeart
                className={`transition-colors duration-300 ${
                  liked8 ? "text-red-500" : "text-gray-400"
                }`}
              />
            </button>

            <img
              src={Wrapper_img8}
              alt="Лайт-3-170-240 Белый"
              className="w-full h-56 object-cover rounded-lg"
            />

            <h4 className="text-lg font-semibold mt-3">Лайт-3-170-240 Белый</h4>
            <h5 className="text-sm text-gray-500">Шкафы</h5>
            <h6 className="text-xl font-bold text-gray-900 mt-2">27 290</h6>
          </div>
           <div className="relative bg-white rounded-2xl shadow-md p-4 mt-8 max-w-xs mx-auto">
            <button
              onClick={() => setLiked1(!liked1)}
              className="absolute top-3 right-3 text-2xl focus:outline-none cursor-pointer"
            >
              <FaHeart
                className={`transition-colors duration-300 ${
                  liked1 ? "text-red-500" : "text-gray-400"
                }`}
              />
            </button>

            <img
              src={Wrapper_img1}
              alt="Шерона Barhat Grey"
              className="w-full h-56 object-cover rounded-lg"
            />

            <h4 className="text-lg font-semibold mt-3">Шерона Barhat Grey</h4>
            <h5 className="text-sm text-gray-500">Двухспальные кровати</h5>
            <h6 className="text-xl font-bold text-gray-900 mt-2">21 990</h6>
          </div>

          {/* 2-kartochka */}
          <div className="relative bg-white rounded-2xl shadow-md p-4 mt-8 max-w-xs mx-auto">
            <button
              onClick={() => setLiked2(!liked2)}
              className="absolute top-3 right-3 text-2xl focus:outline-none cursor-pointer"
            >
              <FaHeart
                className={`transition-colors duration-300 ${
                  liked2 ? "text-red-500" : "text-gray-400"
                }`}
              />
            </button>

            <img
              src={Wrapper_img2}
              alt="Авиньон-1"
              className="w-full h-56 object-cover rounded-lg"
            />

            <h4 className="text-lg font-semibold mt-3">Авиньон-1</h4>
            <h5 className="text-sm text-gray-500">Комоды</h5>
            <h6 className="text-xl font-bold text-gray-900 mt-2">8 990</h6>
          </div>

              <div className="relative bg-white rounded-2xl shadow-md p-4 mt-8 max-w-xs mx-auto">
            <button
              onClick={() => setLiked3(!liked3)}
              className="absolute top-3 right-3 text-2xl focus:outline-none cursor-pointer"
            >
              <FaHeart
                className={`transition-colors duration-300 ${
                  liked3 ? "text-red-500" : "text-gray-400"
                }`}
              />
            </button>

            <img
              src={Wrapper_img3}
              alt="Равенна-1 Light"
              className="w-full h-56 object-cover rounded-lg"
            />

            <h4 className="text-lg font-semibold mt-3">Равенна-1 Light</h4>
            <h5 className="text-sm text-gray-500">Комоды</h5>
            <h6 className="text-xl font-bold text-gray-900 mt-2">14 990</h6>
          </div>
         
              <div className="relative bg-white rounded-2xl shadow-md p-4 mt-8 max-w-xs mx-auto">
            <button
              onClick={() => setLiked4(!liked4)}
              className="absolute top-3 right-3 text-2xl focus:outline-none cursor-pointer"
            >
              <FaHeart
                className={`transition-colors duration-300 ${
                  liked4 ? "text-red-500" : "text-gray-400"
                }`}
              />
            </button>

            <img
              src={Wrapper_img4}
              alt="Стелла Дуб Сонома"
              className="w-full h-56 object-cover rounded-lg"
            />

            <h4 className="text-lg font-semibold mt-3">Стелла Дуб Сонома</h4>
            <h5 className="text-sm text-gray-500">Комоды</h5>
            <h6 className="text-xl font-bold text-gray-900 mt-2">8 990</h6>
          </div>

               <div className="relative bg-white rounded-2xl shadow-md p-4 mt-8 max-w-xs mx-auto">
            <button
              onClick={() => setLiked5(!liked5)}
              className="absolute top-3 right-3 text-2xl focus:outline-none cursor-pointer"
            >
              <FaHeart
                className={`transition-colors duration-300 ${
                  liked5 ? "text-red-500" : "text-gray-400"
                }`}
              />
            </button>

            <img
              src={Wrapper_img5}
              alt="Бенфлит Grey"
              className="w-full h-56 object-cover rounded-lg"
            />

            <h4 className="text-lg font-semibold mt-3">Бенфлит Grey</h4>
            <h5 className="text-sm text-gray-500">Журнальные столы</h5>
            <h6 className="text-xl font-bold text-gray-900 mt-2">7 290</h6>
          </div>

                <div className="relative bg-white rounded-2xl shadow-md p-4 mt-8 max-w-xs mx-auto">
            <button
              onClick={() => setLiked6(!liked6)}
              className="absolute top-3 right-3 text-2xl focus:outline-none cursor-pointer"
            >
              <FaHeart
                className={`transition-colors duration-300 ${
                  liked6 ? "text-red-500" : "text-gray-400"
                }`}
              />
            </button>

            <img
              src={Wrapper_img6}
              alt="Тиффани Вудлайн Крем"
              className="w-full h-56 object-cover rounded-lg"
            />

            <h4 className="text-lg font-semibold mt-3">Тиффани Вудлайн Крем</h4>
            <h5 className="text-sm text-gray-500">Письменные столы</h5>
            <h6 className="text-xl font-bold text-gray-900 mt-2">10 990</h6>
          </div>
          
                <div className="relative bg-white rounded-2xl shadow-md p-4 mt-8 max-w-xs mx-auto">
            <button
              onClick={() => setLiked7(!liked7)}
              className="absolute top-3 right-3 text-2xl focus:outline-none cursor-pointer"
            >
              <FaHeart
                className={`transition-colors duration-300 ${
                  liked7 ? "text-red-500" : "text-gray-400"
                }`}
              />
            </button>

            <img
              src={Wrapper_img7}
              alt="Валенсия Beige"
              className="w-full h-56 object-cover rounded-lg"
            />

            <h4 className="text-lg font-semibold mt-3">Валенсия Beige</h4>
            <h5 className="text-sm text-gray-500">Шкафы</h5>
            <h6 className="text-xl font-bold text-gray-900 mt-2">19 990</h6>
          </div>
                <div className="relative bg-white rounded-2xl shadow-md p-4 mt-8 max-w-xs mx-auto">
            <button
              onClick={() => setLiked8(!liked8)}
              className="absolute top-3 right-3 text-2xl focus:outline-none cursor-pointer"
            >
              <FaHeart
                className={`transition-colors duration-300 ${
                  liked8 ? "text-red-500" : "text-gray-400"
                }`}
              />
            </button>

            <img
              src={Wrapper_img8}
              alt="Лайт-3-170-240 Белый"
              className="w-full h-56 object-cover rounded-lg"
            />

            <h4 className="text-lg font-semibold mt-3">Лайт-3-170-240 Белый</h4>
            <h5 className="text-sm text-gray-500">Шкафы</h5>
            <h6 className="text-xl font-bold text-gray-900 mt-2">27 290</h6>
          </div>
        </div>
       </div>
      </div>
    </div>
  );
}

export default Wrapper;
