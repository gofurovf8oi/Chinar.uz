import Box_img0 from "./images/Box_img0.jpg"
import Box_img1 from "./images/Box_img1.png"
import Box_img2 from "./images/Box_img2.png"
import Box_img3 from "./images/Box_img3.jpg"
import Box_img4 from "./images/Box_img4.jpg"
import Box_img5 from "./images/Box_img5.jpg"
import Box_img6 from "./images/Box_img6.jpg"
import Box_img7 from "./images/Box_img7.jpg"
import Box_img8 from "./images/Box_img8.jpg"
import Box_img9 from "./images/Box_img9.jpg"
import Box_img10 from "./images/Box_img10.png"
import Box_img11 from "./images/Box_img11.jpg"
import Box_img12 from "./images/Box_img12.jpg"
import Box_img13 from "./images/Box_img13.jpg"
import Box_img14 from "./images/Box_img14.jpg"
import Box_img15 from "./images/Box_img15.png"
import Box_img16 from "./images/Box_img16.jpg"
import Box_img17 from "./images/Box_img17.jpg"
import Box_img18 from "./images/Box_img18.jpg"
import Box_img19 from "./images/Box_img19.jpg"
import Box_img20 from "./images/Box_img20.jpg"
import Box_img21 from "./images/Box_img21.png"
import Box_img22 from "./images/Box_img22.png"
import Box_img24 from "./images/Box_img24.png"
import Box_img25 from "./images/Box_img25.png"
import Box_img from "./images/Box_img.png"
import Box_images from "./images/Box_images.png"



const images = [
  Box_img0, Box_img1, Box_img2, Box_img3, Box_img4,
  Box_img5, Box_img6, Box_img7, Box_img8, Box_img9,
  Box_img10, Box_img11, Box_img12, Box_img13, Box_img14,
  Box_img15, Box_img16, Box_img17, Box_img18, Box_img19,
  Box_img20
]

function Box() {
  return (
    <div  className="bg-white py-10">
      <div className="max-w-7xl mx-auto relative px-4">

        {/* Matn */}
        <div className="absolute left-1/2 top-0 transform -translate-x-1/2 -translate-y-5 bg-white px-2">
          <span className="font-bold text-lg whitespace-nowrap">
            ЗА 16 ЛЕТ БОЛЕЕ 50 ПАРТНЕРОВ
          </span>
        </div>

        {/* Chiziq va nuqtalar */}
        <div className="flex items-center justify-between relative mb-8">
          {/* Chap nuqta + yil */}
          <div className="flex flex-col items-center">
            <span className="text-gray-500 text-sm mb-2">2008</span>
            <span className="w-3 h-3 bg-black rounded-full"></span>
          </div>

          {/* Chiziq */}
          <div className="absolute top-[calc(50%+0.75rem)] left-[0.375rem] right-[0.375rem] border-t border-dotted border-gray-400"></div>

          {/* O‘ng nuqta + yil */}
          <div className="flex flex-col items-center">
            <span className="text-black font-bold text-sm mb-2">2024</span>
            <span className="w-3 h-3 bg-black rounded-full"></span>
          </div>
        </div>

        {/* Rasmlar grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-3 justify-items-center">
          {images.map((img, i) => (
            <div
              key={i}
              className="w-[120px] h-[120px] sm:w-[140px] sm:h-[140px] flex items-center justify-center border border-gray-400 rounded-xl shadow-sm"
            >
              <img
                src={img}
                alt={`logo-${i}`}
                className="max-w-full max-h-full object-contain rounded-xl"
              />
            </div>
          ))}
        </div>

        {/* Pastdagi matn */}
        <div id="Production" className="max-w-2xl mt-8">
          <h1 className="font-bold text-3xl">
            Мы тщательно контролируем качество производства, обеспечивая долговечность нашей мебели на срок свыше 10 лет.
          </h1>
          <h2 className="pt-2.5 text-lg">
            Производство состоит из 7 этапов.
          </h2>
        </div>
<div className="mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
  <div className="rounded-lg border border-[#94C11F4D] bg-[#94C11F4D] flex flex-col">
    <h3 className="text-sm font-semibold leading-tight p-3">
      Выбор и подготовка материалов
    </h3>
    <img
      className="w-full h-40 rounded-b-lg object-cover"
      src={Box_img21}
      alt=""
    />
  </div>

  <div className="rounded-lg border border-[#94C11F4D] bg-[#94C11F4D] flex flex-col">
    <h3 className="text-sm font-semibold leading-tight p-3">
      Создание каркаса
    </h3>
    <img
      className="w-full h-40 rounded-b-lg object-cover"
      src={Box_img22}
      alt=""
    />
  </div>

  <div className="rounded-lg border border-[#94C11F4D] bg-[#94C11F4D] flex flex-col">
    <h3 className="text-sm font-semibold leading-tight p-3">
      Плетение
    </h3>
    <img
      className="w-full h-40 rounded-b-lg object-cover"
      src={Box_img24}
      alt=""
    />
  </div>

  <div className="rounded-lg border border-[#94C11F4D] bg-[#94C11F4D] flex flex-col">
    <h3 className="text-sm font-semibold leading-tight p-3">
      Обработка и окраска
    </h3>
    <img
      className="w-full h-40 rounded-b-lg object-cover"
      src={Box_img25}
      alt=""
    />
  </div>

  <div className="rounded-lg border border-[#94C11F4D] bg-[#94C11F4D] flex flex-col">
    <h3 className="text-sm font-semibold leading-tight p-3">
      Сборка
    </h3>
    <img
      className="w-full h-40 rounded-b-lg object-cover"
      src={Box_images}
      alt=""
    />
  </div>

  <div className="rounded-lg border border-[#94C11F4D] bg-[#94C11F4D] flex flex-col">
    <h3 className="text-sm font-semibold leading-tight p-3">
      Контроль качества
    </h3>
    <img
      className="w-full h-40 rounded-b-lg object-cover"
      src={Box_img}
      alt=""
    />
  </div>
</div>

      </div>
    </div>
  )
}

export default Box
