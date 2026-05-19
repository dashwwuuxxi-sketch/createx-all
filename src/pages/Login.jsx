import { useState } from "react";
import Eye from "../assets/Eye.svg"
import Facebook from "../assets/Facebook.png"
import Google from "../assets/Google.svg"
import Twitter from "../assets/Twitter.svg"
import Linked from "../assets/Linked.svg"

const Login = ({ isOpen, onClose, isLogin, setIsLogin }) => {
  const [showPassword, setShowPassword] = useState(false);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center "
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-[486px] rounded p-10 relative"
      >
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-3xl text-gray-400"
        >
          ×
        </button>

   
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-[#1E212C] mb-5">
            {isLogin ? "Sign in" : "Sign up"}
          </h1>

          <p className="text-[#787A80] leading-8">
            {isLogin
              ? ""
              : ""}
          </p>
        </div>

       
        <form className="flex flex-col gap-5">

          {!isLogin && (
            <div>
              <label className="block mb-2 text-[#424551]">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Your full name"
                className="w-full border border-[#D7DADD] rounded p-3 outline-none"
              />
            </div>
          )}

          <div>
            <label className="block mb-2 text-[#424551]">
              Email
            </label>

            <input
              type="email"
              placeholder="Your working email"
              className="w-full border border-[#D7DADD] rounded p-3 outline-none"
            />
          </div>

          <div>
            <label className="block mb-2 text-[#424551]">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full border border-[#D7DADD] rounded p-3 outline-none"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-3"
              >
                <img src={Eye} alt="" />
              </button>
            </div>
          </div>

          {!isLogin && (
            <div>
              <label className="block mb-2 text-[#424551]">
                Confirm Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••••"
                  className="w-full border border-[#D7DADD] rounded p-3 outline-none"
                />

                <button
                  type="button"
                  className="absolute right-4 top-3"
                >
                  
                </button>
              </div>
            </div>
          )}

      
          <div className="flex items-center justify-between">

            <label className="flex items-center gap-2">
              <input type="checkbox" />
              <span className="text-[#424551]">
                Remember me
              </span>
            </label>

            {isLogin && (
              <button
                type="button"
                className="text-[#FF3F3A]"
              >
                Forgot password?
              </button>
            )}
          </div>

     
          <button className="bg-[#FF3F3A] text-white py-4 rounded font-bold">
            {isLogin ? "Sign in" : "Sign up"}
          </button>
        </form>

      
        <p className="mt-6 text-[#424551]">
          {isLogin ? (
            <>
              Don't have an account?{" "}
              <button
                onClick={() => setIsLogin(false)}
                className="text-[#FF3F3A]"
              >
                Sign up
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                onClick={() => setIsLogin(true)}
                className="text-[#FF3F3A]"
              >
                Sign in
              </button>
            </>
          )}
        </p>

        
        <div className="border-t mt-8 pt-8 text-center">
          <p className="text-[#787A80] mb-5">
            Or sign in with
          </p>

          <div className="flex justify-center gap-5 text-2xl">
  <button>
    <img src={Facebook} alt="" />
  </button>

  <button>
    <img src={Google} alt="" />
  </button>

  <button>
    <img src={Twitter} alt="" />
  </button>

  <button>
    <img src={Linked} alt="" />
  </button>
</div>
        </div>
      </div>
    </div>
  );
};

export default Login;