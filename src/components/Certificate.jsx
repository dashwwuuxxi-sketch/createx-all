import ccc from "../assets/logo.svg"
import nnn from "../assets/logoo.svg"
import mmm from "../assets/logoa.svg"
import kkk from "../assets/image.svg"
import Footer from "./footer"
const Certificate = () => {
   return(
    <>
    <section>
        <div className=" mt-[100px]">
           <div className="flex">
          <div>
               <div>
                <p>CREATEX CERTIFICATE</p>
                <b className="text-[25px]">Your expertise will <br />be confirmed</b>
            </div>
            <div>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fugiat, <br />iusto nostrum, quidem accusantium voluptas </p>
            </div>
            <div className="flex">
                <div>
                    <img src={ccc} alt="" />
                </div>
                <div>
                    <img src={nnn} alt="" />
                </div>
                <div>
                    <img src={mmm} alt="" />
                </div>
          </div>
           </div>
                <div>
                    <img src={kkk} alt="" />
                </div>
            </div>
        </div>
    </section>
    
    </>
   )
}
export default  Certificate