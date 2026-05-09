import { motion } from 'framer-motion';
import menuPdf from "../assets/menu.pdf";

const menuPreview = [
  {
    category: "Starters",
    items: [
      { name: "Oysters Rockefeller", price: "$28", description: "Spinach, pernod, hollandaise" },
      { name: "Beef Carpaccio", price: "$24", description: "Truffle oil, parmesan, arugula" },
      { name: "Seared Scallops", price: "$32", description: "Cauliflower purée, pancetta crisp" },
    ]
  },
  {
    category: "Main Course",
    items: [
      { name: "Duck à l'Orange", price: "$52", description: "Grand marnier glaze, wild rice" },
      { name: "Chilean Sea Bass", price: "$48", description: "Miso glaze, baby bok choy" },
      { name: "Rack of Lamb", price: "$58", description: "Herb crusted, mint chimichurri" },
    ]
  }
];

export default function MenuPreviewSection() {
  return (
    <section id="menu" className="py-20 lg:py-32 bg-luxBlack">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="text-luxGold uppercase tracking-[0.2em] text-xs lg:text-sm font-medium mb-4 block">Tasting Menu</span>
          <h2 className="font-serif text-4xl lg:text-6xl leading-tight">A Glimpse of Our Offerings</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 max-w-5xl mx-auto">
          {menuPreview.map((section, idx) => (
            <motion.div
              key={section.category}
              initial={{ opacity: 0, x: idx === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="font-serif text-2xl md:text-3xl mb-8 pb-4 border-b border-luxWhite/10">{section.category}</h3>
              <div className="space-y-8">
                {section.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="group">
                    <div className="flex justify-between items-baseline mb-2 gap-2">
                      <h4 className="font-serif text-lg md:text-xl group-hover:text-luxGold transition-colors shrink-0">{item.name}</h4>
                      <div className="flex-1 border-b border-dotted border-luxWhite/20 relative top-[-6px] hidden sm:block"></div>
                      <span className="text-luxGold tracking-wider text-sm md:text-base ml-auto shrink-0">{item.price}</span>
                    </div>
                    <p className="text-luxWhite/50 text-xs md:text-sm italic">{item.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-20 text-center"
        >
          <a
            href={menuPdf}
            target="_blank"
            className="inline-block px-10 py-4 border border-luxGold text-luxGold uppercase tracking-widest text-sm hover:bg-luxGold hover:text-luxBlack transition-all duration-300"
          >
            View Full Menu
          </a>
        </motion.div>
      </div>
    </section>
  );
}
