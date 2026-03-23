import React, { useRef, useState } from 'react';
import { Phone, Mail, Send, MessageCircle, CheckCircle2, Loader2 } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const form = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const whatsappNumber = '9177266180';
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=Hi RS Grand PG, I'm interested in knowing more about your accommodation.`;

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const timeInput = form.current.querySelector('input[name="time"]');
    if (timeInput) {
      timeInput.value = new Date().toLocaleString();
    }

    const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      alert("Inquiry form isn't configured yet. Please use WhatsApp or Call for now.");
      setIsSubmitting(false);
      return;
    }

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then(() => {
        setIsSent(true);
        setIsSubmitting(false);
        form.current.reset();
        window.setTimeout(() => setIsSent(false), 5000);
      })
      .catch(() => {
        alert('Failed to send inquiry. Please try WhatsApp or Call instead.');
        setIsSubmitting(false);
      });
  };

  return (
    <section className="py-24 bg-white" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-aos="fade-up">
        <div className="bg-primary rounded-[3rem] overflow-hidden shadow-2xl relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -mr-48 -mt-48"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -ml-32 -mb-32"></div>

          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-12 md:p-20 flex flex-col justify-center gap-8 relative z-10 text-white">
              <div className="space-y-4">
                <h2 className="text-4xl font-extrabold tracking-tight">Get in Touch</h2>
                <p className="text-white/70 text-lg max-w-md">
                  Have questions? We&apos;re here to help you find the right room.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-5">
                  <div className="p-3 bg-white/10 rounded-2xl text-accent">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-white/50 uppercase font-bold tracking-widest">Phone</p>
                    <p className="text-xl font-bold">9177266180, 9652196844</p>
                  </div>
                </div>
                <div className="flex items-center gap-5">
                  <div className="p-3 bg-white/10 rounded-2xl text-accent">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-white/50 uppercase font-bold tracking-widest">Email</p>
                    <p className="text-xl font-bold">rsgrandpg@gmail.com</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mt-4">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-4 rounded-2xl font-bold transition-all shadow-lg text-lg group"
                >
                  <MessageCircle size={24} className="group-hover:scale-110 transition-transform" /> WhatsApp Us
                </a>
              </div>
            </div>

            <div className="bg-white/5 p-8 md:p-20 relative z-10">
              <div className="bg-white p-10 rounded-[2rem] shadow-2xl">
                {isSent ? (
                  <div className="py-12 flex flex-col items-center text-center space-y-4">
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                      <CheckCircle2 size={48} />
                    </div>
                    <h3 className="text-2xl font-bold text-primary">Inquiry Sent</h3>
                    <p className="text-gray-500">We&apos;ll get back to you shortly.</p>
                  </div>
                ) : (
                  <form ref={form} onSubmit={sendEmail} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-primary px-1">Full Name</label>
                        <input
                          type="text"
                          name="user_name"
                          required
                          placeholder="Ravi Kumar"
                          className="w-full px-5 py-4 bg-gray-50 rounded-xl border border-gray-100 focus:outline-none focus:border-accent transition-all text-gray-700"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-primary px-1">Phone Number</label>
                        <input
                          type="tel"
                          name="user_phone"
                          required
                          placeholder="+91 ..."
                          className="w-full px-5 py-4 bg-gray-50 rounded-xl border border-gray-100 focus:outline-none focus:border-accent transition-all text-gray-700"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-primary px-1">Message</label>
                      <textarea
                        name="message"
                        required
                        placeholder="Tell us about your requirements..."
                        rows="4"
                        className="w-full px-5 py-4 bg-gray-50 rounded-xl border border-gray-100 focus:outline-none focus:border-accent transition-all text-gray-700 resize-none"
                      ></textarea>
                    </div>
                    <input type="hidden" name="time" value={new Date().toLocaleString()} />
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-primary py-5 rounded-2xl text-white font-bold text-lg hover:bg-opacity-90 transition-all shadow-xl flex items-center justify-center gap-3 disabled:bg-gray-400"
                    >
                      {isSubmitting ? (
                        <>Sending... <Loader2 size={20} className="animate-spin" /></>
                      ) : (
                        <>Send Inquiry <Send size={20} /></>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
