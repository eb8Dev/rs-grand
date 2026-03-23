import React from 'react';
import { Clock, Ban, UserCheck, ShieldAlert, Volume2, Coffee, Utensils, Moon } from 'lucide-react';

const GuidelineItem = ({ icon: Icon, title, description, isRestriction }) => (
  <div className={`p-6 rounded-2xl border transition-all duration-300 ${
    isRestriction ? 'bg-red-50/50 border-red-100 hover:bg-red-50' : 'bg-gray-50 border-gray-100 hover:bg-white hover:shadow-lg'
  }`}>
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
      isRestriction ? 'bg-red-100 text-red-600' : 'bg-primary/5 text-primary'
    }`}>
      <Icon size={24} />
    </div>
    <h4 className={`font-bold mb-2 ${isRestriction ? 'text-red-900' : 'text-primary'}`}>{title}</h4>
    <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
  </div>
);

const TimetableItem = ({ time, activity, icon: Icon }) => (
  <div className="flex items-center gap-6 p-4 rounded-2xl hover:bg-primary/5 transition-colors group">
    <div className="text-primary font-bold w-24 text-sm tracking-tight">{time}</div>
    <div className="w-10 h-10 rounded-full bg-accent/10 text-accent flex items-center justify-center group-hover:scale-110 transition-transform">
      <Icon size={18} />
    </div>
    <div className="text-gray-700 font-medium">{activity}</div>
  </div>
);

const ResidentGuidelines = () => {
  const rules = [
    { icon: Ban, title: "No Alcohol/Smoking", description: "Strictly prohibited inside the premises to maintain a healthy environment.", isRestriction: true },
    { icon: ShieldAlert, title: "Gate Timings", description: "Main gate closes at 10:30 PM. Late entry requires prior permission.", isRestriction: true },
    { icon: UserCheck, title: "Guest Policy", description: "Day guests allowed in common areas only. No overnight stays without approval.", isRestriction: false },
    { icon: Volume2, title: "Silence Hours", description: "Please maintain silence between 11:00 PM and 6:00 AM for everyone's rest.", isRestriction: false },
  ];

  const schedule = [
    { time: "07:30 AM", activity: "Breakfast Served", icon: Coffee },
    { time: "09:30 AM", activity: "Breakfast Ends", icon: Clock },
    { time: "12:30 PM", activity: "Lunch Starts", icon: Utensils },
    { time: "02:00 PM", activity: "Lunch Ends", icon: Clock },
    { time: "07:30 PM", activity: "Dinner Starts", icon: Utensils },
    { time: "09:30 PM", activity: "Dinner Ends", icon: Clock },
    { time: "10:30 PM", activity: "Main Gate Closing", icon: Moon },
  ];

  return (
    <section className="py-24 bg-white" id="guidelines">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-aos="fade-up">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-extrabold text-primary tracking-tight">Resident Guidelines</h2>
          <div className="h-1 w-24 bg-accent mx-auto rounded-full"></div>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Essential information for a harmonious and organized living experience.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Rules & Restrictions */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            {rules.map((rule, idx) => (
              <GuidelineItem key={idx} {...rule} />
            ))}
          </div>

          {/* Daily Timetable */}
          <div className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100">
            <h3 className="text-2xl font-bold text-primary mb-8 px-4">Daily Timetable</h3>
            <div className="space-y-2">
              {schedule.map((item, idx) => (
                <TimetableItem key={idx} {...item} />
              ))}
            </div>
            <p className="mt-8 px-4 text-xs text-gray-400 italic">
              * Timings are subject to minor changes based on seasonality and management decisions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResidentGuidelines;
