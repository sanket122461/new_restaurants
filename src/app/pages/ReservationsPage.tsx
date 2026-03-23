import { useState } from "react";
import { motion } from "motion/react";
import { Calendar, Clock, Users, CheckCircle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { toast } from "sonner";

export function ReservationsPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
    specialRequests: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Reservation request submitted! We'll contact you shortly to confirm.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      date: "",
      time: "",
      guests: "",
      specialRequests: "",
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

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
            src="https://images.unsplash.com/photo-1758745474056-ae3a209ce1e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwdGFibGUlMjBzZXR0aW5nJTIwZmluZSUyMGRpbmluZ3xlbnwxfHx8fDE3NzQyNDAxNjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Reservations"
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
              Reservations
            </h1>
            <p className="text-xl md:text-2xl text-zinc-300 max-w-3xl mx-auto">
              Secure your table at SAVORIA
            </p>
          </motion.div>
        </div>
      </section>

      {/* Reservation Form Section */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 lg:p-12">
                <h2 className="text-3xl font-serif text-white mb-8">Book Your Table</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name" className="text-zinc-300 mb-2">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="bg-zinc-950 border-zinc-800 text-white focus:border-amber-500 focus:ring-amber-500/20"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-zinc-300 mb-2">Email Address *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="bg-zinc-950 border-zinc-800 text-white focus:border-amber-500 focus:ring-amber-500/20"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone" className="text-zinc-300 mb-2">Phone Number *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="bg-zinc-950 border-zinc-800 text-white focus:border-amber-500 focus:ring-amber-500/20"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="date" className="text-zinc-300 mb-2">Date *</Label>
                      <Input
                        id="date"
                        name="date"
                        type="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        className="bg-zinc-950 border-zinc-800 text-white focus:border-amber-500 focus:ring-amber-500/20"
                        min={new Date().toISOString().split("T")[0]}
                      />
                    </div>

                    <div>
                      <Label htmlFor="time" className="text-zinc-300 mb-2">Time *</Label>
                      <Select
                        value={formData.time}
                        onValueChange={(value) => setFormData({ ...formData, time: value })}
                        required
                      >
                        <SelectTrigger className="bg-zinc-950 border-zinc-800 text-white focus:border-amber-500 focus:ring-amber-500/20">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent className="bg-zinc-900 border-zinc-800">
                          {["17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"].map(
                            (time) => (
                              <SelectItem key={time} value={time} className="text-white focus:bg-zinc-800 focus:text-amber-400">
                                {time}
                              </SelectItem>
                            )
                          )}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="guests" className="text-zinc-300 mb-2">Number of Guests *</Label>
                    <Select
                      value={formData.guests}
                      onValueChange={(value) => setFormData({ ...formData, guests: value })}
                      required
                    >
                      <SelectTrigger className="bg-zinc-950 border-zinc-800 text-white focus:border-amber-500 focus:ring-amber-500/20">
                        <SelectValue placeholder="Select guests" />
                      </SelectTrigger>
                      <SelectContent className="bg-zinc-900 border-zinc-800">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                          <SelectItem key={num} value={num.toString()} className="text-white focus:bg-zinc-800 focus:text-amber-400">
                            {num} {num === 1 ? "Guest" : "Guests"}
                          </SelectItem>
                        ))}
                        <SelectItem value="9+" className="text-white focus:bg-zinc-800 focus:text-amber-400">
                          9+ Guests
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="specialRequests" className="text-zinc-300 mb-2">
                      Special Requests (Optional)
                    </Label>
                    <Textarea
                      id="specialRequests"
                      name="specialRequests"
                      value={formData.specialRequests}
                      onChange={handleChange}
                      className="bg-zinc-950 border-zinc-800 text-white focus:border-amber-500 focus:ring-amber-500/20 min-h-[120px]"
                      placeholder="Dietary restrictions, allergies, special occasions, etc."
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white py-6 rounded-full text-lg shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50 transition-all duration-300"
                  >
                    Submit Reservation Request
                  </Button>
                </form>
              </div>
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
                <h3 className="text-2xl font-serif text-white mb-6">Important Information</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-amber-500/20 to-amber-600/20 border border-amber-500/30 flex items-center justify-center">
                      <Clock className="h-6 w-6 text-amber-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-2">Opening Hours</h4>
                      <p className="text-zinc-400 text-sm">Tuesday - Thursday: 5:00 PM - 10:00 PM</p>
                      <p className="text-zinc-400 text-sm">Friday - Saturday: 5:00 PM - 11:00 PM</p>
                      <p className="text-zinc-400 text-sm">Sunday: 5:00 PM - 9:00 PM</p>
                      <p className="text-red-400 text-sm font-semibold mt-1">Closed Mondays</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-amber-500/20 to-amber-600/20 border border-amber-500/30 flex items-center justify-center">
                      <Calendar className="h-6 w-6 text-amber-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-2">Advance Booking</h4>
                      <p className="text-zinc-400 text-sm">
                        We recommend reserving your table at least 48 hours in advance.
                        Weekend reservations fill up quickly!
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-amber-500/20 to-amber-600/20 border border-amber-500/30 flex items-center justify-center">
                      <Users className="h-6 w-6 text-amber-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-2">Large Parties</h4>
                      <p className="text-zinc-400 text-sm">
                        For groups of 9 or more, please call us directly at{" "}
                        <span className="text-amber-400">(555) 123-4567</span> to arrange
                        your reservation and discuss menu options.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-amber-500/20 to-amber-600/20 border border-amber-500/30 flex items-center justify-center">
                      <CheckCircle className="h-6 w-6 text-amber-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-2">Confirmation</h4>
                      <p className="text-zinc-400 text-sm">
                        You'll receive a confirmation email within 2 hours. For immediate
                        confirmation, please call us.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-8">
                <h4 className="text-amber-400 font-semibold mb-2 text-lg">Cancellation Policy</h4>
                <p className="text-zinc-300 text-sm leading-relaxed">
                  We kindly request at least 24 hours notice for cancellations or modifications
                  to your reservation. This allows us to accommodate other guests. Thank you
                  for your understanding.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
