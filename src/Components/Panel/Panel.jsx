import Panal_img1 from "./images/Panel_img1.png";
import Panel_img2 from "./images/Panel_img2.png";
import Panel_img3 from "./images/Panel_img3.png";
import Panel_img4 from "./images/Panel_img4.png";

function Panel() {
  return (
    <div className="bg-white py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Sarlavha */}
        <div className="flex flex-col text-center items-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl text-black font-bold font-roboto max-w-md sm:max-w-xl">
            Производим 4 основных категории мебели
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-black font-medium mt-4">
            более 200 видов продуктов во всем ассортименте
          </p>
        </div>

        {/* Panel rasmlari */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6">
          <div
            className="w-full h-[241px] rounded-xl bg-cover bg-center p-4 flex gap-4 text-center"
            style={{ backgroundImage: `url(${Panal_img1})` }}
          >
            <h2 className="text-sm text-white font-bold">Комплекты</h2>
            <h3 className="text-sm text-white bg-green-800 px-2 py-1 h-7 rounded w-fit">
              15 продуктов
            </h3>
          </div>

          <div
            className="w-full h-[241px] rounded-xl bg-cover bg-center p-4 flex gap-4 text-center"
            style={{ backgroundImage: `url(${Panel_img2})` }}
          >
            <h2 className="text-sm text-white font-bold">Комплекты</h2>
            <h3 className="text-sm text-white bg-green-800 px-2 py-1 h-7 rounded w-fit">
              15 продуктов
            </h3>
          </div>

          <div
            className="w-full h-[241px] rounded-xl bg-cover bg-center p-4 flex gap-4"
            style={{ backgroundImage: `url(${Panel_img3})` }}
          >
            <h2 className="text-sm text-white font-bold">Комплекты</h2>
            <h3 className="text-sm text-white bg-green-800 px-2 py-1 h-7 rounded w-fit">
              15 продуктов
            </h3>
          </div>

          <div
            className="w-full h-[241px] rounded-xl bg-cover bg-center p-4 flex gap-4"
            style={{ backgroundImage: `url(${Panel_img4})` }}
          >
            <h2 className="text-sm text-white font-bold">Комплекты</h2>
            <h3 className="text-sm text-white bg-green-800 px-2 py-1 h-7 rounded w-fit">
              15 продуктов
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Panel;
