import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
    return (
        <header className="flex justify-between items-center px-10 py-5 border-b">
            <div className="text-2xl font-bold">
                CREATE<span className="text-red-500">X</span>
            </div>

            <nav className="flex gap-5">
                <NavLink to="/" className="hover:text-red-500">About Us</NavLink>
                <NavLink to="/courses" className="hover:text-red-500">Courses</NavLink>
                <NavLink to="/events" className="hover:text-red-500">Events</NavLink>
                <NavLink to="/blog" className="hover:text-red-500">Blog</NavLink>
                <NavLink to="/contacts" className="hover:text-red-500">Contacts</NavLink>
            </nav>

            <button className="bg-red-500 text-white px-5 py-2 rounded">
                Get consultation
            </button>
        </header>
    );
}