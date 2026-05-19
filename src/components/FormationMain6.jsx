import React from "react";
import { Link } from "react-router-dom";
import img1 from "../assets/logo1.svg"
import img2 from "../assets/logo2.svg"
import img3 from "../assets/logo3.svg"
import img4 from "../assets/Facebook.svg"
import img5 from "../assets/Instagram.svg"
import img6 from "../assets/Twitter.svg"
import img7 from "../assets/Linked-In.svg"
import img13 from "../assets/Kathryn-Murphy.svg"

const FormationMain6 = () => {
   return (
    <>
      
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-16">

          
          <div>
            <h2 className="text-3xl font-bold mb-8">
              We will talk about:
            </h2>

            <div className="space-y-6 text-gray-700">

              <div>
                <p className="text-red-500 font-semibold mb-2">
                  — Theme 1. Aliquet lectus urna viverra in odio.
                </p>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Nulla amet, sagittis potenti rhoncus sit. Elit lectus nec pulvinar aliquet donec enim,
                  ornare. Lacus facilisi curabitur turpis varius mauris. Nisi, tempus risus, odio mi
                  suscipit sed. Curabitur faucibus porttitor quis sem lacus, arcu feugiat facilisis.
                  Commodo nunc orci vitae accumsan id.
                </p>
              </div>

              <p>
                <span className="text-red-500 font-semibold">+ Theme 2.</span>{" "}
                Orci commodo, viverra orci mollis ut euismod.
              </p>

              <p>
                <span className="text-red-500 font-semibold">+ Theme 3.</span>{" "}
                Sagittis vitae facilisi rutrum amet mauris quisque vel.
              </p>

              <p>
                <span className="text-red-500 font-semibold">+ Theme 4.</span>{" "}
                In id dolor quis nunc, urna hendrerit pharetra.
              </p>

            </div>
          </div>

          
          <div className="bg-white p-8 rounded-lg shadow-sm border">

            <p className="text-xs text-gray-400 mb-2">TIME</p>
            <p className="text-red-500 font-semibold mb-2">
              August 5, 11:00 – 14:00
            </p>
            <p className="text-sm text-gray-400 mb-6">
              Metus turpis sit lorem lacus, in elit tellus lacus.
            </p>

            <p className="text-xs text-gray-400 mb-2">PRICE</p>
            <p className="text-red-500 font-semibold mb-2">Free</p>
            <p className="text-sm text-gray-400 mb-6">
              Nulla sem adipiscing adipiscing felis fringilla.
            </p>

            <p className="text-sm text-red-500 mb-6 cursor-pointer">
              EVENT ON FACEBOOK
            </p>

            <button className="w-full bg-orange-500 text-white py-3 rounded hover:bg-orange-600 transition">
              Join the event
            </button>

          </div>

        </div>
      </section>

      
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">

          
          <div className="bg-yellow-400 p-6 rounded-lg w-fit">
            <img
              src={img13}
              alt="speaker"
              className="rounded"
            />
          </div>

          <div>
            <p className="text-sm text-gray-400 mb-2">SPEAKER</p>

            <h3 className="text-3xl font-bold mb-2">
          Kathryn Murphy
            </h3>

            <p className="text-gray-500 mb-6">
              Analyst and Marketing specialist in IT company
            </p>

            <p className="text-gray-600 text-sm mb-6 leading-relaxed">
              Mattis adipiscing aliquam eu proin metus a iaculis faucibus. Tempus curabitur
              venenatis, vulputate venenatis fermentum amet. Nisl, amet id semper semper quis commodo,
              consequat. Massa rhoncus sit morbi odio. Sit maecenas nibh consectetur vel diam.
            </p>

           
               <div className="flex gap-6 text-gray-300 text-sm mb-6">
                                                <img src={img1} alt="" />
                                                <img src={img2} alt="" />
                                                <img src={img3} alt="" />
                                              </div>
                                  
                                              
                                              <div className="flex gap-4 text-gray-400">
                                               <img src={img4} alt="" />
                                               <img src={img5} alt="" />
                                               <img src={img6} alt="" />
                                               <img src={img7} alt="" />
                                              
                                              </div>
          </div>





<section className="bg-gray-50 py-20">
  <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-20 items-start">

    
    <div>
      <p className="text-sm text-gray-400 mb-2">FOR WHOM?</p>

      <h2 className="text-2xl md:text-4xl font-bold leading-tight">
        Who will benefit from the event:
      </h2>
    </div>

    
    <div className="space-y-6 text-gray-700">

      <div className="flex items-start gap-3">
        <span className="text-red-500 mt-1">✔</span>
        <p>Specialists with more than 1 year of active work experience</p>
      </div>

      <div className="flex items-start gap-3">
        <span className="text-red-500 mt-1">✔</span>
        <p>
          Mobile app designers who want to improve their skills in solving business problems,
          creating and testing human-centered interfaces
        </p>
      </div>

      <div className="flex items-start gap-3">
        <span className="text-red-500 mt-1">✔</span>
        <p>
          Professional designers who want to feel more confident in UX
        </p>
      </div>

    </div>
  </div>
</section>


<section className="bg-gray-50 py-10">
  <div className="max-w-6xl mx-auto px-4">

    <div className="bg-[#FCD5CE] rounded-lg px-12 py-10 grid md:grid-cols-2 items-center gap-10">

      
      <div className="flex justify-center">
        <img
          src="./kartinka3.svg"
          alt=""
        />
      </div>

      
      <div>
        <h3 className="text-2xl font-bold mb-2">
          Don’t want to miss the best events?
        </h3>

        <p className="font-semibold mb-6">
          Subscribe to our newsletter!
        </p>

        <div className="flex flex-col md:flex-row gap-3 mb-3">
          <input
            type="email"
            placeholder="Your working email"
            className="px-4 py-3 border rounded w-full md:w-80"
          />

          <button className="bg-orange-500 text-white px-6 py-3 rounded">
            Subscribe
          </button>
        </div>

        <label className="flex items-center gap-2 text-sm text-gray-500">
          <input type="checkbox" className="accent-orange-500" defaultChecked />
          I agree to receive communications from Createx Online School
        </label>
      </div>

    </div>

  </div>
</section>



<section className="bg-gray-50 py-20">
  <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-start">

    
    <div>
      <p className="text-sm text-gray-400 mb-2">
        DON’T MISS THE EVENT
      </p>

      <h2 className="text-3xl font-bold mb-6">
        Leave a request
      </h2>

      <div className="flex flex-col gap-4 max-w-sm">

        <input
          type="text"
          placeholder="Your full name"
          className="border px-4 py-3 rounded"
        />

        <input
          type="email"
          placeholder="Your working email"
          className="border px-4 py-3 rounded"
        />

        <input
          type="text"
          placeholder="Your phone number"
          className="border px-4 py-3 rounded"
        />





        
        <Link to={"/events7"}>
              
        <button className="bg-orange-500 text-white py-3 rounded mt-2">
          Join the event
        </button>
                </Link>
        

        <p className="text-sm text-gray-400">
          *You will receive a link to the online lecture in an email after registration.
        </p>

      </div>
    </div>

    
    <div className="flex justify-center">
      <img
        src="./kartinka4.svg"
        alt=""
        className="w-full max-w-md mx-auto"
      />
    </div>

  </div>
</section>



        
        </div>
      </section>
    </>
  );
};

export default FormationMain6;