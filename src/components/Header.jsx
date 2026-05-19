import { useState } from "react";
import Login from "../pages/Login"
import Person from "../assets/Person.svg"
import Logo from "../assets/Logo.svg"
import { Link } from "react-router-dom";

const Header = () => {
  const [open, setOpen] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  return (
    <>
      <header className="bg-white ">
        <div className="max-w-7xl mx-auto flex items-center justify-between py-5 px-4">

          <div className="flex items-center gap-2 text-2xl font-semibold tracking-tight">
           <h1>CREATE</h1>
           <img src={Logo} alt="" />
          </div>

          <nav className="hidden md:flex items-center gap-10 text-black ">
            <Link to={"/about_us"}>
              <li>About Us</li>
            </Link>
           <Link to={"/courses"}>
              <li>Courses</li>
           </Link>
            <a href="#events">Events</a>
            <a href="#blog">Blog</a>
            <a href="#contact" className="text-[#FF3F3A]">
              Contacts
            </a>
          </nav>

          <div className="flex items-center gap-8">

            <button className="bg-[#FF3F3A] text-white px-7 py-3 rounded">
              Get consultation
            </button>

            
            <button
              onClick={() => {
                setOpen(true);
                setIsLogin(true);
              }}
              className="flex items-center gap-2  text-[#424551]"
            >
              <img src={Person} alt="" />
               Log in / Register
            </button>

          </div>
        </div>
      </header>

      
      <Login
        isOpen={open}
        onClose={() => setOpen(false)}
        isLogin={isLogin}
        setIsLogin={setIsLogin}
      />
    </>
  );
};

export default Header;