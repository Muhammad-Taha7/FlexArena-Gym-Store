import React from "react";
import { Link } from "react-router-dom";
import { 
  FaFacebookF, 
  FaInstagram, 
  FaTwitter, 
  FaLinkedinIn,
  FaYoutube 
} from "react-icons/fa";
import { 
  Mail, 
  Phone, 
  MapPin, 
  ArrowRight,
  Heart,
  ShoppingBag,
  CreditCard,
  Truck,
  Shield,
  Headphones
} from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Collection", path: "/collection" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const customerService = [
    { name: "My Account", path: "/profile" },
    { name: "Order Tracking", path: "/orders" },
    { name: "Wishlist", path: "/wishlist" },
    { name: "FAQs", path: "/faq" },
  ];

  const policies = [
    { name: "Shipping & Returns", path: "/shipping" },
    { name: "Privacy Policy", path: "/privacy" },
    { name: "Terms & Conditions", path: "/terms" },
    { name: "Refund Policy", path: "/refund" },
  ];

  const features = [
    { icon: <Truck className="h-5 w-5" />, text: "Free Shipping" },
    { icon: <CreditCard className="h-5 w-5" />, text: "Secure Payment" },
    { icon: <Shield className="h-5 w-5" />, text: "Money Back" },
    { icon: <Headphones className="h-5 w-5" />, text: "24/7 Support" },
  ];

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-gray-300">
      {/* Features Banner */}
      <div className="border-b border-gray-800">
        <div className=" px-4 md:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="flex items-center gap-3 justify-center md:justify-start group"
              >
                <div className="p-3 bg-gray-800 rounded-lg group-hover:bg-[#097969] transition-colors duration-300">
                  <div className="text-[#097969] group-hover:text-white transition-colors">
                    {feature.icon}
                  </div>
                </div>
                <span className="text-sm font-medium text-gray-400 group-hover:text-white transition-colors">
                  {feature.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className=" px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          
          {/* Brand & Description */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 group mb-6">
              <div className="h-12 w-12 bg-[#097969] rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                <span className="text-white font-bold text-xl">TS</span>
              </div>
              <span className="text-2xl font-bold text-white">
                Taha<span className="text-[#097969]">Store</span>
              </span>
            </Link>
            
            <p className="text-sm leading-relaxed text-gray-400 mb-6">
              Your ultimate destination for premium products and exceptional shopping experience. 
              Quality guaranteed, delivered with care.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a 
                href="mailto:support@tahastore.com" 
                className="flex items-center gap-3 text-sm hover:text-[#097969] transition-colors group"
              >
                <div className="p-2 bg-gray-800 rounded-lg group-hover:bg-[#097969] transition-colors">
                  <Mail className="h-4 w-4" />
                </div>
                <span>support@tahastore.com</span>
              </a>
              
              <a 
                href="tel:+1234567890" 
                className="flex items-center gap-3 text-sm hover:text-[#097969] transition-colors group"
              >
                <div className="p-2 bg-gray-800 rounded-lg group-hover:bg-[#097969] transition-colors">
                  <Phone className="h-4 w-4" />
                </div>
                <span>+1 (234) 567-890</span>
              </a>
              
              <div className="flex items-start gap-3 text-sm group">
                <div className="p-2 bg-gray-800 rounded-lg group-hover:bg-[#097969] transition-colors">
                  <MapPin className="h-4 w-4" />
                </div>
                <span className="text-gray-400">
                  123 Shopping Street,<br />
                  New York, NY 10001
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-5 relative inline-block">
              Quick Links
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-[#097969]"></span>
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-400 hover:text-[#097969] transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-5 relative inline-block">
              Customer Service
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-[#097969]"></span>
            </h3>
            <ul className="space-y-3">
              {customerService.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-400 hover:text-[#097969] transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-5 relative inline-block">
              Policies
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-[#097969]"></span>
            </h3>
            <ul className="space-y-3">
              {policies.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-400 hover:text-[#097969] transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-12 pt-10 border-t border-gray-800">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-white mb-2">
                Subscribe to Our Newsletter
              </h3>
              <p className="text-sm text-gray-400">
                Get the latest updates on new products and upcoming sales
              </p>
            </div>
            
            <div className="flex-1 max-w-md w-full">
              <form className="flex gap-2">
                <div className="relative flex-1">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full pl-11 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#097969] transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#097969] hover:bg-[#086357] text-white font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center gap-2"
                >
                  Subscribe
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Social Media & Copyright */}
      <div className="border-t border-gray-800 bg-black">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Social Media */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-400 mr-2">Follow Us:</span>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-gray-800 rounded-lg hover:bg-[#097969] text-gray-400 hover:text-white transition-all duration-200"
                aria-label="Facebook"
              >
                <FaFacebookF className="h-4 w-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-gray-800 rounded-lg hover:bg-[#097969] text-gray-400 hover:text-white transition-all duration-200"
                aria-label="Instagram"
              >
                <FaInstagram className="h-4 w-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-gray-800 rounded-lg hover:bg-[#097969] text-gray-400 hover:text-white transition-all duration-200"
                aria-label="Twitter"
              >
                <FaTwitter className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-gray-800 rounded-lg hover:bg-[#097969] text-gray-400 hover:text-white transition-all duration-200"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn className="h-4 w-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-gray-800 rounded-lg hover:bg-[#097969] text-gray-400 hover:text-white transition-all duration-200"
                aria-label="YouTube"
              >
                <FaYoutube className="h-4 w-4" />
              </a>
            </div>

            {/* Copyright */}
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span>© {currentYear} TahaStore. All rights reserved.</span>
              <span className="hidden md:inline">|</span>
              <span className="hidden md:flex items-center gap-1">
                Made with <Heart className="h-3 w-3 text-[#097969] fill-current" /> by TahaStore
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Methods (Optional) */}
      <div className="bg-gray-950 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-gray-500">
            <span>We Accept:</span>
            <div className="flex items-center gap-3">
              <div className="px-3 py-1.5 bg-white rounded text-gray-900 font-semibold">VISA</div>
              <div className="px-3 py-1.5 bg-white rounded text-gray-900 font-semibold">Mastercard</div>
              <div className="px-3 py-1.5 bg-white rounded text-gray-900 font-semibold">PayPal</div>
              <div className="px-3 py-1.5 bg-white rounded text-gray-900 font-semibold">Stripe</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};