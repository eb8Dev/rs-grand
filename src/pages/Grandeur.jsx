import React from 'react';
import { Calendar, Shield, Heart, Sparkles, Soup } from 'lucide-react';
import Amenities from '../components/Amenities';
import PricingCalculator from '../components/PricingCalculator';
import FoodMenu from '../components/FoodMenu';
import ResidentGuidelines from '../components/ResidentGuidelines';
import Location from '../components/Location';
import Contact from '../components/Contact';

const Grandeur = () => {
  return (
    <div className="pt-20">
      <section className="relative py-32 bg-primary text-white overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[100px] -mr-64 -mt-64"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-[80px] -ml-32 -mb-32"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-10" data-aos="zoom-out">
          <div className="inline-flex items-center gap-3 bg-accent/10 border border-accent/20 px-8 py-3 rounded-full text-accent font-bold uppercase tracking-[0.2em] text-xs">
            <Sparkles size={18} /> Quality Living for Everyone
          </div>
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter leading-none">
            RS GRAND <br />
            <span className="text-accent italic font-light">Women&apos;s PG</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/60 max-w-3xl mx-auto leading-relaxed font-light">
            A comfortable and affordable home away from home for students and working professionals in Gachibowli.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
            <a href="/grandeur#contact" className="group bg-accent hover:bg-white text-white hover:text-primary px-12 py-5 rounded-full font-bold text-lg transition-all duration-500 shadow-lg flex items-center gap-2 justify-center">
              Pre-Book Your Room
            </a>
            <div className="flex items-center gap-2 text-white/40 px-6 py-5">
              <Calendar size={20} className="text-accent" /> Launching April-May 2026
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" data-aos="fade-up">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl font-bold text-primary tracking-tight">Our Commitment to You</h2>
            <div className="h-0.5 w-40 bg-accent/30 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="space-y-6 group">
              <div className="w-16 h-16 bg-primary text-accent rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-xl">
                <Shield size={32} strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-primary">Safety Focus</h3>
              <p className="text-gray-500 leading-relaxed text-lg font-light">
                Planned safety-focused operations and attentive management to support a peaceful living environment.
              </p>
            </div>
            <div className="space-y-6 group">
              <div className="w-16 h-16 bg-primary text-accent rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-xl">
                <Heart size={32} strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-primary">Comfortable Rooms</h3>
              <p className="text-gray-500 leading-relaxed text-lg font-light">
                Well-maintained, bright, and airy rooms designed to provide a restful stay for busy professionals and students.
              </p>
            </div>
            <div className="space-y-6 group">
              <div className="w-16 h-16 bg-primary text-accent rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-xl">
                <Soup size={32} strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-primary">Homely Food</h3>
              <p className="text-gray-500 leading-relaxed text-lg font-light">
                Freshly prepared, balanced meals served daily to support a comfortable stay.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Amenities />
      <PricingCalculator />
      <FoodMenu />
      <ResidentGuidelines />

      <section id="location">
        <Location />
      </section>

      <section id="contact" className="pb-24">
        <Contact />
      </section>
    </div>
  );
};

export default Grandeur;
