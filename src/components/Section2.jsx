

import img from "../assets/img.svg";

const Section2 = () => {
  return (
    <>
      <section>
        <div className="px-[20px] md:px-[60px] lg:px-[120px] xl:px-[200px] mt-[80px] lg:mt-[152px]">
          
          <div className="flex flex-col-reverse lg:flex-row items-center gap-[50px]">
            

            <div className="text-center lg:text-left">
              <p className="uppercase tracking-[2px] text-[14px]">
                About us
              </p>
              <h2 className="text-[28px] md:text-[36px] font-bold mt-[20px]">Createx Online School</h2>
              <h3 className="mt-[32px] text-[18px] md:text-[20px] font-semibold leading-[32px]">Createx Online School is a leader in online studying.We have lots of courses and programs from the mainmarket experts.</h3>
              <p className="mt-[24px] text-[15px] md:text-[16px] leading-[28px] text-gray-600">
                We provide relevant approaches to online learning,
                internships and companies in the country. Our
                educational programs help you get a new specialty
                from scratch. During your studies, we will help you
                find a job. Check the courses and online events
                that we organise.</p>
              <div lassName="flex flex-col sm:flex-row gap-[20px] mt-[30px] justify-center lg:justify-start">
                <button className="w-full sm:w-[192px] h-[52px] border border-amber-600 text-amber-600 rounded-[4px]">Explore events</button>
                <button className="w-full sm:w-[192px] h-[52px] bg-amber-600 text-white rounded-[4px]"> Browse courses</button>
              </div>
            </div>
            <div className="w-full flex justify-center">
              <img
                src={img}
                alt="Online School"
                className="w-full max-w-[500px]"/>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Section2;