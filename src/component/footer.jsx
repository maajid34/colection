import React from "react";
import { FaFacebookF, FaWhatsapp, FaInstagram, FaSkype, FaYoutube } from "react-icons/fa";
import { MdLocationOn, MdPhoneAndroid } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white text-sm">
      {/* Newsletter Section */}
      <div className="bg-gray-800 py-6 px-4 sm:px-10 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-center md:text-left">
          <h3 className="text-white text-lg font-semibold">Join our newsletter and get offers</h3>
          <p className="text-gray-300 text-sm">Sign up our newsletter</p>
        </div>
        <div className="flex w-full md:w-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full md:w-72 px-4 py-2 rounded-l text-black"
          />
          <button className="bg-red-600 hover:bg-red-700 px-6 py-2 rounded-r text-white font-semibold">
            SUBSCRIBE
          </button>
        </div>
      </div>

      {/* Footer Main Section */}
      <div className="py-10 px-4 sm:px-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 bg-gray-900 text-gray-300">
        {/* About Us */}
        <div>
          <h4 className="text-white font-semibold mb-3">ABOUT US</h4>
          <p className="text-sm mb-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris aliquet lacinia nulla ut laoreet.
          </p>
          <div className="flex space-x-4 text-xl">
            <FaFacebookF />
            <FaWhatsapp />
            <FaInstagram />
            <FaSkype />
            <FaYoutube />
          </div>
        </div>

        {/* Information */}
        <div>
          <h4 className="text-white font-semibold mb-3">INFORMATION</h4>
          <ul className="space-y-1">
            <li>About</li>
            <li>Delivery Information</li>
            <li>Privacy Policy</li>
            <li>Sales</li>
            <li>Terms & Conditions</li>
            <li>EMI Payment</li>
          </ul>
        </div>

        {/* Account */}
        <div>
          <h4 className="text-white font-semibold mb-3">ACCOUNT</h4>
          <ul className="space-y-1">
            <li>My Account</li>
            <li>My Orders</li>
            <li>Returns</li>
            <li>Shipping</li>
            <li>Wishlist</li>
            <li>Account Details</li>
          </ul>
        </div>

        {/* Store */}
        <div>
          <h4 className="text-white font-semibold mb-3">STORE</h4>
          <ul className="space-y-1">
            <li>Affiliate</li>
            <li>Discounts</li>
            <li>Sale</li>
            <li>Contact</li>
            <li>All Collections</li>
          </ul>
        </div>

        {/* Contact Us */}
        <div>
          <h4 className="text-white font-semibold mb-3">CONTACT US</h4>
          <p className="mb-2">
            If you have any query, please contact us <br />
            <span className="text-red-400">needus24@gmail.com</span>
          </p>
          <div className="flex items-center gap-2 mb-1">
            <MdLocationOn className="text-xl" />
            <span>California, USA</span>
          </div>
          <div className="flex items-center gap-2">
            <MdPhoneAndroid className="text-xl" />
            <span>+12012987481</span>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="text-center py-4 border-t border-gray-800 text-gray-400 text-xs">
        <p>© Copyright.2022. All Right Reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
