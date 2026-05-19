
import img8 from "../assets/img8.svg";

const Section6 = () => {
  return (
    <>
      <section>
        <div className="mt-[100px] lg:mt-[180px] px-[20px] md:px-[60px] lg:px-[120px] xl:px-[200px]">
          <div className="text-center lg:text-left">
            <p className="uppercase tracking-[2px] text-[14px]">
              Studying process
            </p>
            <h2 className="text-[28px] md:text-[35px] font-bold mt-[10px]">
              That’s how we do it
            </h2>
          </div>
          <div className="flex flex-col-reverse lg:flex-row items-center gap-[50px] mt-[60px]">
            <div className="flex-1">
              <div className="border-l-4 border-amber-500 pl-[20px]">
                <p className="text-amber-600 font-bold uppercase">
                  Step 1
                </p>
                <h3 className="text-[22px] font-bold mt-[10px]">
                  Watching online video lectures
                </h3>
                <p className="text-gray-600 leading-[28px] mt-[10px]">
                  Aliquam turpis viverra quam sit interdum blandit
                  posuere pellentesque. Nisl, imperdiet gravida
                  massa neque.
                </p>
              </div>
              <div className="border-l-4 border-gray-300 pl-[20px] mt-[32px]">
                <p className="text-amber-600 font-bold uppercase">
                  Step 2
                </p>
                <h3 className="text-[22px] font-bold mt-[10px]">
                  Passing test
                </h3>
                <p className="text-gray-600 leading-[28px] mt-[10px]">
                  Facilisis pellentesque quis accumsan ultricies.
                  Eu egestas eget feugiat lacus, amet,
                  sollicitudin egestas laoreet etiam.
                </p>
              </div>
              <div className="border-l-4 border-gray-300 pl-[20px] mt-[32px]">
                <p className="text-amber-600 font-bold uppercase">
                  Step 3
                </p>
                <h3 className="text-[22px] font-bold mt-[10px]">
                  Curator’s feedback
                </h3>
                <p className="text-gray-600 leading-[28px] mt-[10px]">
                  Eget amet, enim pharetra leo egestas nisi,
                  odio imperdiet facilisis. Aliquet orci varius
                  volutpat egestas facilisi lobortis.
                </p>
              </div>
              <div className="border-l-4 border-gray-300 pl-[20px] mt-[32px]">
                <p className="text-amber-600 font-bold uppercase">
                  Step 4
                </p>
                <h3 className="text-[22px] font-bold mt-[10px]">
                  Corrections if needed
                </h3>
                <p className="text-gray-600 leading-[28px] mt-[10px]">
                  Non tempor pulvinar tincidunt aliquam.
                  Placerat ultricies malesuada dui auctor.
                </p>
              </div>
            </div>
            <div className="flex justify-center w-full lg:w-auto">
              <img
                src={img8}
                alt="Studying process"
                className="w-full max-w-[500px]"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Section6;