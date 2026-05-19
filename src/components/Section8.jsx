





import img17 from "../assets/img17.svg";
import img20 from "../assets/img20.svg";
import img21 from "../assets/img21.svg";
import img22 from "../assets/img22.svg";
import img23 from "../assets/img23.svg";
import img24 from "../assets/img24.svg";
import img25 from "../assets/img25.svg";
import img26 from "../assets/img26.svg";
import img27 from "../assets/img27.svg";
import img28 from "../assets/img28.svg";
import img29 from "../assets/img29.svg";
import img30 from "../assets/img30.svg";
import img31 from "../assets/img31.svg";

const Section8 = () => {
  const companies = [
    img20,
    img21,
    img22,
    img23,
    img24,
    img25,
    img26,
    img27,
    img28,
    img29,
    img30,
    img31,
  ];

  return (
    <>
      <section className="bg-[#F4F5F6] mt-[100px] lg:mt-[180px] py-[80px]">
        <div className="px-[20px] md:px-[60px] lg:px-[120px] xl:px-[200px]">
          <div className="text-center">
            <p className="uppercase tracking-[2px] text-[14px]">
              Testimonials
            </p>
            <h2 className="text-[28px] md:text-[35px] font-bold mt-[10px]">
              What our students say
            </h2>
          </div>
          <div className="max-w-[800px] mx-auto bg-white rounded-[12px] p-[20px] md:p-[50px] mt-[60px] shadow-sm">
            <img
              src={img17}
              alt="Student testimonial"
              className="w-full"/>
          </div>
          <div className="mt-[120px]">
            <div className="text-center">
              <p className="uppercase tracking-[2px] text-[14px]">
                Best jobs for you
              </p>
              <h2 className="text-[28px] md:text-[35px] font-bold mt-[10px]">
                Our students work here
              </h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-[30px] mt-[60px] items-center">
              {companies.map((logo, index) => (
                <div
                  key={index}
                  className="flex justify-center items-center bg-white rounded-[10px] p-[20px] hover:shadow-md duration-300">
                  <img
                    src={logo}
                    alt="company logo"
                    className="max-w-full h-auto"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Section8;