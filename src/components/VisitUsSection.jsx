import { motion } from 'framer-motion';
import { MapPin, Clock, Phone } from 'lucide-react';
import visitUsVideo from '../assets/visitUs.mp4';

export default function VisitUsSection() {
  return (
    <section id="visit" className="py-20 lg:py-32 px-6 lg:px-12 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">
        
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="w-full lg:w-1/2 order-2 lg:order-1"
        >
          <h2 className="font-serif text-4xl lg:text-6xl mb-6">An Atmosphere of Refinement</h2>
          <p className="text-luxWhite/70 leading-relaxed mb-8 lg:mb-10 text-base lg:text-lg">
            Nestled in the heart of the city, Aura offers a sanctuary of taste and elegance. 
            Our spaces are meticulously designed to provide an intimate setting for unforgettable culinary experiences.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6 lg:gap-8">
            <div className="flex items-start gap-4">
              <MapPin className="text-luxGold mt-1 shrink-0" size={20} />
              <div>
                <h4 className="font-serif text-lg lg:text-xl mb-1">Location</h4>
                <p className="text-luxWhite/60 text-sm lg:text-base">123 Luxury Avenue, Prestige District<br/>Metropolis, NY 10001</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="text-luxGold mt-1 shrink-0" size={20} />
              <div>
                <h4 className="font-serif text-lg lg:text-xl mb-1">Hours</h4>
                <p className="text-luxWhite/60 text-sm lg:text-base">Mon - Sun: 5:00 PM - 11:30 PM<br/>Reservations recommended</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="text-luxGold mt-1 shrink-0" size={20} />
              <div>
                <h4 className="font-serif text-lg lg:text-xl mb-1">Contact</h4>
                <p className="text-luxWhite/60 text-sm lg:text-base">+1 (555) 123-4567<br/>reservations@auradining.com</p>
              </div>
            </div>
          </div>

          <a href="#reservation" className="inline-block mt-10 lg:mt-12 pb-2 border-b border-luxGold text-luxGold uppercase tracking-widest text-xs hover:text-luxWhite hover:border-luxWhite transition-colors">
            Get Directions
          </a>
        </motion.div>

        {/* Video / Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="relative w-full lg:w-1/2 h-[400px] lg:h-[600px] order-1 lg:order-2 overflow-hidden rounded-sm"
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source 
              src={visitUsVideo} 
              type="video/mp4" 
            />
            Your browser does not support the video tag.
          </video>
          {/* Decorative frame */}
          <div className="absolute inset-0 border border-luxGold/30 -translate-x-3 -translate-y-3 md:-translate-x-4 md:-translate-y-4 rounded-sm pointer-events-none -z-10"></div>
          {/* Overlay for text legibility if needed, but here it's fine */}
          <div className="absolute inset-0 bg-luxBlack/20 pointer-events-none"></div>
        </motion.div>

      </div>
    </section>
  );
}
