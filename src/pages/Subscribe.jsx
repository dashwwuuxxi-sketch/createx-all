import React, { useState } from "react";
import img9 from "../assets/img9.svg";
import { Link } from "react-router-dom";

export default function Subscribe() {
    const [checked, setChecked] = useState(false);
    const [email, setEmail] = useState("");

    return (
        <section className="w-full py-16 px-6 md:px-20" style={{ background: "#F4F5F6" }}>
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

               
                <div className="flex justify-center">
                    <img src={img9} alt="subscribe" className="w-[350px] md:w-[420px]" />
                </div>

                <div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Want to get the best articles weekly?
                    </h2>
                    <p className="text-3xl md:text-4xl font-bold mb-8">
                        Subscribe to our newsletter!
                    </p>

                    {/* Input + button */}
                    <div className="flex flex-col md:flex-row gap-4 mb-6">
                        <input
                            type="email"
                            placeholder="Your working email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="border border-gray-300 px-4 py-3 rounded w-full outline-none"
                        />
                        <button className="bg-orange-500 text-white px-8 py-3 rounded hover:bg-orange-600 transition">
                            Subscribe
                        </button>
                    </div>

              
                    <label className="flex items-center gap-3 cursor-pointer">
                        <div
                            onClick={() => setChecked(!checked)}
                            className={`w-5 h-5 flex items-center justify-center border rounded 
              ${checked ? "bg-orange-500 border-orange-500" : "border-gray-400"}`}
                        >
                            {checked && (
                                <span className="text-white text-sm">✓</span>
                            )}
                        </div>

                        <span className="text-gray-600 text-sm">
                            I agree to receive communications from Createx Online School
                        </span>
                    </label>
                </div>
            </div>
        </section>
    );
}