import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaEnvelope, FaPhone, FaHeadset, FaHeart } from "react-icons/fa";

export default function FooterSection() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-10 mt-20 relative border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-6">
        {/* Mission / Main Block */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <span className="flex items-center text-green-400 text-2xl font-bold gap-2">
              <FaHeart className="text-green-500" />
              FOOD DONATION
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            Connecting communities to reduce food waste and fight hunger.
          </h2>
          <p className="text-gray-300 max-w-xl mx-auto">
            Every meal shared creates hope and strengthens our community bonds.
          </p>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 mb-10">
          <a href="#" className="bg-green-600 rounded-full h-10 w-10 flex items-center justify-center hover:bg-green-500 transition">
            <FaFacebookF className="text-lg" />
          </a>
          <a href="#" className="bg-green-600 rounded-full h-10 w-10 flex items-center justify-center hover:bg-green-500 transition">
            <FaTwitter className="text-lg" />
          </a>
          <a href="#" className="bg-green-600 rounded-full h-10 w-10 flex items-center justify-center hover:bg-green-500 transition">
            <FaInstagram className="text-lg" />
          </a>
          <a href="#" className="bg-green-600 rounded-full h-10 w-10 flex items-center justify-center hover:bg-green-500 transition">
            <FaLinkedinIn className="text-lg" />
          </a>
        </div>

        {/* Main links and support */}
        <div className="grid md:grid-cols-3 gap-8 text-left mb-12">
          {/* Quick Links */}
          <div>
            <h3 className="text-yellow-400 font-bold mb-3">Quick Links</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="/" className="hover:text-white cursor-pointer">Home</a></li>
              <li><a href="/auth" className="hover:text-white cursor-pointer">Login/Register</a></li>
              <li className="opacity-50">Donor Dashboard</li>
              <li className="opacity-50">Receiver Dashboard</li>
              <li className="opacity-50">Volunteer Dashboard</li>
              <li className="opacity-50">Rewards &amp; Leaderboard</li>
            </ul>
          </div>
          {/* Support & Info */}
          <div>
            <h3 className="text-yellow-400 font-bold mb-3">Support & Info</h3>
            <ul className="space-y-2 text-gray-300">
              <li className="hover:text-white cursor-pointer">About Us &amp; Mission</li>
              <li className="hover:text-white cursor-pointer">Contact / Support</li>
              <li className="hover:text-white cursor-pointer">FAQ</li>
              <li className="hover:text-white cursor-pointer">Privacy Policy</li>
              <li className="hover:text-white cursor-pointer">Terms of Service</li>
              <li className="hover:text-white cursor-pointer">Mobile App</li>
            </ul>
          </div>
          {/* Support Contacts */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="bg-green-600 h-10 w-10 flex items-center justify-center rounded-full">
                <FaEnvelope />
              </span>
              <div>
                <div className="text-sm text-gray-200">Email Us</div>
                <a href="mailto:support@fooddonation.org" className="font-semibold hover:text-green-300 text-white">support@fooddonation.org</a>
              </div>
            </div>
            <div className="flex items-center gap-3 mb-5">
              <span className="bg-yellow-400 h-10 w-10 flex items-center justify-center rounded-full text-black">
                <FaPhone />
              </span>
              <div>
                <div className="text-sm text-gray-200">Call Us</div>
                <span className="font-semibold text-white">1-800-FOOD-HELP</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="bg-purple-400 h-10 w-10 flex items-center justify-center rounded-full text-white">
                <FaHeadset />
              </span>
              <div>
                <div className="text-sm text-gray-200">Support Hours</div>
                <span className="font-semibold text-white">24/7 Community Help</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer bottom bar */}
      <div className="border-t border-gray-700 pt-4 pb-1 px-6 flex flex-col md:flex-row items-center justify-between text-xs text-gray-400 max-w-6xl mx-auto">
        <span>
          © 2024 Food Donation Platform. All rights reserved. Made with <span className="text-red-500">♥</span> for the community.
        </span>
        <span className="mt-2 md:mt-0 flex items-center gap-2">
          <span className="h-3 w-3 bg-green-500 rounded-full animate-pulse inline-block"></span>
          <span className="text-green-400 font-medium">Online &amp; Active</span>
        </span>
      </div>
    </footer>
  );
}
