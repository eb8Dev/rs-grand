import React from 'react';
import { Share2, Camera, Users, MapPin, Phone, Mail } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Footer = () => {
  const location = useLocation();

  return (
    <footer className="bg-primary pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-white tracking-tight">
              RS GRAND <span className="text-accent">PG</span>
            </h3>
            <p className="text-white/60 leading-relaxed max-w-sm">
              Providing well-managed accommodation for men at RS Grand and Sidhi Suhashya, with our women's facility launching soon.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-white hover:bg-accent transition-all duration-300 shadow-xl border border-white/10" aria-label="Residents">
                <Users size={18} />
              </a>
              <a href="#gallery" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-white hover:bg-accent transition-all duration-300 shadow-xl border border-white/10" aria-label="Gallery">
                <Camera size={18} />
              </a>
              <a href="https://maps.app.goo.gl/nDzhzyNoQU8hGtvV6" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-white hover:bg-accent transition-all duration-300 shadow-xl border border-white/10" aria-label="Share location">
                <Share2 size={18} />
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-white font-bold text-lg uppercase tracking-widest border-b border-accent w-fit pb-1">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-white/60 hover:text-accent transition-colors">Home (Men's PG)</Link></li>
              <li><Link to="/grandeur" className="text-white/60 hover:text-accent transition-colors">Grandeur (Women's PG)</Link></li>
              <li><Link to={`${location.pathname}#amenities`} className="text-white/60 hover:text-accent transition-colors">Amenities</Link></li>
              <li><Link to={`${location.pathname}#location`} className="text-white/60 hover:text-accent transition-colors">Location</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-white font-bold text-lg uppercase tracking-widest border-b border-accent w-fit pb-1">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 items-center text-white/60">
                <Phone size={18} className="text-accent" />
                <span>9177266180, 9652196844</span>
              </li>
              <li className="flex gap-3 items-center text-white/60">
                <Mail size={18} className="text-accent" />
                <span>rsgrandpg@gmail.com</span>
              </li>
              <li className="flex gap-3 items-center text-white/60">
                <MapPin size={18} className="text-accent" />
                <span className="text-sm">Anjaiah Nagar, Gachibowli, Hyderabad</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center">
          <p className="text-white/40 text-sm">
            Copyright {new Date().getFullYear()} RS GRAND PG. All rights reserved. Made with gratitude.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
