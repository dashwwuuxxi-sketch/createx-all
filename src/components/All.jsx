import log from "../assets/plo.svg"
import ikon from "../assets/nima.svg"
import cop from "../assets/polo.svg"
import rty from "../assets/mak.svg"
import jol from "../assets/lob.svg"
import gap from "../assets/fgh.svg"
import zxc from "../assets/vbn.svg"
import tyu from "../assets/lk.svg"
import tut from "../assets/op.svg"
import { Link } from "react-router-dom"
const All = () => {
   return(
    <>
    <section>
        <div>
            <div className="pt-[80px] text-center pl-[345px] pr-[345px]">
                <div>
                    <div>
                        <p className="ml-[100px]">ENJOY YOUR STUDYING!</p>
                        <b className="text-[46px]">Our online courses</b>
                    </div>
                </div>
                <div className="flex gap-[32px]  ">
                    <button className="text-[#FF3F3A] border-[#FF3F3A] border-[1px] p-[10px] w-[77px]">All <sup>17</sup></button>
                    <button>Marketing <sup>4</sup></button>
                    <button>Management<sup>3</sup></button>
                    <button>HR & Recruting<sup>5</sup></button>
                    <button>Design<sup>2</sup></button>
                    <button>Development<sup>3</sup></button>
                    <input className="w-[315px]" type="text"placeholder="Search course..." />
                </div>
                <div className="pt-[60px]">
                    <div>
                      <div>
                        <div className="flex gap-[25px]">
                             <div className="bg-white w-[390px] ">
                            <img className="pb-[15px]" src={rty} alt="" />
                           <Link to={"/cody_fisher1"}>
                           <p className="bg-[#03CEA4] w-[80px] rounded-[4px] text-amber-50">Marketing</p>
                           </Link>
                            <b>The Ultimate Google Ads Training <br />Course</b>
                            <p><span className="text-[#FF4242]">$100</span> | by Jerome Bell</p>
                       </div>
                       <div className="bg-white w-[390px]">
                           <img className="pb-[15px]" src={log} alt="" />
                           <Link to={"/cody_fisher2"}>
                           <p className="text-amber-50 bg-[#5A87FC] w-[97px] rounded-[4px]">Management</p>
                           </Link>
                           <b>Prduct Management Fundamentals</b>
                           <p><span className="text-[#FF4242]">$480</span> | by Marvin McKinney</p>
                       </div>
                       <div className="bg-white w-[390px]">
                        <img className="pb-[15px]" src={cop} alt="" />
                         <Link to={"/cody_fisher3"}>
                         <p className="bg-amber-600 w-[97px] rounded-[4px] text-amber-50 ">HR & Recruting</p>
                         </Link>
                          <b >HR Management and Analytics</b>
                          <p><span className="text-[#FF4242]">$200</span> | by Leslie Alexander Li</p>
                       </div>
                        </div>
                       <div className="flex gap-[25px]">
                        
                        <div className="bg-white w-[390px]">
                                <img className="pb-[15px]" src={zxc} alt="" />                             
                         <Link to={"/cody_fisher4"}>
                         <p className="bg-[#03CEA4] w-[97px] rounded-[4px] text-amber-50 ">Marketing</p>
                         </Link>
                          <b >Brand Management & PR <br />Communications</b>
                          <p><span className="text-[#FF4242]">$530</span> | by Kristin Watson</p>
                       </div>
                       <div className="bg-white w-[390px]">
                        
                            <img className="pb-[15px]" src={jol} alt="" />
                         <Link to={"/cody_fisher5"}>
                         <p className="bg-[#F52F6E] w-[97px] rounded-[4px] text-amber-50 ">Desing</p>
                         </Link>
                          <b >Graphic Desing Basic</b>
                          <p><span className="text-[#FF4242]">$500</span> | by Guy Hawkins</p>
                       </div>
                       <div className="bg-white w-[390px]">
                        
                                 <img className="pb-[15px]" src={gap} alt="" />
                         <Link to={"/cody_fisher6"}>
                         <p className="bg-[#525457] w-[97px] rounded-[4px] text-amber-50 ">Management</p>
                         </Link>
                          <b >Business Development Management</b>
                          <p><span className="text-[#FF4242]">$400</span> | by Dianne Russell</p>                  
                       </div>
                       </div>
                <div className="flex gap-[25px]">                         
                        <div className="bg-white w-[390px]">
                           
                                 <img className="pb-[15px]" src={tut} alt="" />
                         <Link to={"/cody_fisher7"}>
                         <p className="bg-[#7772F1] w-[97px] rounded-[4px] text-amber-50 ">Development</p>
                         </Link>
                          <b >Highload Software Architecture</b>
                          <p><span className="text-[#FF4242]">$600</span> | by Brooklyn Simmons </p>
                       </div>
                       <div className="bg-white w-[390px]">
                         <img className="pb-[15px]" src={tyu} alt="" />
                         <Link to={"/cody_fisher8"}>
                         <p className="bg-[#F89828] w-[97px] rounded-[4px] text-amber-50 ">HR & Recruting</p>
                         </Link>
                          <b>Human Resources - Selection and <br />Recruitment</b>
                          <p><span className="text-[#FF4242]">$150</span> | by Kathryn Murphy </p>
                       </div>
                       <div className="bg-white w-[390px]">  
                                 
                                  <img className="pb-[15px]" src={ikon} alt="" />
                         <Link to={"/cody_fisher9"}>
                         <p className="bg-[#F52F6E] w-[97px] rounded-[4px] text-amber-50 ">Design</p>
                         </Link>
                          <b>User Experience. Human - centered <br />Desing</b>
                          <p><span className="text-[#FF4242]">$150</span> | by Cody Fisher </p>                   
                </div>
                       </div>
                    </div>
                </div>
            </div>
        </div>
        </div>
    </section>
    </>
   )
}
export default All