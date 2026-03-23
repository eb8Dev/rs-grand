import React from 'react';

const Gallery = () => {
  // Placeholder images - in a real app, these would be actual PG photos
const images = [
  { url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800', title: 'Well-Maintained Room' },
  { url: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&q=80&w=800', title: 'Comfortable Interior' },
  { url: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800', title: 'Common Dining' },
  { url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=800', title: 'Shared Accommodation' },
  { url: 'https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&q=80&w=800', title: 'Convenient & Connected' },
  { url: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800', title: 'Hygienic Washrooms' },
];

  return (
    <section className="py-24 bg-gray-50" id="gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-aos="fade-up">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-extrabold text-primary tracking-tight">Our Gallery</h2>
          <div className="h-1 w-24 bg-accent mx-auto rounded-full"></div>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Take a look at our quality accommodations and clean, shared facilities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, idx) => (
            <div key={idx} className="group relative overflow-hidden rounded-3xl shadow-xl aspect-square">
              <img 
                src={image.url} 
                alt={image.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                <p className="text-white font-bold text-xl">{image.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
