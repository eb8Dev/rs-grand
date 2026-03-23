import React from 'react';
import { Wifi, ShieldCheck, Soup, Coffee, Waves, Tv, WashingMachine, Zap } from 'lucide-react';

const AmenityItem = ({ icon: Icon, title, description }) => (
  <div className="flex gap-5 p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
    <div className="flex-shrink-0 w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center text-accent">
      <Icon size={28} />
    </div>
    <div className="space-y-1">
      <h3 className="font-bold text-lg text-primary">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
    </div>
  </div>
);

const Amenities = () => {
  const amenitiesList = [
    { icon: Soup, title: "Homely Food", description: "Freshly prepared, nutritious meals that taste like home." },
    { icon: Wifi, title: "High-speed Wi-Fi", description: "Stay connected with high-speed internet available across all rooms." },
    { icon: WashingMachine, title: "Washing Machine", description: "Fully automatic washing machines for your laundry needs." },
    { icon: Waves, title: "24 Hrs Hot Water", description: "Continuous hot water supply for a comfortable stay." },
    { icon: Tv, title: "LED TV", description: "Entertainment in every room with high-definition LED TVs." },
    { icon: Zap, title: "AC & Non-AC Rooms", description: "Choose between climate-controlled and standard luxury rooms." },
    { icon: ShieldCheck, title: "24/7 Security", description: "Your safety is our priority with CCTV and on-site staff." },
    { icon: Coffee, title: "Luxury Sharing", description: "Comfortable sharing options with premium furniture and space." },
  ];

  return (
    <section className="py-24 bg-white" id="amenities">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-aos="fade-up">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-extrabold text-primary tracking-tight italic">Why Choose Us?</h2>
          <div className="h-1 w-24 bg-accent mx-auto rounded-full"></div>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            We offer all the premium facilities needed for a comfortable and productive lifestyle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {amenitiesList.map((item, idx) => (
            <AmenityItem key={idx} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Amenities;
