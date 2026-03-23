import { motion } from "motion/react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function ContactPage() {
  return (
    <div className="bg-zinc-950 min-h-screen pt-24">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
        >
          <img
            src="https://images.unsplash.com/photo-1687945512099-400cbe94460c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXN0YXVyYW50JTIwaW50ZXJpb3IlMjBtb2Rlcm4lMjBkZXNpZ258ZW58MXx8fHwxNzc0MjQwMTU5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Contact"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-zinc-950/70" />
        </motion.div>

        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif text-white mb-4">
              Contact Us
            </h1>
            <p className="text-xl md:text-2xl text-zinc-300 max-w-3xl mx-auto">
              We'd love to hear from you
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-4xl font-serif text-white mb-8">Get In Touch</h2>
                <p className="text-zinc-400 text-lg leading-relaxed mb-8">
                  Whether you have questions about our menu, want to make a reservation, or
                  are interested in hosting a private event, we're here to help.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-14 h-14 rounded-full bg-gradient-to-br from-amber-500/20 to-amber-600/20 border border-amber-500/30 flex items-center justify-center">
                    <MapPin className="h-7 w-7 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-2">Address</h3>
                    <p className="text-zinc-400">123 Gourmet Street</p>
                    <p className="text-zinc-400">Downtown District</p>
                    <p className="text-zinc-400">New York, NY 10001</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-14 h-14 rounded-full bg-gradient-to-br from-amber-500/20 to-amber-600/20 border border-amber-500/30 flex items-center justify-center">
                    <Phone className="h-7 w-7 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-2">Phone</h3>
                    <p className="text-zinc-400 text-lg">(555) 123-4567</p>
                    <p className="text-zinc-500 text-sm mt-1">Available during operating hours</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-14 h-14 rounded-full bg-gradient-to-br from-amber-500/20 to-amber-600/20 border border-amber-500/30 flex items-center justify-center">
                    <Mail className="h-7 w-7 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-2">Email</h3>
                    <p className="text-zinc-400">info@savoria.com</p>
                    <p className="text-zinc-400">reservations@savoria.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-14 h-14 rounded-full bg-gradient-to-br from-amber-500/20 to-amber-600/20 border border-amber-500/30 flex items-center justify-center">
                    <Clock className="h-7 w-7 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-2">Hours</h3>
                    <div className="space-y-1">
                      <p className="text-zinc-400">Tuesday - Thursday: 5:00 PM - 10:00 PM</p>
                      <p className="text-zinc-400">Friday - Saturday: 5:00 PM - 11:00 PM</p>
                      <p className="text-zinc-400">Sunday: 5:00 PM - 9:00 PM</p>
                      <p className="text-red-400 font-semibold mt-2">Closed Mondays</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-[600px] rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl bg-zinc-900"
            >
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center p-8">
                  <MapPin className="h-16 w-16 text-amber-400 mx-auto mb-4" />
                  <h3 className="text-2xl font-serif text-white mb-2">Visit Us</h3>
                  <p className="text-zinc-400 mb-4">123 Gourmet Street, Downtown District</p>
                  <p className="text-zinc-400 mb-6">New York, NY 10001</p>
                  <a
                    href="https://maps.google.com/?q=123+Gourmet+Street+New+York+NY"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white rounded-full transition-all duration-300 hover:scale-105"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-16 bg-gradient-to-b from-transparent to-zinc-900">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-12 text-center"
          >
            <h3 className="text-3xl font-serif text-white mb-4">Private Events</h3>
            <p className="text-zinc-400 text-lg mb-6 max-w-2xl mx-auto">
              Planning a special celebration? We offer private dining experiences and event
              hosting for groups of all sizes. Contact us to discuss your requirements.
            </p>
            <a
              href="mailto:events@savoria.com"
              className="inline-block px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white rounded-full transition-all duration-300 hover:scale-105 shadow-lg shadow-amber-500/30"
            >
              Email for Private Events
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}