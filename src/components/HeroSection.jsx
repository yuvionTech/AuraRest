import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section className="relative h-[100svh] w-full flex items-center justify-center overflow-hidden">
      {/* Background Image/Video with Overlay */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: 'easeOut' }}
          className="w-full h-full"
        >
          <img
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=2000"
            alt="Luxury fine dining atmosphere"
            className="w-full h-full object-cover"
          />
        </motion.div>
        {/* Dark elegant overlay */}
        <div className="absolute inset-0 bg-luxBlack/50"></div>
        {/* Subtle gradient from bottom for blending */}
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-luxBlack to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 lg:px-12 max-w-7xl mx-auto flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-luxGold tracking-[0.2em] md:tracking-[0.3em] uppercase text-xs md:text-base font-medium mb-4 md:mb-6"
        >
          A Culinary Journey
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="font-serif text-4xl lg:text-6xl leading-tight mb-8"
        >
          Savor the <span className="italic text-luxGold/90">Elegance</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="flex flex-col sm:flex-row gap-4 md:gap-6 w-full sm:w-auto"
        >
          <a
            href="#reservation"
            className="px-6 md:px-8 py-3 md:py-4 bg-luxGold text-luxBlack font-medium tracking-widest uppercase hover:bg-luxGoldDim transition-colors duration-300 text-sm md:text-base"
          >
            Reserve Table
          </a>
          <a
            href="#menu"
            className="px-6 md:px-8 py-3 md:py-4 border border-luxWhite/30 text-luxWhite font-medium tracking-widest uppercase hover:border-luxGold hover:text-luxGold transition-colors duration-300 backdrop-blur-sm text-sm md:text-base"
          >
            Explore Menu
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest text-luxWhite/60">Scroll</span>
        <div className="w-[1px] h-12 bg-luxWhite/20 relative overflow-hidden">
          <motion.div
            animate={{ y: ['-100%', '100%'] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
            className="absolute top-0 left-0 w-full h-1/2 bg-luxGold"
          />
        </div>
      </motion.div>
    </section>
  );
}
