import React from 'react';
import { MapPin, Navigation } from 'lucide-react';

const Location = () => {
  return (
    <section className="py-24 bg-gray-50" id="location">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-aos="fade-up">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-extrabold text-primary tracking-tight">Visit Us Today</h2>
          <div className="h-1 w-24 bg-accent mx-auto rounded-full"></div>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            We are strategically located in a safe neighborhood, close to key transportation and essential services.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-20 items-stretch">
          <div className="lg:col-span-2 rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-video relative group">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15224.618422517344!2d78.3659390436262!3d17.45231273779376!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93a1b9bd7a37%3A0x1a79d6f8ac9cfb84!2sRS%20GRAND%20PG%20FOR%20MEN%20(Ac%2Fnon%20Ac)!5e0!3m2!1sen!2sin!4v1774289192239!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="RS Grand PG location map"
            />
            <div className="absolute inset-0 pointer-events-none border-2 border-primary/10 rounded-3xl"></div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="bg-white p-10 rounded-3xl shadow-xl flex flex-col gap-8 flex-grow">
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="p-3 bg-primary/5 rounded-xl text-primary h-fit">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl text-primary">Location Address</h4>
                    <p className="text-gray-500 leading-relaxed mt-1">
                      RS Grand Men&apos;s PG, <br />
                      Anjaiah Nagar, Opp. SLN Terminus, <br />
                      Gachibowli, Hyderabad, TS - 500032
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="p-3 bg-primary/5 rounded-xl text-primary h-fit">
                    <Navigation size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl text-primary">Nearby Landmarks</h4>
                    <ul className="text-gray-500 mt-1 space-y-1">
                      <li>SLN Terminus (Opposite)</li>
                      <li>DLF Cyber City (1.5 km)</li>
                      <li>Kondapur Junction (1 km)</li>
                    </ul>
                  </div>
                </div>
              </div>

              <a
                href="https://maps.app.goo.gl/nDzhzyNoQU8hGtvV6"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full mt-auto inline-flex items-center justify-center px-8 py-5 text-lg font-bold rounded-2xl text-white bg-primary hover:bg-opacity-95 transition-all shadow-xl"
              >
                Open in Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
