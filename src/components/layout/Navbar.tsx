"use client";

export default function Navbar() {
    return(
         <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md shadow z-50">
            <ul className="flex justify-center space-x-8 py-4 text-sm font-medium"> 
                <li><a href="#home" className="hover:text-blue-600 transition">Home</a></li>
                <li><a href="#about" className="hover:text-blue-600 transition">About</a></li>
                <li><a href="#features" className="hover:text-blue-600 transition">Features</a></li>
                <li><a href="#contact" className="hover:text-blue-600 transition">Contact</a></li>
            </ul>
         </nav>
    )
}