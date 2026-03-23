import React, { useState } from 'react';
import { Calculator, CheckCircle2 } from 'lucide-react';

const PricingCalculator = () => {
  const [roomType, setRoomType] = useState('non-ac');
  const [sharing, setSharing] = useState('3');

  const pricingData = {
    ac: {
      1: 18000,
      2: 11000,
      3: 9000,
      4: 8000,
    },
    'non-ac': {
      1: 15000,
      2: 9000,
      3: 7500,
      4: 6500,
    },
  };

  const currentPrice = pricingData[roomType][sharing];
  const features = [
    'Homely Food Included',
    'High-speed Wi-Fi',
    '24/7 Hot Water',
    'Daily Cleaning',
    roomType === 'ac' ? 'Air Conditioning' : 'Standard Ventilation',
    'Personal Wardrobe',
  ];

  return (
    <section className="py-24 bg-primary text-white" id="calculator">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-aos="fade-up">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-accent/20 border border-accent/30 px-4 py-2 rounded-full text-accent font-bold uppercase tracking-widest text-xs">
              <Calculator size={16} /> Instant Estimate
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
              Pricing <span className="text-accent italic">Calculator</span>
            </h2>
            <p className="text-white/60 text-lg leading-relaxed max-w-lg">
              Find the room that best fits your budget. Select your preferences to see an estimated monthly rent.
            </p>

            <ul className="space-y-4 pt-4">
              {features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3 text-white/80">
                  <CheckCircle2 size={20} className="text-accent" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl text-primary relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -mr-16 -mt-16"></div>

            <div className="space-y-10 relative z-10">
              <div className="space-y-4">
                <label className="text-sm font-bold uppercase tracking-widest text-gray-400">Select Room Type</label>
                <div className="flex p-1 bg-gray-100 rounded-2xl">
                  <button
                    onClick={() => setRoomType('non-ac')}
                    className={`flex-1 py-4 rounded-xl font-bold transition-all ${roomType === 'non-ac' ? 'bg-white shadow-lg text-primary' : 'text-gray-500 hover:text-primary'}`}
                  >
                    Non-AC
                  </button>
                  <button
                    onClick={() => setRoomType('ac')}
                    className={`flex-1 py-4 rounded-xl font-bold transition-all ${roomType === 'ac' ? 'bg-white shadow-lg text-primary' : 'text-gray-500 hover:text-primary'}`}
                  >
                    AC Room
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-sm font-bold uppercase tracking-widest text-gray-400">Select Sharing</label>
                <div className="grid grid-cols-4 gap-3">
                  {['1', '2', '3', '4'].map((num) => (
                    <button
                      key={num}
                      onClick={() => setSharing(num)}
                      className={`py-4 rounded-xl font-bold border-2 transition-all ${
                        sharing === num
                          ? 'border-accent bg-accent/5 text-primary'
                          : 'border-gray-100 text-gray-400 hover:border-accent/30'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-8 border-t border-gray-100 flex flex-col items-center text-center space-y-2">
                <p className="text-gray-500 font-medium">Estimated Monthly Rent</p>
                <div className="flex items-baseline gap-1 text-primary">
                  <span className="text-5xl font-black">Rs. {currentPrice.toLocaleString()}</span>
                  <span className="text-lg font-bold text-gray-400">/mo*</span>
                </div>
                <p className="text-[10px] text-gray-400 italic pt-4">
                  *Prices are indicative and subject to availability.
                </p>
              </div>

              <a
                href="/#contact"
                className="w-full inline-flex items-center justify-center py-5 bg-primary text-white rounded-2xl font-bold text-lg hover:bg-opacity-90 transition-all shadow-xl"
              >
                Inquire for Booking
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingCalculator;
