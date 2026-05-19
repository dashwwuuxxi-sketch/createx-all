const Footer = () => {
    return (
        <>

            


            <footer className="bg-black text-gray-300 pt-12 pb-6">
                <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center md:text-left">


                    <div>
                        <h2 className="text-white text-xl font-bold mb-3">
                            CREATE<span className="text-red-500">X</span>
                        </h2>
                        <p className="text-sm">
                            Createx Online School is a leader in online studying.
                        </p>
                    </div>


                    <div>
                        <h3 className="text-white mb-3">SITE MAP</h3>
                        <ul className="space-y-2 text-sm">
                            <li>About Us</li>
                            <li>Courses</li>
                            <li>Events</li>
                            <li>Blog</li>
                            <li>Contacts</li>
                        </ul>
                    </div>


                    <div>
                        <h3 className="text-white mb-3">COURSES</h3>
                        <ul className="space-y-2 text-sm">
                            <li>Marketing</li>
                            <li>Management</li>
                            <li>HR & Recruiting</li>
                            <li>Design</li>
                            <li>Development</li>
                        </ul>
                    </div>


                    <div>
                        <h3 className="text-white mb-3">CONTACT US</h3>
                        <p className="text-sm">(405) 555-0128</p>
                        <p className="text-sm">hello@createx.com</p>
                    </div>

                </div>


                <div className="text-center text-sm text-gray-500 mt-10">
                    © All rights reserved. Made with ❤️ by Createx Studio
                </div>
            </footer>
        </>
    );
};

export default Footer;
