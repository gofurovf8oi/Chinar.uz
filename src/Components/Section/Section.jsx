import Section_img1 from "./images/Section_img1.png" 
import Section_img2 from "./images/Section_img2.png"
import Section_img3 from './images/Section_img3.png'
import Section_img4 from './images/Section_img4.png'
import Section_img5 from './images/Section_img5.png'
import Section_img6 from './images/Section_img6.png'
import Section_img7 from './images/Section_img7.png'
import Section_img8 from './images/Section_img8.png'
import Section_img9 from './images/Section_img9.png'
import Section_img10 from "./images/Section_img10.png"
import Counter from "../Counter/Counter";
function Section() {
  return (
    <div className="py-10 px-4 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          С 2008 года мы сделали более <br /> 100 000 мебели
        </h1>
        <h2 className="text-lg text-gray-600">
          Разной сложности и конфигурации
        </h2>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        <div className="bg-green-600 rounded-xl overflow-hidden shadow-md">
          <h3 className="text-white p-4 text-sm font-medium">
            Плетеная мебель часто используется в садах, на террасах и балконах
          </h3>
          <img src={Section_img1} alt="Терраса" className="w-full h-56 object-cover" />
        </div>

        <div className="bg-green-600 rounded-xl overflow-hidden shadow-md">
          <h3 className="text-white p-4 text-sm font-medium">
            Плетеные диваны и кресла могут добавить легкости и элегантности гостиной
          </h3>
          <img src={Section_img2} alt="Гостиная" className="w-full h-56 object-cover" />
        </div>

        <div className="bg-green-600 rounded-xl overflow-hidden shadow-md">
          <h3 className="text-white p-4 text-sm font-medium">
            Мебель для кухни и столовой комнаты
          </h3>
          <img src={Section_img3} alt="Кухня" className="w-full h-56 object-cover" />
        </div>

        <div className="bg-green-600 rounded-xl overflow-hidden shadow-md">
          <h3 className="text-white p-4 text-sm font-medium">
            Плетеные мебели могут добавить спальне нотку романтики и естественности.
          </h3>
          <img src={Section_img4} alt="Спальня" className="w-full h-56 object-cover" />
        </div>

        <div className="bg-green-600 rounded-xl overflow-hidden shadow-md">
          <h3 className="text-white p-4 text-sm font-medium">
            Комплекты мебели для ресторанов и кафе
          </h3>
          <img src={Section_img5} alt="Кафе" className="w-full h-56 object-cover" />
        </div>

        <div className="bg-green-600 rounded-xl overflow-hidden shadow-md">
          <h3 className="text-white p-4 text-sm font-medium">
            Плетеное кресло-качалка может стать идеальным местом для отдыха в любом уголке дома или сада.
          </h3>
          <img src={Section_img6} alt="Кресло-качалка" className="w-full h-56 object-cover" />
        </div>
      </div>

      {/* New Collection Section */}
      <div className="space-y-6 text-center">
        <h4 className="text-3xl font-semibold text-black">
          Новая летняя коллекция от Chinar для вашего дома и заведения
        </h4>

        {/* Large Banner */}
        <div>
          <img
            src={Section_img7}
            alt="Летняя коллекция"
            className="w-full max-h-[600px] object-cover rounded-xl shadow"
          />
        </div>

        {/* Two side-by-side images */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <img
            src={Section_img8}
            alt="Коллекция 1"
            className="w-full h-[400px] object-cover rounded-xl shadow"
          />
          <img
            src={Section_img9}
            alt="Коллекция 2"
            className="w-full h-[400px] object-cover rounded-xl shadow"
          />
        </div>
    <div className="flex flex-col md:flex-row items-center justify-between gap-8 px-6 py-10 max-w-7xl mx-auto">
      
      {/* Yozuvlar - Chap tomon */}
      <div className="flex-1 text-start">
        <h5 className="text-3xl font-semibold">
          <Counter target={200} />+ проектов в фото каталоге
        </h5>
        <h6 className="mt-2 text-lg text-gray-600">Скачайте прямо сейчас</h6>

        <div className="flex flex-col sm:flex-row gap-4 mt-6">
          <input
            className="p-[10px] rounded-[12px] border border-transparent shadow-[0px_2px_2px_2px_rgba(0,0,0,0.1)] transition-all duration-[3000ms] ease-in-out focus:border-green-600 all-unset"
            type="text"
            placeholder="Ваше имя"
          />
          <input
            className="p-[10px] rounded-[12px] border border-transparent shadow-[0px_2px_2px_2px_rgba(0,0,0,0.1)] transition-all duration-[3000ms] ease-in-out focus:border-green-600 all-unset"
            type="tel"
            placeholder="+998"
          />
          <button className="bg-green-600 text-white px-6 py-3 rounded-[12px] hover:bg-green-700 transition">
            СКАЧАТЬ КАТАЛОГ
          </button>
        </div>
      </div>

      {/* Rasm - O‘ng tomon */}
      <div className="flex-1">
        <img src={Section_img10} alt="Catalog Preview" className="w-[868px] h-[525px] " />
      </div>
    </div>
      </div>
        </div>
    
  );
}

export default Section;
