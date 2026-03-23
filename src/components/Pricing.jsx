import React from 'react';
import { Check } from 'lucide-react';

const PricingCard = ({ type, sharing, price, features, highlighted }) => (
  <div className={`p-8 rounded-3xl border transition-all duration-500 ${
    highlighted ? 'bg-primary text-white border-primary shadow-2xl scale-105' : 'bg-white text-primary border-gray-100 shadow-xl'
  }`}>
    <div className="space-y-4">
      <p className="text-sm font-bold uppercase tracking-widest text-accent">
        {type}
      </p>
      <h3 className="text-3xl font-bold">{sharing} Sharing</h3>
      <div className="flex items-baseline gap-1">
        <span className="text-4xl font-extrabold">Rs. {price}</span>
        <span className={highlighted ? 'text-white/60' : 'text-gray-500'}>/month</span>
      </div>
    </div>

    <ul className="mt-10 space-y-4">
      {features.map((feature, idx) => (
        <li key={idx} className="flex items-center gap-3">
          <Check size={18} className="text-accent" />
          <span className={highlighted ? 'text-white/80' : 'text-gray-600'}>{feature}</span>
        </li>
      ))}
    </ul>

    <button className={`w-full mt-10 py-4 rounded-xl font-bold transition-all ${
      highlighted ? 'bg-accent text-white hover:bg-opacity-90' : 'bg-primary text-white hover:bg-opacity-95'
    }`}>
      Check Availability
    </button>
  </div>
);

const Pricing = () => {
  const plans = [
    {
      type: 'Standard',
      sharing: '3',
      price: '7,500',
      features: ['Homely Food', 'High-speed Wi-Fi', 'Daily Cleaning', 'Hot Water'],
      highlighted: false,
    },
    {
      type: 'Premium',
      sharing: '2',
      price: '9,500',
      features: ['Homely Food', 'High-speed Wi-Fi', 'Daily Cleaning', 'AC & LED TV', 'Hot Water'],
      highlighted: true,
    },
    {
      type: 'Luxury',
      sharing: '1',
      price: '16,000',
      features: ['Private Room', 'Homely Food', 'Wi-Fi & TV', 'AC Included', 'Hot Water'],
      highlighted: false,
    },
  ];

  return (
    <section className="py-24 bg-white" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-aos="fade-up">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-extrabold text-primary tracking-tight">Room Types & Pricing</h2>
          <div className="h-1 w-24 bg-accent mx-auto rounded-full"></div>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Flexible sharing options designed for every budget. Prices may vary based on AC and Non-AC selection.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6">
          {plans.map((plan, idx) => (
            <PricingCard key={idx} {...plan} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
