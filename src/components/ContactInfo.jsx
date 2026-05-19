import Facebook from "../assets/Facebook.png"
import Twitter from "../assets/Twitter.svg";
import Subtract from "../assets/Subtract.png";
import Telegram from "../assets/Telegram.svg";
import Instagram from "../assets/Instagram.svg";
import Linked from "../assets/Linked.svg";
import Messege from "../assets/Messege.svg";
import Telephone from "../assets/Telephone.svg";
import Location from "../assets/Location.svg";
import map from "../assets/map.jpg";

const ContactInfo = () => {
  return (
    <div className="max-w-6xl mx-auto mt-[90px] px-6">
      
    
      <div className="grid md:grid-cols-2 gap-[80px] items-start">
        
        
        <div>
          <p className="text-sm text-gray-400 uppercase">Contact Info</p>
          <h2 className="text-3xl font-bold mt-[10px]">Get in touch</h2>

          <div className="space-y-6 mt-[40px]">
            
          
            <div>
              <div className="flex items-center gap-3">
                <img src={Messege} alt="" className="h-[16px]" />
                <p className="text-[13px] text-gray-500">Talk to us:</p>
              </div>
              <p className="ml-[28px]">hello@createx.com</p>
            </div>

        
            <div>
              <div className="flex items-center gap-3">
                <img src={Telephone} alt="" className="h-[18px]" />
                <p className="text-[13px] text-gray-500">Call us:</p>
              </div>
              <p className="ml-[28px]">(405) 555-0128</p>
            </div>

        
            <div>
              <div className="flex items-center gap-3">
                <img src={Location} alt="" className="h-[18px]" />
                <p className="text-[13px] text-gray-500">Address:</p>
              </div>
              <p className="ml-[28px]">
                2464 Royal Ln. Mesa, New Jersey 45463, USA
              </p>
            </div>
          </div>

          
          <div className="mt-[40px]">
            <p className="text-sm font-semibold text-gray-500 uppercase">
              Follow us:
            </p>

            <div className="flex gap-6 mt-[20px]">
              <img src={Facebook} alt="" />
              <img src={Twitter} alt="" />
              <img src={Subtract} alt="" />
              <img src={Telegram} alt="" />
              <img src={Instagram} alt="" />
              <img src={Linked} alt="" />
            </div>
          </div>
        </div>

   
        <div>
          <img src={map} alt="map" className=" h-[350px]  rounded-xl mr-[150px] " />
        </div>

      </div>
    </div>
  );
};

export default ContactInfo;