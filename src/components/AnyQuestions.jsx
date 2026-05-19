import React from "react";
import Img1 from "../assets/img1.svg"

export default function AnyQuestions(){
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
      
        <div className="flex justify-center">
          <img src={Img1} alt=""className="max-w-sm w-full" />
        </div>

    
        <div>
          <p className="text-sm uppercase text-black mb-2 font-bold">
            Any questions?
          </p>
          <h2 className="text-3xl font-bold mb-6">Drop us a line</h2>

          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your first name"
                className="border rounded-md px-4 py-2 w-full "
              />
            
              
              <input
                type="text"
                placeholder="Your last name"
                className="border rounded-md px-4 py-2 w-full"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <input
                type="email"
                placeholder="Your working email"
                className="border rounded-md px-4 py-2 w-full "
              />
              <input
                type="text"
                placeholder="Your phone number"
                className="border rounded-md px-4 py-2 w-full "
              />
            </div>

            <textarea
              placeholder="Your message"
              rows="4"
              className="border rounded-md px-4 py-2 w-full "
            />

            <div className="flex items-center space-x-2">
              <input type="checkbox" className="accent-orange-500" />
              <span className="text-sm text-gray-500">
           I agree to receive communications from  <br />Createx Online School
              </span>
            </div>

            <button
              type="submit"
              className="bg-orange-500 text-white px-6 py-3 rounded-md hover:bg-orange-600 transition"
            >
              Send message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}