import { motion } from 'framer-motion';

export default function ReservationSection() {
  return (
    <section id="reservation" className="py-24 md:py-32 bg-luxDark relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-luxGold/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-luxGold uppercase tracking-widest text-sm font-medium block mb-4">Join Us</span>
          <h2 className="font-serif text-4xl lg:text-6xl mb-6">Make a Reservation</h2>
          <p className="text-luxWhite/60">
            For parties larger than 6, or for private dining inquiries, please contact us directly.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto bg-luxBlack p-6 sm:p-8 md:p-12 border border-luxWhite/10 shadow-2xl"
        >
          <form className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 md:gap-y-8">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-luxWhite/60">Name</label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full bg-transparent border-b border-luxWhite/20 py-2 text-luxWhite focus:outline-none focus:border-luxGold transition-colors placeholder:text-luxWhite/20 text-sm md:text-base"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-luxWhite/60">Email</label>
              <input
                type="email"
                placeholder="john@example.com"
                className="w-full bg-transparent border-b border-luxWhite/20 py-2 text-luxWhite focus:outline-none focus:border-luxGold transition-colors placeholder:text-luxWhite/20 text-sm md:text-base"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-luxWhite/60">Date</label>
              <input
                type="date"
                className="w-full bg-transparent border-b border-luxWhite/20 py-2 text-luxWhite focus:outline-none focus:border-luxGold transition-colors opacity-80 text-sm md:text-base"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-luxWhite/60">Time</label>
              <select className="w-full bg-transparent border-b border-luxWhite/20 py-2 text-luxWhite focus:outline-none focus:border-luxGold transition-colors appearance-none text-sm md:text-base">
                <option value="18:00" className="bg-luxBlack">6:00 PM</option>
                <option value="19:00" className="bg-luxBlack">7:00 PM</option>
                <option value="20:00" className="bg-luxBlack">8:00 PM</option>
                <option value="21:00" className="bg-luxBlack">9:00 PM</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-luxWhite/60">Guests</label>
              <select className="w-full bg-transparent border-b border-luxWhite/20 py-2 text-luxWhite focus:outline-none focus:border-luxGold transition-colors appearance-none text-sm md:text-base">
                <option value="1" className="bg-luxBlack">1 Person</option>
                <option value="2" className="bg-luxBlack">2 People</option>
                <option value="3" className="bg-luxBlack">3 People</option>
                <option value="4" className="bg-luxBlack">4 People</option>
              </select>
            </div>
            <div className="flex items-end pt-4 sm:pt-0">
              <button
                type="button"
                className="w-full bg-luxGold text-luxBlack py-3 md:py-4 uppercase tracking-widest font-medium hover:bg-luxGoldDim transition-colors text-sm"
              >
                Confirm Booking
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
