import { motion } from 'framer-motion';

const testimonials = [
  {
    name: "Eleanor Vance",
    role: "Food Critic",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    text: "Aura redefines luxury dining. Every dish is a masterpiece, and the attention to detail in service is simply unmatched. An unforgettable evening."
  },
  {
    name: "James Harrington",
    role: "Sommelier",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200",
    text: "The pairing menu was extraordinary. They have managed to curate an environment that feels both exclusive and warmly welcoming."
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 md:py-32 bg-luxBlack overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="absolute top-0 left-1/2 -translate-x-1/2 text-[200px] font-serif text-luxWhite/5 leading-none select-none z-0"
        >
          &ldquo;
        </motion.div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-16 mt-16">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.3 }}
              className="flex flex-col items-center text-center"
            >
              <p className="font-serif text-xl md:text-2xl italic leading-relaxed mb-8 max-w-lg">
                "{t.text}"
              </p>
              <div className="flex flex-col items-center">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-16 h-16 rounded-full object-cover mb-4 border border-luxGold/30 p-1"
                />
                <h4 className="uppercase tracking-widest text-sm font-medium text-luxWhite">{t.name}</h4>
                <span className="text-luxGold text-xs uppercase tracking-wider mt-1">{t.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
