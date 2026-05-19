
const About = () => {
  return (
    <>
      <section>
        <header>
          <div className="pt-[33px] px-[20px] md:px-[60px] lg:px-[120px] xl:px-[200px]">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-[30px]">
              <div className="flex flex-col lg:flex-row lg:items-center gap-[30px]">
                <h2 className="text-[24px] font-bold">CREATE</h2>
                <nav>
                  <ul className="flex flex-wrap gap-[20px] lg:gap-[40px] text-[16px]">
                    <li>About Us</li>
                    <li className="text-[#FF3F3A]">Courses</li>
                    <li>Events</li>
                    <li>Blog</li>
                    <li>Contacts</li>
                  </ul>
                </nav>
              </div>
              <div className="flex flex-col sm:flex-row gap-[10px]">
                <button className="bg-[#FF3F3A] text-white px-[20px] py-[10px] rounded-[4px]">
                  Get consultation
                </button>
                <button className="border px-[20px] py-[10px] rounded-[4px]">
                  Log in/Register
                </button>
              </div>
            </div>
          </div>
        </header>
      </section>
    </>
  );
};

export default About;