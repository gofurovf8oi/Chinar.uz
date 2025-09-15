import Counter from "../Counter/Counter"; 
 function Sidebar() {
  return (
    <section className="bg-white py-10">
      <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row gap-10">
        
        {/* Matn qismi */}
        <div className="lg:w-1/2">
          <h2 className="text-2xl font-bold mb-4">О нас</h2>
          <p className="text-gray-700 mb-4">
            Наша компания ООО "Firdaus Mebel" успешно работает на мебельном рынке с 2008 года,
            на протяжении этих лет мы накопили бесценный практический опыт. До мелочей
            отрабатывались все технологические и производственные процессы, отшлифовывалось
            каждое движение.
          </p>
          <p className="text-gray-700">
            Мы предлагаем МЕБЕЛЬ под брендом "CHINAR" из искусственного ротанга с большим ассортиментом,
            а также постоянно пополняется коллекция.
          </p>
        </div>

        {/* Statistik kartalar qismi */}
        <div className="lg:w-1/2 grid grid-cols-2 gap-4">
          <div className="bg-gray-100 rounded-lg p-6 text-center">
            <h3 className="text-3xl font-semibold"><Counter target={60} />+</h3>
            <p className="text-gray-600 mt-2">сотрудников</p>
          </div>
          <div className="bg-gray-100 rounded-lg p-6 text-center">
            <h3 className="text-3xl font-semibold"><Counter target={7} />+</h3>
            <p className="text-gray-600 mt-2">стран для экспорта</p>
          </div>
          <div className="bg-gray-100 rounded-lg p-6 text-center">
            <h3 className="text-3xl font-semibold"><Counter target={16} />+</h3>
            <p className="text-gray-600 mt-2">лет опыта</p>
          </div>
          <div className="bg-gray-100 rounded-lg p-6 text-center">
            <h3 className="text-3xl font-semibold"><Counter target={60000} />+</h3>
            <p className="text-gray-600 mt-2">довольных клиентов</p>
          </div>
          <div className="bg-gray-100 rounded-lg p-6 text-center col-span-2">
            <h3 className="text-3xl font-semibold"><Counter target={200} />+</h3>
            <p className="text-gray-600 mt-2">видов продуктов</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Sidebar;
