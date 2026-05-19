import React from "react";
import img4 from "../assets/img7.svg";
import imgav from "../assets/imgav.svg";

export default function Blog7() {
    return (
        <div className="flex gap-10 px-10 py-10 max-w-6xl mx-auto">

            {/* LEFT CONTENT */}
            <div className="flex-1 min-w-0">

                <p className="text-sm text-gray-500 mb-2">
                    Article | <span className="text-red-500">HR & Recruiting</span>
                </p>

                <h1 className="text-4xl font-bold mb-4">
                    HR statistics: job search, interviews, <br />
                    hiring and recruiting
                </h1>

                <div className="text-sm text-gray-500 flex gap-4 mb-6">
                    <span>📆 August 3, 2020</span>
                    <span>🕐4 min read</span>
                </div>

                {/* FIX IMAGE */}
                <div className="mb-6">
                    <img
                        src={img4}
                        alt=""
                        className="w-full h-auto rounded-lg block"
                    />
                </div>

                <p className="text-gray-700 mb-4">
                    Vulputate vitae pellentesque scelerisque luctus consequat mattis pellentesque dui odio. <br />
                    Interdum aenean sit malesuada ornare sed gravida rhoncus, congue. Purus auctor nullam <br />
                    diam quis est hendrerit ac euismod.
                </p>

                <p className="text-gray-500 mb-6">
                    At facilisi sapien posuere eget nunc senectus proin nullam. Tortor senectus in et sagittis, vitae diam cras dignissim. <br />
                    Varius adipiscing eget diam nisi. Orci, consectetur vulputate metus ornare pharetra, neque, fermentum. Vel nec <br />
                    rhoncus, non nunc, neque in massa. Feugiat leo nam nisl lacinia amet, odio. Mi varius viverra risus vel. <br /><br />

                    Amet, morbi sed pharetra, elit eget mi potenti. Condimentum orci interdum feugiat lectus libero duis. Nisl massa, <br />
                    elementum varius sit. Nunc felis, porttitor aliquam urna, accumsan et sed. Aliquet non sed duis diam vehicula <br />
                    rhoncus. In dictum nullam tincidunt semper pellentesque purus morbi sed. Ut aliquet velit pharetra, nisi nunc, non.
                </p>

                {/* QUOTE */}
                <div className="border-l-4 border-red-500 pl-4 italic text-gray-700 mb-6">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Justo, amet lectus quam <br />
                    viverra mus lobortis fermentum amet, eu. Pulvinar eu sed purus facilisi. Vitae id <br />
                    turpis tempus ornare turpis quis non. Congue tortor in tot euismod vulputate etiam <br />
                    eros. Vel accumsan at elit neque, ipsum.
                </div>

                {/* LIST */}
                <ul className="list-disc pl-6 text-gray-600 mb-6">
                    <li>A fermentum in morbi pretium aliquam adipiscing donec tempus.</li>
                    <li>Vulputate placerat amet pulvinar lorem nisl.</li>
                    <li>Consequat feugiat habitant gravida quisque elit bibendum id adipiscing sed.</li>
                    <li>Etiam duis lobortis in fames ultrices commodo nibh.</li>
                </ul>

                <p className="text-gray-500">
                    Enim, vel massa odio diam. Blandit massa gravida feugiat elementum id nec sed leo. Nisi in ornare lectus eget. <br />
                    Urna, risus, consectetur volutpat lorem purus. Velit aliquet nibh vitae maecenas. Consectetur neque ut aliquam eros, purus <br />
                    enim dignissim aenean vitae. Ultrices fames augue mattis tortor est justo, pharetra nibh risus. Facilisi at porttitor <br />
                    volutpat natoque proin amet, nulla. Vivamus ut lobortis sagittis curabitur tellus convallis eget netus vitae.
                </p>

            </div>

            {/* RIGHT SIDEBAR */}
            <div className="w-80 shrink-0">

                <input
                    type="text"
                    placeholder="Search blog..."
                    className="w-full border p-2 rounded mb-6"
                />

                <div className="mb-8">
                    <p className="text-sm text-gray-400 mb-2">AUTHOR</p>
                    <div className="flex items-center gap-3">
                        <img src={imgav} alt="" />
                        <div>
                            <p className="font-semibold">Kristin Watson</p>
                            <p className="text-xs text-gray-500">
                                Curator of Marketing Course
                            </p>
                        </div>
                    </div>
                </div>

                <div>
                    <p className="text-sm text-gray-400 mb-4">TRENDING ARTICLES</p>

                    <div className="space-y-4">

                        <div className="flex gap-3">
                            <div className="w-12 h-12 bg-blue-200 rounded"></div>
                            <p className="text-sm">
                                What is traffic arbitrage and does it really make money?
                            </p>
                        </div>

                        <div className="flex gap-3">
                            <div className="w-12 h-12 bg-pink-200 rounded"></div>
                            <p className="text-sm text-red-500">
                                Startup: how to build a team that will live longer than a year
                            </p>
                        </div>

                        <div className="flex gap-3">
                            <div className="w-12 h-12 bg-green-200 rounded"></div>
                            <p className="text-sm">
                                What to do if you want to get feedback on the product
                            </p>
                        </div>

                    </div>
                </div>

                <div className="mt-8">
                    <p className="text-sm text-gray-400 mb-2">TAGS</p>
                    <div className="flex flex-wrap gap-2">
                        <span className="border px-2 py-1 text-xs">#marketing</span>
                        <span className="border px-2 py-1 text-xs">#recruiting</span>
                        <span className="border px-2 py-1 text-xs text-red-500">#coding</span>
                    </div>
                </div>

            </div>
        </div>
    );
}