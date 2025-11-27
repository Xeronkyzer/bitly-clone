'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Melody Park',
    title: 'Marketing Lead at Smalls',
    quote:
      'When it came to deciding on a platform to use for generating all of our QR Codes, there was a general consensus among the team—of course we should use Bitly! We didn’t even give it a second thought.”',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    name: 'Phil Gergen',
    title: 'Chief Information Officer at Koozie Group',
    quote:
      'The platform makes it incredibly easy to manage thousands of links and QR codes at scale. Bitly is a game-changer for efficiency.',
    image: 'https://randomuser.me/api/portraits/men/36.jpg',
  },
  {
    name: 'Priya Desai',
    title: 'Growth Manager at Skylink Innovations',
    quote:
      'Bitly’s analytics helped our team optimize ad spend and discover new opportunities for customer engagement. Highly recommended!',
    image: 'https://randomuser.me/api/portraits/women/68.jpg',
  },
  {
    name: 'Michael Chen',
    title: 'E-commerce Lead at ShoppyMart',
    quote:
      'Love the QR code generator! It’s super easy to use and the customization put our brand in the spotlight.',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    name: 'Sara Lee',
    title: 'Digital Marketing at GreenSpace',
    quote:
      'Setting up branded short links takes seconds. Our click rates jumped right after switching. Bitly is simple yet powerful.',
    image: 'https://randomuser.me/api/portraits/women/68.jpg',
  }
];

const cardVariants = {
  initial: { opacity: 0, x: 50, scale: 0.98 },
  animate: { opacity: 1, x: 0, scale: 1, transition: { duration: .45, ease: [0.4, 0.1, 0.2, 1] } },
  exit: { opacity: 0, x: -50, scale: 0.98, transition: { duration: .35, ease: [0.4, 0.1, 0.2, 1] } }
};

export default function Testimonials() {
  const [idx, setIdx] = useState(0);

  const goTo = (newIdx: number) => {
    if (newIdx < 0) setIdx(testimonials.length - 1);
    else if (newIdx >= testimonials.length) setIdx(0);
    else setIdx(newIdx);
  };

  return (
    <section className="py-20 bg-[#fe7001] flex flex-col items-center">
      {/* Heading */}
      <h2 className="text-center text-4xl md:text-5xl font-extrabold mb-14 text-[#222] leading-tight">
        What our customers are saying
      </h2>
      {/* Card & shadow */}
      <div className="relative flex justify-center w-full">
        {/* Offset shadow behind card */}
        <div
          className="
            hidden md:block
            absolute
            left-1/2
            top-8
            -translate-x-1/2
            w-[680px] h-[320px]
            bg-[#e68d45]
            rounded-2xl
            z-0
            opacity-80
          "
        />
        {/* Testimonial card */}
        <div className="relative flex justify-center w-full max-w-2xl z-10">
          <div className="w-full">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={idx}
                variants={cardVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="bg-white rounded-2xl max-w-2xl w-full px-8 md:px-14 py-10 shadow-xl border border-[#f9cea7] flex flex-col"
                style={{
                  minHeight: 285,
                  boxShadow: '0 8px 40px #96460015',
                  borderWidth: 2
                }}
              >
                <Quote size={38} className="text-[#fe7001] mb-2 -ml-1" />
                <p className="text-[#222] text-lg md:text-2xl font-bold mb-8">
                  {testimonials[idx].quote}
                </p>
                <div className="flex items-center gap-4 mt-auto">
                  <img
                    src={testimonials[idx].image}
                    alt={testimonials[idx].name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-[#fe7001]"
                  />
                  <div>
                    <div className="font-bold text-[#222] text-lg">{testimonials[idx].name}</div>
                    <div className="text-gray-500">{testimonials[idx].title}</div>
                  </div>
                </div>
                {/* Nav arrows BELOW avatar */}
                <div className="flex items-center justify-center gap-4 mt-10">
                  <button
                    onClick={() => goTo(idx - 1)}
                    className="flex items-center justify-center rounded-full border border-[#fe7001] bg-[#fff] hover:bg-[#fff4ea] transition w-11 h-11 shadow"
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft className="text-[#fe7001]" size={26} />
                  </button>
                  <button
                    onClick={() => goTo(idx + 1)}
                    className="flex items-center justify-center rounded-full border border-[#fe7001] bg-[#fff] hover:bg-[#fff4ea] transition w-11 h-11 shadow"
                    aria-label="Next testimonial"
                  >
                    <ChevronRight className="text-[#fe7001]" size={26} />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
