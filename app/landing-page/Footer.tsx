import React from 'react';
import Link from 'next/link';
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from 'react-icons/fa';


const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Rotaract Club of SPIT</h3>
            <p className="text-sm">Empowering youth, serving communities, and fostering leadership since 2012.</p>
          </div>
          <div>
            <h4 className="text-md font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-sm hover:text-blue-600 transition-colors">Home</Link></li>
              <li><Link href="/about" className="text-sm hover:text-blue-600 transition-colors">About Us</Link></li>
              <li><Link href="/projects" className="text-sm hover:text-blue-600 transition-colors">Projects</Link></li>
              <li><Link href="/events" className="text-sm hover:text-blue-600 transition-colors">Events</Link></li>
              <li><Link href="/contact" className="text-sm hover:text-blue-600 transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-md font-semibold mb-4">Contact Us</h4>
            <address className="not-italic text-sm space-y-2">
              <p>Bhavans Campus, Old D N Nagar,</p>
              <p>Munshi Nagar, Andheri West,</p>
              <p>Mumbai, Maharashtra 400058</p>
              <p className="mt-2">Email: <a href="mailto:rotaractspit2021@gmail.com" className="hover:text-blue-600 transition-colors">rotaractspit2021@gmail.com</a></p>
            </address>
          </div>
          <div>
            <h4 className="text-md font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-blue-800 hover:text-blue-600 transition-colors">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="text-blue-800 hover:text-blue-600 transition-colors">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="text-blue-800 hover:text-blue-600 transition-colors">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="text-blue-800 hover:text-blue-600 transition-colors">
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-blue-300 text-sm text-center">
          <p>&copy; {new Date().getFullYear()} Rotaract Club of SPIT. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

