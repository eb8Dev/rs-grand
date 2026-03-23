import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative pt-20 bg-gray-50 overflow-hidden min-h-[90vh] flex items-center">
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[400px] h-[400px] bg-accent/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8" data-aos="fade-right">
            <div>
              <h2 className="text-accent font-semibold tracking-wide uppercase text-sm mb-2">Anjaiah Nagar, Gachibowli</h2>
              <h1 className="text-5xl md:text-6xl font-extrabold text-primary leading-tight">
                RS Grand & <br />
                Sidhi Suhashya <br />
                <span className="text-accent italic">Men&apos;s PGs</span>
              </h1>
            </div>

            <p className="text-xl text-gray-600 max-w-lg leading-relaxed">
              Comfortable accommodation in two nearby properties with practical amenities, convenient location, and homely food.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="/#contact"
                className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-bold rounded-xl text-white bg-primary hover:bg-opacity-90 transition shadow-xl"
              >
                Inquire Now <ArrowRight className="ml-2" size={20} />
              </a>
              <a
                href="tel:+919177266180"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-primary text-lg font-bold rounded-xl text-primary hover:bg-primary/5 transition"
              >
                <Phone className="mr-2" size={20} /> 9177266180
              </a>
            </div>
          </div>

          <div className="relative hidden lg:block" data-aos="fade-left" data-aos-delay="150">
            <div className="aspect-[4/5] rounded-3xl bg-gray-200 shadow-2xl overflow-hidden">
              <div className="w-full h-full bg-primary/10 flex items-center justify-center relative group">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent"></div>
                <span className="text-primary/30 font-bold text-lg group-hover:scale-110 transition-transform duration-500">
                  RS GRAND LUXURY PG
                </span>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-2xl flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Available Now</p>
                <p className="text-lg font-bold text-primary">Men&apos;s PG Accommodation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
