import { motion } from 'framer-motion';
import { Sparkles, Utensils, Award, Heart } from 'lucide-react';

const experiences = [
  {
    icon: Utensils,
    title: "Fine Dining",
    description: "An orchestration of flavors, textures, and artful presentation."
  },
  {
    icon: Sparkles,
    title: "Premium Ingredients",
    description: "Sourced locally and globally for unparalleled quality and freshness."
  },
  {
    icon: Award,
    title: "Chef Specialties",
    description: "Award-winning creations crafted with passion and precision."
  },
  {
    icon: Heart,
    title: "Romantic Atmosphere",
    description: "Intimate lighting and elegant decor for perfect moments."
  }
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 md:py-32 bg-luxDark text-luxWhite border-t border-luxWhite/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="font-serif text-4xl lg:text-6xl mb-4">The Aura Experience</h2>
          <p className="text-luxWhite/60 text-sm lg:text-base max-w-2xl mx-auto">Beyond just a meal, we offer a multisensory journey that captivates and delights.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 xl:gap-12">
          {experiences.map((exp, index) => {
            const Icon = exp.icon;
            return (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                className="text-center group"
              >
                <div className="w-20 h-20 mx-auto mb-6 rounded-full border border-luxWhite/10 flex items-center justify-center group-hover:border-luxGold group-hover:bg-luxGold/5 transition-all duration-500">
                  <Icon className="text-luxGold" size={32} strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-2xl mb-4">{exp.title}</h3>
                <p className="text-luxWhite/60 text-sm leading-relaxed">{exp.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
