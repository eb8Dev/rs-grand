import React, { useState, useEffect } from 'react';
import { Bell, X, Info } from 'lucide-react';

const AnnouncementModal = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if the user has already seen the announcement in this session
    const hasSeenAnnouncement = sessionStorage.getItem('hasSeenAnnouncement');
    
    if (!hasSeenAnnouncement) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1500); // Show after 1.5 seconds
      return () => clearTimeout(timer);
    }
  }, []);

  const closeAnnouncement = () => {
    setIsVisible(false);
    sessionStorage.setItem('hasSeenAnnouncement', 'true');
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-primary/40 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white rounded-[2rem] shadow-2xl max-w-lg w-full overflow-hidden relative border border-gray-100 animate-in zoom-in-95 duration-300">
        
        {/* Header Decor */}
        <div className="bg-primary p-8 text-white relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full -mr-16 -mt-16"></div>
          <button 
            onClick={closeAnnouncement}
            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
          
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-12 h-12 bg-accent text-white rounded-2xl flex items-center justify-center shadow-lg">
              <Bell size={24} className="animate-bounce" />
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight leading-none">Notice Board</h2>
              <p className="text-white/60 text-sm mt-1">Important Updates</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 space-y-6">
          <div className="space-y-4">
            <div className="flex gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
              <div className="text-accent flex-shrink-0 mt-1">
                <Info size={20} />
              </div>
              <div>
                <h4 className="font-bold text-primary">Women's PG Launching Soon</h4>
                <p className="text-gray-500 text-sm leading-relaxed mt-1">
                  Pre-bookings are now open for our new Women's Luxury PG facility opening in April-May 2026.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
              <div className="text-accent flex-shrink-0 mt-1">
                <Info size={20} />
              </div>
              <div>
                <h4 className="font-bold text-primary">Limited Vacancies</h4>
                <p className="text-gray-500 text-sm leading-relaxed mt-1">
                  Currently, we have 2 sharing and 3 sharing vacancies available in RS Grand Men's PG.
                </p>
              </div>
            </div>
          </div>

          <button 
            onClick={closeAnnouncement}
            className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-opacity-95 transition-all shadow-xl"
          >
            Got it, Thanks!
          </button>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementModal;
