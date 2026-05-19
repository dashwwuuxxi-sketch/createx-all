

import img3 from "../assets/img3.svg";
import img4 from "../assets/img4.svg";
import img5 from "../assets/img5.svg";
import img6 from "../assets/img6.svg";
import img7 from "../assets/img7.svg";

const Section5 = () => {
  return (
    <>
      <section>
        <div className="mt-[100px] lg:mt-[180px] px-[20px] md:px-[60px] lg:px-[120px] xl:px-[200px]">
          <div className="text-center">
            <p className="uppercase tracking-[2px] text-[14px]">
              Our main directions
            </p>
            <h2 className="text-[28px] md:text-[35px] font-bold mt-[10px]">
              What do we teach
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[30px] mt-[60px]">
            <div className="border rounded-[10px] overflow-hidden hover:shadow-xl duration-300">
              <img src={img3} alt="" className="w-full" />
              <div className="p-[20px]">
                <button className="bg-green-100 text-green-700 px-[15px] py-[5px] rounded-[5px]">
                  Marketing
                </button>
                <p className="mt-[20px] text-gray-600 leading-[28px]">
                  Odio posuere netus quisque faucibus lectus
                  arcu donec. Eget dictum eu viverra faucibus.
                  Viverra scelerisque consequat.
                </p>
                <h3 className="mt-[20px] font-bold cursor-pointer">
                  Check courses →
                </h3>
              </div>
            </div>
            <div className="border rounded-[10px] overflow-hidden hover:shadow-xl duration-300">
              <img src={img4} alt="" className="w-full" />
              <div className="p-[20px]">
                <button className="bg-blue-100 text-blue-700 px-[15px] py-[5px] rounded-[5px]">
                  Management
                </button>
                <p className="mt-[20px] text-gray-600 leading-[28px]">
                  Odio posuere netus quisque faucibus lectus
                  arcu donec. Eget dictum eu viverra faucibus.
                  Viverra scelerisque consequat.
                </p>
                <h3 className="mt-[20px] font-bold cursor-pointer">
                  Check courses →
                </h3>
              </div>
            </div>
            <div className="border rounded-[10px] overflow-hidden hover:shadow-xl duration-300">
              <img src={img5} alt="" className="w-full" />
              <div className="p-[20px]">
                <button className="bg-orange-100 text-orange-700 px-[15px] py-[5px] rounded-[5px]">
                  HR & Recruiting
                </button>
                <p className="mt-[20px] text-gray-600 leading-[28px]">
                  Odio posuere netus quisque faucibus lectus
                  arcu donec. Eget dictum eu viverra faucibus.
                  Viverra scelerisque consequat.
                </p>
                <h3 className="mt-[20px] font-bold cursor-pointer">
                  Check courses →
                </h3>
              </div>
            </div>
            <div className="border rounded-[10px] overflow-hidden hover:shadow-xl duration-300">
              <img src={img6} alt="" className="w-full" />

              <div className="p-[20px]">
                <button className="bg-pink-100 text-pink-700 px-[15px] py-[5px] rounded-[5px]">
                  Design
                </button>
                <p className="mt-[20px] text-gray-600 leading-[28px]">
                  Odio posuere netus quisque faucibus lectus
                  arcu donec. Eget dictum eu viverra faucibus.
                  Viverra scelerisque consequat.
                </p>
                <h3 className="mt-[20px] font-bold cursor-pointer">
                  Check courses →
                </h3>
              </div>
            </div>
            <div className="border rounded-[10px] overflow-hidden hover:shadow-xl duration-300">
              <img src={img7} alt="" className="w-full" />
              <div className="p-[20px]">
                <button className="bg-violet-100 text-violet-700 px-[15px] py-[5px] rounded-[5px]">
                  Development
                </button>
                <p className="mt-[20px] text-gray-600 leading-[28px]">
                  Odio posuere netus quisque faucibus lectus
                  arcu donec. Eget dictum eu viverra faucibus.
                  Viverra scelerisque consequat.
                </p>
                <h3 className="mt-[20px] font-bold cursor-pointer">
                  Check courses →
                </h3>
              </div>
            </div>
            <div className="bg-[#F4F5F6] rounded-[10px] flex items-center justify-center min-h-[350px] text-center p-[20px]">
              <p className="text-[22px] font-bold leading-[36px]">
                New studying program
                <br />
                coming soon...
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Section5;