export default function Footer() {
  return (
    <footer className="bg-luxBlack pt-20 pb-10 border-t border-luxWhite/5 text-center md:text-left">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <a href="#" className="font-serif text-3xl tracking-widest text-luxWhite uppercase mb-6 inline-block">
              Aura
            </a>
            <p className="text-luxWhite/50 text-sm leading-relaxed">
              A symphony of taste and elegance, bringing you the finest culinary experiences in the heart of the city.
            </p>
          </div>
          
          <div>
            <h4 className="font-serif text-lg text-luxWhite mb-6">Contact</h4>
            <ul className="text-luxWhite/50 text-sm space-y-3">
              <li>123 Luxury Avenue</li>
              <li>Metropolis, NY 10001</li>
              <li>+1 (555) 123-4567</li>
              <li>info@auradining.com</li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-luxWhite mb-6">Hours</h4>
            <ul className="text-luxWhite/50 text-sm space-y-3">
              <li>Mon - Thu: 5pm - 11pm</li>
              <li>Fri - Sat: 5pm - 12am</li>
              <li>Sun: 4pm - 10pm</li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-luxWhite mb-6">Newsletter</h4>
            <p className="text-luxWhite/50 text-sm mb-4">Subscribe for exclusive events and seasonal menus.</p>
            <div className="flex border-b border-luxWhite/20 pb-2">
              <input
                type="email"
                placeholder="Email Address"
                className="bg-transparent w-full focus:outline-none text-luxWhite text-sm placeholder:text-luxWhite/30"
              />
              <button className="text-luxGold uppercase text-xs tracking-widest font-medium hover:text-luxWhite transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-luxWhite/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-luxWhite/30 text-xs tracking-widest uppercase">
            &copy; {new Date().getFullYear()} Aura Dining. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-luxWhite/30 hover:text-luxGold text-sm transition-colors">Instagram</a>
            <a href="#" className="text-luxWhite/30 hover:text-luxGold text-sm transition-colors">Facebook</a>
            <a href="#" className="text-luxWhite/30 hover:text-luxGold text-sm transition-colors">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
