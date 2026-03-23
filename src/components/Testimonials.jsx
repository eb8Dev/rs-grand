import React from 'react';
import { Star, Quote } from 'lucide-react';

const TestimonialCard = ({ name, content, rating, date }) => (
  <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-gray-50 flex flex-col h-full hover:shadow-2xl transition-all duration-300">
    <div className="flex gap-1 mb-6">
      {[...Array(5)].map((_, idx) => (
        <Star key={idx} size={18} className={idx < rating ? 'fill-accent text-accent' : 'text-gray-200'} />
      ))}
    </div>
    
    <div className="relative flex-grow">
      <Quote size={40} className="absolute -top-4 -left-2 text-primary/5 -z-10" />
      <p className="text-gray-600 italic leading-relaxed z-10 relative">
        "{content}"
      </p>
    </div>

    <div className="mt-8 pt-6 border-t border-gray-50 flex justify-between items-center">
      <div>
        <h4 className="font-bold text-primary">{name}</h4>
        <p className="text-xs text-gray-400">{date}</p>
      </div>
      <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center text-accent font-bold text-sm">
        {name.charAt(0)}
      </div>
    </div>
  </div>
);

const Testimonials = () => {
  const reviews = [
    {
      name: "Sandeep Kumar",
      content: "Best PG in Anjaiah Nagar. The food is really homely and the management is very responsive. I've been staying here for 6 months and it's been great.",
      rating: 5,
      date: "2 weeks ago"
    },
    {
      name: "Abhinav Singh",
      content: "Very clean rooms and the location is perfect, right opposite SLN Terminus. The Wi-Fi is fast enough for work from home.",
      rating: 4,
      date: "1 month ago"
    },
    {
      name: "Rahul Verma",
      content: "High quality rooms with AC and LED TV. Definitely feels more like a luxury stay than a regular PG. Highly recommended.",
      rating: 5,
      date: "3 months ago"
    }
  ];

  return (
    <section className="py-24 bg-gray-50" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-aos="fade-up">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-extrabold text-primary tracking-tight">What Our Residents Say</h2>
          <div className="h-1 w-24 bg-accent mx-auto rounded-full"></div>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Hear from the people who call RS Grand their home.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-6">
          {reviews.map((review, idx) => (
            <TestimonialCard key={idx} {...review} />
          ))}
        </div>
        
        <div className="mt-16 text-center">
            <a 
              href="https://maps.app.goo.gl/nDzhzyNoQU8hGtvV6" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors"
            >
              View more reviews on Google Maps <Star size={16} />
            </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
