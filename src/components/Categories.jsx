import React from 'react';
import { Users, ArrowRight, Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const PGCard = ({ title, description, badge, available, icon: Icon, id, isRoute, href }) => {
  const cardContent = (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 flex flex-col h-full">
      <div className="relative aspect-video bg-gray-200">
        <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/20 transition-all"></div>
        {badge && (
          <div className="absolute top-4 left-4 bg-accent text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg z-10">
            {badge}
          </div>
        )}
        <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:scale-125 transition-transform duration-700">
          <Icon size={100} className="text-primary" />
        </div>
      </div>

      <div className="p-8 flex flex-col flex-grow">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 bg-accent/10 rounded-xl text-accent">
            <Icon size={24} />
          </div>
          <h3 className="text-xl font-bold text-primary">{title}</h3>
        </div>

        <p className="text-gray-600 mb-8 leading-relaxed text-sm flex-grow">
          {description}
        </p>

        <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-50">
          <span className={`text-[10px] font-bold uppercase tracking-tight ${available ? 'text-green-600' : 'text-accent'}`}>
            {available ? 'Accepting Bookings' : 'Launching Soon'}
          </span>
          <div className="text-primary font-bold inline-flex items-center group/btn text-sm">
            View Details <ArrowRight className="ml-1 group-hover/btn:translate-x-1 transition-transform" size={16} />
          </div>
        </div>
      </div>
    </div>
  );

  if (isRoute) {
    return <Link to={href} id={id} className="block h-full">{cardContent}</Link>;
  }

  return <a href={href} id={id} className="block h-full">{cardContent}</a>;
};

const Categories = () => {
  return (
    <section className="py-24 bg-white" id="properties">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-aos="fade-up">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-extrabold text-primary tracking-tight">Our Properties</h2>
          <div className="h-1 w-24 bg-accent mx-auto rounded-full"></div>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Explore our premium accommodations in Anjaiah Nagar, Gachibowli.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <PGCard
            id="rs-grand"
            title="RS Grand Men's PG"
            description="Our flagship accommodation for men with modern essentials, practical comfort, and homely food."
            available={true}
            icon={Building2}
            badge="Premium"
            href="/#home"
            isRoute={false}
          />
          <PGCard
            id="sidhi-suhashya"
            title="Sidhi Suhashya Men's PG"
            description="Located right beside RS Grand, offering the same high standards of comfort and day-to-day convenience."
            available={true}
            icon={Building2}
            badge="Nearby"
            href="/#home"
            isRoute={false}
          />
          <PGCard
            id="womens"
            title="Women's Luxury PG"
            description="A new accommodation for women, planned with comfort, cleanliness, and a secure living experience in mind."
            available={false}
            icon={Users}
            badge="Apr-May 2026"
            href="/grandeur"
            isRoute={true}
          />
        </div>
      </div>
    </section>
  );
};

export default Categories;
