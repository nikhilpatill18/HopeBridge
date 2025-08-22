import React from 'react'
import { FaUtensils, FaHandHoldingHeart, FaHome, FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import TestimonialsCarousel from "./TestimonialCarousels";
import home from '../assets/home.jpg';
import donor from '../assets/donor.jpg';
import receiver from '../assets/receiver.jpg';
import volunteer from '../assets/volunteer.jpg';

const Home = () => {
  // Team members data - Replace with actual information
  const teamMembers = [
    {
      id: 1,
      name: "Patil Nikhil",
      role: "Full Stack Developer",
      description: "Led backend development and database architecture",
      avatar: "https://tse1.mm.bing.net/th/id/OIP.urwIGYPRiL7jU9nXhm2_0gHaHa?pid=Api&P=0&h=180",
      github: "https://github.com/nikhilpatill18",
      linkedin: "https://linkedin.com/in/johnsmith",
    },
    {
      id: 2,
      name: "Jay Mistry",
      role: "Backend Developer",
      description: "Built API endpoints and server infrastructure",

      avatar: "https://tse1.mm.bing.net/th/id/OIP.urwIGYPRiL7jU9nXhm2_0gHaHa?pid=Api&P=0&h=180",
      github: "https://github.com/JayMistry0612",
      linkedin: "https://linkedin.com/in/sarahjohnson",
    },
    {
      id: 3,
      name: "Devpriya Morakhiya",
      role: "Frontend Developer",
      description: "Designed user interface and user experience",
      avatar: "https://tse1.mm.bing.net/th/id/OIP.urwIGYPRiL7jU9nXhm2_0gHaHa?pid=Api&P=0&h=180",
      github: "https://github.com/devpriya71",
      linkedin: "https://linkedin.com/in/mikechen",
    },
    {
      id: 4,
      name: "Heli Suthar",
      role: "UI/UX Designer",
      description: "Created designs and improved user experience",
      avatar: "https://tse1.mm.bing.net/th/id/OIP.urwIGYPRiL7jU9nXhm2_0gHaHa?pid=Api&P=0&h=180",
      github: "https://github.com/HeliS27",
      linkedin: "https://linkedin.com/in/emilydavis",
    },
    {
      id: 5,
      name: "Krish Dobariya",
      role: "PPT Manager",
      description: "Coordinated with team to create the ppt",
      avatar: "https://tse1.mm.bing.net/th/id/OIP.urwIGYPRiL7jU9nXhm2_0gHaHa?pid=Api&P=0&h=180",
      github: "https://github.com/KrishDobariya14",
      linkedin: "https://linkedin.com/in/alexrodriguez",
    }
  ];

  return (
    <div>
        <section
        className="relative pt-36 pb-20 px-4 text-center bg-cover bg-center opacity-90"
        style={{ backgroundImage: `url(${home})`, backgroundSize: 'cover', backgroundPosition: 'center'}}
      >
        <div className="absolute inset-0 bg-black opacity-60"></div>
        <div className="relative max-w-4xl mx-auto px-4 text-white">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
            One meal. One change. <span className="text-yellow-400">Join the movement.</span>
          </h1>
          <p className="text-xl md:text-2xl mb-2">Don't let good food go to waste.</p>
          <p className="text-lg md:text-xl mb-8">Help someone eat today.</p>

          <div className="flex justify-center gap-8 mb-10 flex-wrap">
            <button className="bg-green-600 text-white hover:bg-green-700 px-10 py-3 rounded-lg font-bold flex items-center gap-2 transition">
              <a href='/auth'>
              Donate Food Now
              </a>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
            <button className="bg-white text-gray-900 hover:bg-gray-100 px-10 py-3 rounded-lg font-bold flex items-center gap-2 transition">
              <a href='/auth'>
              Become a Volunteer </a>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Stats panel */}
<div className="bg-white/70 backdrop-blur-md flex flex-wrap justify-center gap-6 sm:gap-12 rounded-xl px-6 sm:px-12 py-6 shadow-lg text-gray-800 font-semibold text-lg w-full max-w-xl mx-auto">
  <div className="text-center flex-1 min-w-[120px]">
    <div className="text-2xl font-extrabold">10,000+</div>
    <div>Meals Shared</div>
  </div>
  <div className="text-center flex-1 min-w-[120px]">
    <div className="text-2xl font-extrabold">500+</div>
    <div>Active Volunteers</div>
  </div>
  <div className="text-center flex-1 min-w-[120px]">
    <div className="text-2xl font-extrabold">1,200+</div>
    <div>Families Helped</div>
  </div>
</div>
        </div>
      </section>

{/* --- HOW IT WORKS SECTION --- */}
<section className="py-20 px-4 bg-white max-w-6xl mx-auto">
  <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
    How It <span className="text-green-600">Works</span>
  </h2>
  <p className="text-lg text-gray-500 text-center mb-12 max-w-2xl mx-auto">
    Our simple 3-step process connects food donors with volunteers and families in need, creating a seamless chain of kindness in your community.
  </p>
  <div className="grid md:grid-cols-3 gap-8">
    {/* Step 1 */}
    <div className="bg-green-50 rounded-2xl shadow-md px-8 py-10 text-center flex flex-col items-center border-t-4 border-green-400">
      <div className="w-12 h-12 rounded-full text-white bg-green-600 flex items-center justify-center text-lg mb-4 font-bold">1</div>
      <h3 className="font-bold text-xl text-gray-800 mb-2">Donate</h3>
      <p className="text-gray-700">
        Share your excess food with the community. Upload photos, set pickup times, and specify dietary details through our easy-to-use donation form.
      </p>
    </div>
    {/* Step 2 */}
    <div className="bg-yellow-50 rounded-2xl shadow-md px-8 py-10 text-center flex flex-col items-center border-t-4 border-yellow-400">
      <div className="w-12 h-12 rounded-full text-white bg-yellow-400 flex items-center justify-center text-lg mb-4 font-bold">2</div>
      <h3 className="font-bold text-xl text-gray-800 mb-2">Assign</h3>
      <p className="text-gray-700">
        Our smart system matches your donation with nearby volunteers and families in need, optimizing routes and timing for maximum impact.
      </p>
    </div>
    {/* Step 3 */}
    <div className="bg-purple-50 rounded-2xl shadow-md px-8 py-10 text-center flex flex-col items-center border-t-4 border-purple-400">
      <div className="w-12 h-12 rounded-full text-white bg-purple-400 flex items-center justify-center text-lg mb-4 font-bold">3</div>
      <h3 className="font-bold text-xl text-gray-800 mb-2">Deliver</h3>
      <p className="text-gray-700">
        Dedicated volunteers pick up and deliver food directly to families, ensuring fresh meals reach those who need them most with dignity and care.
      </p>
    </div>
  </div>
</section>
  {/* Get Started Today Button */}
  <div className="flex justify-center mb-10">
    <button className="bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-4 rounded-lg shadow-lg text-lg transition">
    <a href='/auth'>
      Get Started Today &rarr;
      </a>
    </button>
  </div>

{/* Choose Your Role */}
<section className="py-16 md:py-12 bg-white">
  <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-4">
    Choose Your <span className="text-green-500">Role</span>
  </h2>
  <p className="text-center text-lg text-gray-600 max-w-2xl mx-auto mb-12">
    Every role matters in our community. Whether you have food to share, time to volunteer, or are in need of support, there's a place for you here.
  </p>
  <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-3 px-6">
    {/* Food Donor Card */}
    <div
  className="relative p-8 rounded-2xl shadow-lg bg-gradient-to-br from-green-400/80 to-green-600/80 text-white flex flex-col items-start hover:scale-105 hover:shadow-xl transition bg-blend-multiply"
  style={{
    backgroundImage: `url(${donor})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  }}
>
  <div className="bg-white/80 rounded-full p-3 mb-4">
    <FaUtensils className="text-green-600 text-3xl" />
  </div>
  <h3 className="font-bold text-2xl mb-2">Food Donor</h3>
  <p className="opacity-90">
    Have excess food from restaurants, events, or groceries? Share it with families who need it most.
  </p>
</div>

    {/* Volunteer Card */}
    <div className="relative p-8 rounded-2xl shadow-lg bg-gradient-to-br from-yellow-300/80 to-yellow-500/80 text-white flex flex-col items-start hover:scale-105 hover:shadow-xl transition bg-blend-multiply" style={{
      backgroundImage: `url(${volunteer})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }}>
      <div className="bg-white/80 rounded-full p-3 mb-4">
        <FaHandHoldingHeart className="text-yellow-500 text-3xl" />
      </div>
      <h3 className="font-bold text-2xl mb-2">Volunteer</h3>
      <p className="opacity-90">Be the bridge between donors and receivers. Help deliver food and earn rewards for your kindness.</p>
    </div>

    {/* Receiver Card */}
    <div className="relative p-8 rounded-2xl shadow-lg bg-gradient-to-br from-purple-400/80 to-blue-600/80 text-white flex flex-col items-start hover:scale-105 hover:shadow-xl transition bg-blend-multiply" style={{
      backgroundImage: `url(${receiver})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }}>
      <div className="bg-white/80 rounded-full p-3 mb-4">
        <FaHome className="text-purple-600 text-3xl" />
      </div>
      <h3 className="font-bold text-2xl mb-2">Receiver</h3>
      <p className="opacity-90">Access fresh, quality food in your area. Browse available donations and connect with your community.</p>
    </div>
  </div>
</section>


<section className="bg-gray-100 py-16 px-4 md:px-8">
  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
    {/* LEFT: Making Real Impact */}
    <div className="flex flex-col justify-center">
      <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-6">
        Making Real <span className="text-green-500">Impact</span>
      </h2>
      <p className="mb-6 text-gray-600 text-lg">
        Every donation, every delivery, every connection matters.<br />
        Together, we're building a more compassionate community.
      </p>
      <div className="grid grid-cols-2 gap-5 mt-6">
        <div className="rounded-xl bg-white shadow-sm border border-gray-100 flex flex-col items-center p-6 border-t-4 border-green-500">
          <div className="text-2xl md:text-3xl font-extrabold text-green-600 mb-1">2.5M</div>
          <div className="text-gray-700 font-semibold text-center">Pounds of Food Saved</div>
        </div>
        <div className="rounded-xl bg-white shadow-sm border border-gray-100 flex flex-col items-center p-6 border-t-4 border-yellow-400">
          <div className="text-2xl md:text-3xl font-extrabold text-yellow-600 mb-1">$18K</div>
          <div className="text-gray-700 font-semibold text-center">Food Waste Prevented</div>
        </div>
        <div className="rounded-xl bg-white shadow-sm border border-gray-100 flex flex-col items-center p-6 border-t-4 border-purple-500">
          <div className="text-2xl md:text-3xl font-extrabold text-purple-600 mb-1">850</div>
          <div className="text-gray-700 font-semibold text-center">Active Community Members</div>
        </div>
        <div className="rounded-xl bg-white shadow-sm border border-gray-100 flex flex-col items-center p-6 border-t-4 border-green-700">
          <div className="text-2xl md:text-3xl font-extrabold text-green-700 mb-1">50+</div>
          <div className="text-gray-700 font-semibold text-center">Partner Organizations</div>
        </div>
      </div>
    </div>

    {/* RIGHT: Get Your Certificate Card */}
    <div className="flex flex-col items-center">
      <div className="bg-white border-2 border-yellow-300 rounded-2xl shadow-xl max-w-md w-full px-8 py-10 text-center relative">
        {/* Badge */}
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-green-100 border-4 border-white rounded-full w-16 h-16 flex items-center justify-center shadow">
          <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={2}/>
            <path d="M8 12l2 2 4-4" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div className="mt-8">
          <span className="font-bold text-2xl text-yellow-500">Get Your <span className="text-gray-800">Certificate</span></span>
        </div>
        <p className="text-gray-700 mt-3 mb-5 text-base">
          Every donation matters and deserves recognition. Receive a beautiful digital certificate after each donation to showcase your contribution to reducing food waste.
        </p>
        <div className="bg-gray-50 border rounded-lg py-6 my-3">
          <div className="font-bold text-green-700 text-lg mb-1">Certificate of Kindness</div>
          <div className="text-gray-700 text-sm mb-2">[Donor Name]</div>
          <div className="text-gray-700 text-base mb-2">Fresh Meals for 20 People</div>
          <div className="flex justify-center items-center text-xs text-gray-400 gap-1 mb-1">
            <svg className="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
              <circle cx="10" cy="10" r="10" />
            </svg>
            Verified &nbsp;|&nbsp; Date: January 15, 2024
          </div>
        </div>
        {/* List of features */}
        <ul className="mt-4 space-y-3 text-gray-700 text-left mb-2">
          <li className="flex items-center gap-2">
            <span className="inline-block bg-green-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">✓</span>
            Downloadable PDF format
          </li>
          <li className="flex items-center gap-2">
            <span className="inline-block bg-yellow-400 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">✓</span>
            Shareable on social media
          </li>
          <li className="flex items-center gap-2">
            <span className="inline-block bg-purple-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">✓</span>
            QR code for authenticity
          </li>
          <li className="flex items-center gap-2">
            <span className="inline-block bg-blue-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">✓</span>
            Track all your certificates
          </li>
        </ul>
        
        <button className="w-full mt-4 bg-green-500 hover:bg-green-600 text-white font-bold rounded-lg px-8 py-3 text-lg shadow transition">
          <a href='/auth'>
          Start Donating Today &rarr; </a>
        </button>
      </div>
    </div>
  </div>

</section>

<section className="bg-white py-16 px-4 md:px-10">
  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
    {/* LEFT: Why It Matters */}
    <div className="flex flex-col items-start md:pr-12">
      <div className="bg-green-100 rounded-xl p-4 mb-4 flex items-center">
        <svg className="text-green-500 w-10 h-10 mr-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={2}/>
          <path d="M8 12l2 2 4-4" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span className="text-2xl font-extrabold text-green-700">Why It Matters?</span>
      </div>
      <p className="text-lg text-gray-600 mb-4">
        Millions of tons of food are wasted every year while people in our own neighborhoods go hungry. Our platform bridges this gap, turning surplus into hope for families, seniors, and children.
      </p>
      <ul className="list-disc ml-6 text-gray-600">
        <li>Reduces environmental impact</li>
        <li>Feeds people in need with dignity</li>
        <li>Creates a stronger, kinder community</li>
      </ul>
    </div>
    {/* RIGHT: Impact Stat Cards */}
    <div className="grid gap-6">
      <div className="flex items-center bg-green-50 rounded-xl p-6 shadow-sm">
        <div className="bg-green-200 rounded-full h-12 w-12 flex items-center justify-center mr-5">
          <svg className="w-7 h-7 text-green-600" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
        </div>
        <div>
          <div className="text-2xl font-bold text-green-700">500+</div>
          <div className="text-gray-700">Daily Meals Shared</div>
        </div>
      </div>
      <div className="flex items-center bg-yellow-50 rounded-xl p-6 shadow-sm">
        <div className="bg-yellow-200 rounded-full h-12 w-12 flex items-center justify-center mr-5">
          <svg className="w-7 h-7 text-yellow-500" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" />
            <path d="M16 12h0M8 12h0M12 16h0" />
          </svg>
        </div>
        <div>
          <div className="text-2xl font-bold text-yellow-600">4,500lbs</div>
          <div className="text-gray-700">Food Saved Monthly</div>
        </div>
      </div>
      <div className="flex items-center bg-purple-50 rounded-xl p-6 shadow-sm">
        <div className="bg-purple-200 rounded-full h-12 w-12 flex items-center justify-center mr-5">
          <svg className="w-7 h-7 text-purple-500" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
            <path d="M12 21C12 21 7 16.5 7 12C7 7.5 12 3 12 3C12 3 17 7.5 17 12C17 16.5 12 21 12 21Z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </div>
        <div>
          <div className="text-2xl font-bold text-purple-600">97%</div>
          <div className="text-gray-700">Recipient Satisfaction</div>
        </div>
      </div>
    </div>
  </div>
</section>

<TestimonialsCarousel/>

{/* Team/Contributors Section */}
<section className="bg-gray-50 py-16 px-4 md:px-8">
  <div className="max-w-6xl mx-auto">
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-4">
        Meet Our <span className="text-green-500">Team</span>
      </h2>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto">
        The passionate developers and designers who brought this vision to life, working together to create a platform that makes a real difference in our community.
      </p>
    </div>
    
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
      {teamMembers.map((member) => (
        <div key={member.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 text-center group hover:scale-105 transform transition-transform">
          {/* Avatar */}
          <div className="relative mx-auto w-24 h-24 mb-4">
            <img
              src={member.avatar}
              alt={member.name}
              className="w-full h-full rounded-full object-cover border-4 border-green-100 group-hover:border-green-300 transition-colors"
            />
            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </div>
          
          {/* Name and Role */}
          <h3 className="font-bold text-xl text-gray-800 mb-1">{member.name}</h3>
          <p className="text-green-600 font-semibold mb-2">{member.role}</p>
          <p className="text-gray-600 text-sm mb-4 leading-relaxed">{member.description}</p>
          
          {/* Social Links */}
          <div className="flex justify-center space-x-3">
            <a 
              href={member.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-800 hover:text-white transition-colors"
            >
              <FaGithub className="w-4 h-4" />
            </a>
            <a 
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors"
            >
              <FaLinkedin className="w-4 h-4" />
            </a>
          </div>
        </div>
      ))}
    </div>
    
    {/* Team Message */}
    <div className="mt-12 text-center">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-3xl mx-auto">
        <div className="flex items-center justify-center mb-4">
          <div className="bg-green-100 rounded-full p-3">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
            </svg>
          </div>
        </div>
        <h3 className="text-2xl font-bold text-gray-800 mb-3">Built with Purpose</h3>
        <p className="text-gray-600 text-lg leading-relaxed">
          This project was created with the belief that technology can solve real-world problems. 
          We're committed to reducing food waste and hunger in our communities, one meal at a time. 
          Thank you for being part of this journey.
        </p>
      </div>
    </div>
  </div>
</section>
    </div>
  )
}

export default Home