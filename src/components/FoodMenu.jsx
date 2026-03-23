import React from 'react';
import { Coffee, Utensils, UtensilsCrossed, Info } from 'lucide-react';

const MenuDay = ({ day, breakfast, lunch, dinner }) => (
  <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-50 flex flex-col gap-6 hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
    <div className="flex items-center justify-between">
      <h4 className="text-xl font-bold text-primary">{day}</h4>
      <div className="h-1 w-12 bg-accent rounded-full"></div>
    </div>
    
    <div className="space-y-4">
      <div className="flex gap-4">
        <div className="text-accent flex-shrink-0"><Coffee size={20} /></div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Breakfast</p>
          <p className="text-gray-700 font-medium text-sm">{breakfast}</p>
        </div>
      </div>
      <div className="flex gap-4">
        <div className="text-accent flex-shrink-0"><Utensils size={20} /></div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Lunch</p>
          <p className="text-gray-700 font-medium text-sm">{lunch}</p>
        </div>
      </div>
      <div className="flex gap-4">
        <div className="text-accent flex-shrink-0"><UtensilsCrossed size={20} /></div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Dinner</p>
          <p className="text-gray-700 font-medium text-sm">{dinner}</p>
        </div>
      </div>
    </div>
  </div>
);

const FoodMenu = () => {
  const weeklyMenu = [
    { day: "Monday", breakfast: "Idly, Vada, Chutney", lunch: "Rice, Dal, Veg Curry, Curd", dinner: "Rice, Sambar, Fry, Curd" },
    { day: "Tuesday", breakfast: "Puri Bhaji", lunch: "Rice, Pappu, Fry, Curd", dinner: "Chapati, Veg Kurma, Rice, Curd" },
    { day: "Wednesday", breakfast: "Upma / Poha", lunch: "Rice, Veg Pulao, Raita", dinner: "Rice, Dal, Egg Curry / Special Veg" },
    { day: "Thursday", breakfast: "Dosa, Sambar", lunch: "Rice, Dal, Leafy Veg, Curd", dinner: "Rice, Rasam, Fry, Curd" },
    { day: "Friday", breakfast: "Mysore Bajji", lunch: "Rice, Pappu, Veg Fry, Curd", dinner: "Fried Rice / Noodles, Manchurian" },
    { day: "Saturday", breakfast: "Pongal, Chutney", lunch: "Rice, Dal, Special Veg Curry", dinner: "Chapati, Paneer Curry, Rice" },
    { day: "Sunday", breakfast: "Special Breakfast", lunch: "Chicken Biryani / Veg Biryani", dinner: "Rice, Dal, Fry, Curd" },
  ];

  return (
    <section className="py-24 bg-gray-50" id="menu">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-aos="fade-up">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-extrabold text-primary tracking-tight italic">Weekly Menu</h2>
          <div className="h-1 w-24 bg-accent mx-auto rounded-full"></div>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Enjoy nutritious, freshly prepared homely food three times a day.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {weeklyMenu.map((item, idx) => (
            <MenuDay key={idx} {...item} />
          ))}
          
          {/* Menu Notice */}
          <div className="bg-primary p-8 rounded-3xl shadow-xl flex flex-col justify-center text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-700"></div>
            <div className="relative z-10 space-y-4">
              <div className="w-12 h-12 bg-accent text-white rounded-2xl flex items-center justify-center">
                <Info size={24} />
              </div>
              <h4 className="text-xl font-bold">Important Note</h4>
              <p className="text-white/70 text-sm leading-relaxed">
                Our menu is designed to be healthy and varied. Please note that items may vary slightly based on seasonal availability and chef's recommendation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FoodMenu;
