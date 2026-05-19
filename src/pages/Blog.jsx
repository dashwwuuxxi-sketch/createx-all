import React from "react";
import { Link } from "react-router-dom";

import img1 from "../assets/img1.svg";
import img2 from "../assets/img2.svg";
import img3 from "../assets/img3.svg";
import img4 from "../assets/img4.svg";
import img5 from "../assets/img5.svg";
import img6 from "../assets/img6.svg";
import img7 from "../assets/img7.svg";
import img8 from "../assets/img8.svg";

const Card = ({ img, children, wide }) => (
    <div className={`bg-white shadow-md rounded-xl overflow-hidden ${wide ? "col-span-2" : ""}`}>
        <img src={img} className="h-56 md:h-64 w-full object-cover" />
        <div className="p-5">{children}</div>
    </div>
);

const Blog = () => {
    return (
        <div className="max-w-7xl mx-auto px-10 py-10 text-center">
            <p className="text-sm text-gray-500">OUR BLOG</p>
            <h1 className="text-4xl font-bold mb-10">
                Createx School Journal
            </h1>

            <div className="grid grid-cols-3 gap-8">

                <Card img={img1}>
                    <p className="text-xs text-gray-500">Podcast • Marketing</p>
                    <h3 className="font-semibold mt-2">
                        What is traffic arbitrage and does it really make money?
                    </h3>
                    <h4 className="text-sm text-black mt-2">
                        Pharetra, ullamcorper iaculis viverra parturient sed id sed. Convallis proin dignissim lacus, purus gravida...
                    </h4>
                    <p className="text-xs text-gray-500 mt-2">September 4, 2020</p>

                    <Link to="/blog1" className="text-[10px]">
                        Read<span className="text-red-500">⭢</span>
                    </Link>
                </Card>

                <Card img={img2}>
                    <p className="text-xs text-gray-500">Article • SEO</p>
                    <h3 className="font-semibold mt-2">
                        How to choose the first programming language for a beginner
                    </h3>
                    <h4 className="text-sm text-black mt-2">
                        Turpis sed at magna laoreet gravida consequat tortor placerat. Gravida vitae aliquet enim egestas dui...
                    </h4>
                    <p className="text-xs text-gray-500 mt-2">August 25, 2020</p>

                    <Link to="/blog2" className="text-[10px]">
                        Read<span className="text-red-500">⭢</span>
                    </Link>
                </Card>

                <Card img={img3}>
                    <p className="text-xs text-gray-500">Video • Design</p>
                    <h3 className="font-semibold mt-2">
                        Should you choose a creative profession if you are attracted to creativity?
                    </h3>
                    <h4 className="text-sm text-black mt-2">
                        Curabitur nisl tincidunt eros venenatis vestibulum ac placerat. Tortor, viverra sed vulputate ultrices...
                    </h4>
                    <p className="text-xs text-gray-500 mt-2">July 15, 2020</p>

                    <Link to="/blog3" className="text-[10px]">
                        Read<span className="text-red-500">⭢</span>
                    </Link>
                </Card>

                <Card img={img4} wide>
                    <p className="text-xs text-gray-500">Podcast • Business</p>
                    <h3 className="font-semibold mt-2">
                        HR statistics: job search, interviews, hiring and recruiting
                    </h3>
                    <h4 className="text-sm text-black mt-2">
                        Massa, lectus nibh consectetur aliquet nunc risus aenean. Leo hac netus bibendum diam adipiscing...
                    </h4>
                    <p className="text-xs text-gray-500 mt-2">June 10, 2020</p>

                    <Link to="/blog4" className="text-[10px]">
                        Read<span className="text-red-500">⭢</span>
                    </Link>
                </Card>

                <Card img={img5}>
                    <p className="text-xs text-gray-500">Article • Marketing</p>
                    <h3 className="font-semibold mt-2">
                        What to do and who to talk to if you want feedback on the product
                    </h3>
                    <h4 className="text-sm text-black mt-2">
                        Neque a, senectus consectetur odio in aliquet nec eu. Ultricies ac nibh urna urna sagittis faucibus...
                    </h4>
                    <p className="text-xs text-gray-500 mt-2">May 2, 2020</p>

                    <Link to="/blog5" className="text-[10px]">
                        Read<span className="text-red-500">⭢</span>
                    </Link>
                </Card>

                <Card img={img6}>
                    <p className="text-xs text-gray-500">Article • Marketing</p>
                    <h3 className="font-semibold mt-2">
                        What are color profiles and how they work in graphic design
                    </h3>
                    <h4 className="text-sm text-black mt-2">
                        Aliquam vulputate hendrerit quam sollicitudin urna enim viverra gravida. Consectetur urna arcu...
                    </h4>
                    <p className="text-xs text-gray-500 mt-2">July 28, 2020</p>

                    <Link to="/blog6" className="text-[10px]">
                        Read<span className="text-red-500">⭢</span>
                    </Link>
                </Card>

                <Card img={img7}>
                    <p className="text-xs text-gray-500">Article • Management</p>
                    <h3 className="font-semibold mt-2">
                        Startup: how to build a team that will live longer than a year
                    </h3>
                    <h4 className="text-sm text-black mt-2">
                        Nisi, massa ut sit faucibus et diam. Faucibus at malesuada at justo scelerisque in nisi...
                    </h4>
                    <p className="text-xs text-gray-500 mt-2">July 15, 2020</p>

                    <Link to="/blog7" className="text-[10px]">
                        Read<span className="text-red-500">⭢</span>
                    </Link>
                </Card>

                <Card img={img8}>
                    <p className="text-xs text-gray-500">Article • Marketing</p>
                    <h3 className="font-semibold mt-2">
                        How to get customers to love your business from the start
                    </h3>
                    <h4 className="text-sm text-black mt-2">
                        Malesuada in augue mi feugiat morbi a aliquet enim. Elementum lacus, pellentesque etiam arcu...
                    </h4>
                    <p className="text-xs text-gray-500 mt-2">July 9, 2020</p>

                    <Link to="/blog8" className="text-[10px]">
                        Read<span className="text-red-500">⭢</span>
                    </Link>
                </Card>

            </div>
        </div>
    );
};

export default Blog;