import React from 'react';
import Slider from 'react-slick';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

// Previous Arrow for carousel
function PrevArrow(props) {
  const { onClick } = props;
  return (
    <button
      onClick={onClick}
      aria-label="Previous"
      className="absolute left-2 top-1/2 -translate-y-1/2 z-30 bg-green-600 hover:bg-green-700 text-white p-3 rounded-full shadow-lg"
    >
      <FaArrowLeft />
    </button>
  );
}

// Next Arrow for carousel
function NextArrow(props) {
  const { onClick } = props;
  return (
    <button
      onClick={onClick}
      aria-label="Next"
      className="absolute right-2 top-1/2 -translate-y-1/2 z-30 bg-green-600 hover:bg-green-700 text-white p-3 rounded-full shadow-lg"
    >
      <FaArrowRight />
    </button>
  );
}

// Testimonial data array
const testimonials = [
  {
    id: 1,
    quote:
      "I used to throw away so much food from our restaurant. Now, instead of waste, we create hope. The digital certificates make me proud to share our impact on social media.",
    name: "Maria Santos",
    role: "Restaurant Owner & Donor · 125 meals shared",
    image: "https://randomuser.me/api/portraits/women/90.jpg",
  },
  {
    id: 2,
    quote:
      "Being a volunteer has connected me with my community in the most beautiful way. Every delivery feels like spreading kindness, and the families are so grateful.",
    name: "James Lee",
    role: "Volunteer · 200+ deliveries",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 3,
    quote:
      "This platform helped us feed 200 families during tough times. The process is respectful, dignified, and connects us with generous hearts in our community.",
    name: "Aisha Patel",
    role: "Receiver · Community Member",
    image: "https://randomuser.me/api/portraits/women/45.jpg",
  },
  {
    id: 4,
    quote:
      "The donation process was incredibly smooth and made a real difference to those in need. I feel proud to be a part of this community.",
    name: "Carlos Ramirez",
    role: "Donor · Regular Contributor",
    image: "https://randomuser.me/api/portraits/men/56.jpg",
  },
  {
    id: 5,
    quote:
      "Volunteering has transformed how I see community involvement. The platform’s support makes it easy to contribute and connect.",
    name: "Sophie Kim",
    role: "Volunteer · 100+ pickups",
    image: "https://randomuser.me/api/portraits/women/30.jpg",
  },
];

export default function TestimonialsCarousel() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    swipe: true,
    autoplay: false,
    adaptiveHeight: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    appendDots: dots => (
      <div className="mt-10">
        <ul className="flex justify-center gap-3">{dots}</ul>
      </div>
    ),
    customPaging: i => (
      <button className="w-4 h-4 rounded-full bg-gray-300 hover:bg-green-600 transition-colors" />
    ),
  };

  return (
    <section className="max-w-5xl mx-auto px-6 py-16 bg-gray-50 rounded-2xl shadow-lg relative">
      <h2 className="text-center text-4xl font-extrabold text-gray-900 mb-12">
        Real Stories from Our Community
      </h2>
      <Slider {...settings}>
        {testimonials.map(({ id, quote, name, role, image }) => (
          <div
            key={id}
            className="bg-white rounded-3xl p-12 shadow-xl flex flex-col md:flex-row items-center gap-12"
          >
            <img
              src={image}
              alt={name}
              className="w-32 h-32 rounded-full object-cover shadow-lg flex-shrink-0"
            />
            <div className="flex-1 text-center md:text-left">
              <p className="text-xl italic text-gray-700 leading-relaxed mb-8">"{quote}"</p>
              <h3 className="font-semibold text-3xl text-gray-900">{name}</h3>
              <p className="text-gray-600 text-lg">{role}</p>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
}
