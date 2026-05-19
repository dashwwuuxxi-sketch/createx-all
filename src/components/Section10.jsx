



import img35 from "../assets/img35.svg";

const Section10 = () => {
  return (
    <>
      <section>
        <div className="flex flex-col lg:flex-row gap-[40px] pt-[80px] lg:pt-[180px] px-[20px] md:px-[60px] lg:px-[150px] items-center">
          
          <div className="w-full lg:w-1/2 flex justify-center">
            <img
              src={img35}
              alt=""
              className="w-full max-w-[500px]"
            />
          </div>

          <div className="w-full lg:w-1/2 lg:pl-[135px]">
            <h3 className="text-[16px]">
              Who we are
            </h3>

            <h1 className="text-[28px] md:text-[35px] pt-[8px] font-bold">
              Why Createx?
            </h1>

            <div className="pt-[30px] lg:pt-[40px] space-y-[18px] text-[14px] md:text-[16px]">
              
              <p>
                A fermentum in morbi pretium aliquam
                <br className="hidden md:block" />
                adipiscing donec tempus.
              </p>

              <p>
                Vulputate placerat amet pulvinar lorem nisl.
              </p>

              <p>
                Consequat feugiat habitant gravida quisque
                <br className="hidden md:block" />
                elit bibendum id adipiscing sed.
              </p>

              <p>
                Etiam duis lobortis in fames ultrices commodo nibh.
              </p>

              <p>
                Tincidunt sagittis neque sem ac eget.
              </p>

              <p>
                Ultricies amet justo et eget quisque purus
                <br className="hidden md:block" />
                vulputate dapibus tortor.
              </p>

              <button className="mt-[30px] lg:mt-[48px] bg-[#FF3F3A] text-white rounded-[5px] px-[20px] py-[10px]">
                More about us
              </button>

            </div>
          </div>

        </div>
      </section>
    </>
  );
};

export default Section10;

