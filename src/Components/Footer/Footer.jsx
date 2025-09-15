import { Accordion, AccordionItem } from "@szhsin/react-accordion";
import { FiPlus, FiMinus } from "react-icons/fi";
import { FaWhatsapp, FaTelegramPlane } from "react-icons/fa";
import Footer_img from "./images/Footer_img.png";

function Footer() {
  return (
    <div className="bg-white py-10">
      <div className="max-w-7xl mx-auto px-4">
        {/* Title */}
        <div  id="Box" className="max-w-3xl">
          <h1 className="font-bold text-3xl">
            ДОСТАВКА ПО ВСЕМУ МИРУ, ОПЛАТА ПО ФАКТУ ОСМОТРА У ВАС ДОМА
          </h1>
        </div>

        {/* Delivery & Payment Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mt-8">
          <div className="w-full bg-[#94C11F] rounded-md p-6">
            <h2 className="font-semibold text-xl mb-2">Условия доставки</h2>
            <p className="font-extralight">
              Доставка по Ташкенту от 30.000 сум. Отправляем мебель в другие города
              Узбекистана, условия доставки обсуждается индивидуально. Доставка до
              клиента производиться нашими сотрудниками, которые также помогут
              поднять и собрать мебель.
            </p>
          </div>

          <div className="w-full bg-[#94C11F] rounded-md p-6">
            <h2 className="font-semibold text-xl mb-2">Способы оплаты</h2>
            <p className="font-extralight">
              Любая форма оплаты — безналичные, наличные и перечислением. Вы можете
              оплатить 100% стоимости товара или внести 10% от общей суммы,
              оставшуюся часть оплатить уже после осмотра и привоза мебели к вам
              домой.
            </p>
          </div>
        </div>

        {/* Accordion */}
        <div className="mt-12">
          <h1 className="font-bold text-3xl text-center mb-6">
            ВОПРОСЫ КОТОРЫЕ ЗАДАЮТ НАМ ОЧЕНЬ ЧАСТО
          </h1>

          <Accordion transition transitionTimeout={200}>
            <AccordionItem
              header={({ state }) => (
                <div className="flex items-center py-4 border-b cursor-pointer">
                  <span className="font-semibold text-lg">
                    Какие условия доставки?
                  </span>
                  <span className="ml-auto">
                    {state.isEnter ? (
                      <FiMinus className="text-green-500" />
                    ) : (
                      <FiPlus className="text-green-500" />
                    )}
                  </span>
                </div>
              )}
            >
              <p className="py-4 text-gray-700">
                Доставка по Ташкенту от 30.000 сум. Отправляем мебель в другие города
                Узбекистана, условия доставки обсуждается индивидуально. Доставка до
                клиента производиться нашими сотрудниками, которые также помогут
                поднять и собрать мебель.
              </p>
            </AccordionItem>

            <AccordionItem
              header={({ state }) => (
                <div className="flex items-center py-4 border-b cursor-pointer">
                  <span className="font-semibold text-lg">
                    Какие есть способы оплаты?
                  </span>
                  <span className="ml-auto">
                    {state.isEnter ? (
                      <FiMinus className="text-green-500" />
                    ) : (
                      <FiPlus className="text-green-500" />
                    )}
                  </span>
                </div>
              )}
            >
              <p className="py-4 text-gray-700">
                Любая форма оплаты — безналичные, наличные и перечислением. Вы можете
                оплатить 100% стоимости товара или внести 10% от общей суммы,
                оставшуюся часть оплатить уже после осмотра и привоза мебели к вам
                домой.
              </p>
            </AccordionItem>

            <AccordionItem
              header={({ state }) => (
                <div className="flex items-center py-4 border-b cursor-pointer">
                  <span className="font-semibold text-lg">
                    Можно ли заказать доставку в регионы?
                  </span>
                  <span className="ml-auto">
                    {state.isEnter ? (
                      <FiMinus className="text-green-500" />
                    ) : (
                      <FiPlus className="text-green-500" />
                    )}
                  </span>
                </div>
              )}
            >
              <p className="py-4 text-gray-700">
                Да, мы отправляем мебель в разные города Узбекистана. Условия доставки
                обсуждаются индивидуально.
              </p>
            </AccordionItem>

            <AccordionItem
              header={({ state }) => (
                <div className="flex items-center py-4 border-b cursor-pointer">
                  <span className="font-semibold text-lg">
                    Кто поднимает и собирает мебель?
                  </span>
                  <span className="ml-auto">
                    {state.isEnter ? (
                      <FiMinus className="text-green-500" />
                    ) : (
                      <FiPlus className="text-green-500" />
                    )}
                  </span>
                </div>
              )}
            >
              <p className="py-4 text-gray-700">
                Наши сотрудники доставляют мебель до клиента, помогают поднять и
                собрать её.
              </p>
            </AccordionItem>
          </Accordion>
        </div>

        {/* Contact */}
        <div id="Contacts">
          <h1 className="font-bold text-3xl mt-12">Остались вопросы?</h1>
          <button className="border p-2.5 bg-[#94C11F] text-[14px] text-white font-medium font-roboto hover:bg-[#b1f504] mt-5 mb-5">
            ЗАДАТЬ ВОПРОС
          </button>
        </div>

        {/* Footer Bottom */}
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          {/* Logo va matn */}
          <div className="flex items-center gap-4">
            <img
              src={Footer_img}
              alt="Chinar Logo"
              className="w-[60px] h-auto object-contain"
            />
            <div className="text-sm text-black leading-tight">
              Задайте вопрос, <br />
              мы онлайн
            </div>
            <div className="flex gap-2">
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
          <div className="flex flex-col items-center sm:items-end text-center sm:text-right">
            <p className="text-sm">Звоните: 10:00 - 20:00</p>
            <a
              href="tel:+998715000000"
              className="font-bold text-lg hover:text-[#94C11F]"
            >
              +998 71 500 00 00
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
