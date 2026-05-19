


import React from "react";

const Footer = () => {
  return (
    <>
      <section className="bg-orange-100 py-[80px] mt-[100px] lg:mt-[180px] relative overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-[20px] md:px-[60px] text-center relative z-10">
          <p className="uppercase tracking-[2px] text-[14px] text-gray-600">
            Don’t miss anything
          </p>
          <h2 className="text-[28px] md:text-[40px] font-bold mt-[15px] leading-[45px]">
            Subscribe to the Createx
            <br className="hidden md:block" />
            School announcements
          </h2>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-[15px] mt-[40px]">
            <input
              type="email"
              placeholder="Your working email"
              className="w-full sm:w-[350px] px-[20px] py-[15px] rounded-[6px] border outline-none bg-white"/>
            <button className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 duration-300 text-white px-[30px] py-[15px] rounded-[6px]">
              Subscribe
            </button>
          </div>
        </div>
        <div className="hidden lg:flex justify-between absolute bottom-0 left-0 w-full px-[50px] opacity-80">
          <img src="kartinka.svg" alt="" className="w-[250px]" />
          <img src="kartinka.svg" alt="" className="w-[250px]" />
        </div>
      </section>
      <footer className="bg-gray-900 text-gray-300 pt-[70px] pb-[30px]">
        <div className="max-w-[1200px] mx-auto px-[20px] md:px-[60px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[50px] text-center lg:text-left">
          <div>
            <h2 className="text-white text-[30px] font-bold mb-[20px]">
              CREATE<span className="text-red-500">X</span>
            </h2>
            <p className="text-[15px] leading-[28px] text-gray-400">
              Createx Online School is a leader in online studying.
              We provide high-quality courses for students worldwide.
            </p>
          </div>
          <div>
            <h3 className="text-white text-[18px] font-bold mb-[20px]">
              SITE MAP
            </h3>
            <ul className="space-y-[12px] text-[15px]">
              <li className="hover:text-white cursor-pointer duration-300">
                About Us
              </li>
              <li className="hover:text-white cursor-pointer duration-300">
                Courses
              </li>
              <li className="hover:text-white cursor-pointer duration-300">
                Events
              </li>
              <li className="hover:text-white cursor-pointer duration-300">
                Blog
              </li>
              <li className="hover:text-white cursor-pointer duration-300">
                Contacts
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-white text-[18px] font-bold mb-[20px]">
              COURSES
            </h3>
            <ul className="space-y-[12px] text-[15px]">
              <li className="hover:text-white cursor-pointer duration-300">
                Marketing
              </li>
              <li className="hover:text-white cursor-pointer duration-300">
                Management
              </li>
              <li className="hover:text-white cursor-pointer duration-300">
                HR & Recruiting
              </li>
              <li className="hover:text-white cursor-pointer duration-300">
                Design
              </li>
              <li className="hover:text-white cursor-pointer duration-300">
                Development
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-white text-[18px] font-bold mb-[20px]">
              CONTACT US
            </h3>
            <div className="space-y-[12px] text-[15px]">
              <p>(405) 555-0128</p>
              <p>hello@createx.com</p>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-[50px] pt-[25px] text-center text-[14px] text-gray-500 px-[20px]">
          © All rights reserved. Made with ❤️ by Createx Studio
        </div>

      </footer>
    </>
  );
};

export default Footer;