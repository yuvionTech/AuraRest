import { motion } from 'framer-motion';

const dishes = [
  {
    id: 1,
    name: "Wagyu Tenderloin",
    description: "Truffle mash, seasonal asparagus, red wine reduction",
    price: "$85",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    name: "Lobster Ravioli",
    description: "Hand-made pasta, saffron cream sauce, caviar",
    price: "$48",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    name: "Dark Chocolate Mousse",
    description: "Gold leaf, raspberry coulis, madagascar vanilla bean",
    price: "$24",
    image: "https://images.unsplash.com/photo-1515443961218-a51367888e4b?auto=format&fit=crop&q=80&w=800",
  },
];

export default function SignatureDishesSection() {
  return (
    <section className="py-20 md:py-32 bg-luxDark text-luxWhite">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="text-luxGold uppercase tracking-widest text-xs lg:text-sm font-medium">Culinary Masterpieces</span>
          <h2 className="font-serif text-4xl lg:text-6xl mt-4">Signature Dishes</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {dishes.map((dish, index) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="overflow-hidden mb-6 h-[400px] lg:h-[500px] relative">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-luxBlack/20 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-serif text-2xl group-hover:text-luxGold transition-colors duration-300">{dish.name}</h3>
                <span className="font-sans text-luxGold tracking-wider">{dish.price}</span>
              </div>
              <p className="text-luxWhite/60 text-sm leading-relaxed">{dish.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
