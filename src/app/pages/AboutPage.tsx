import { motion } from "motion/react";
import { Award, Heart, Users, Clock } from "lucide-react";

export function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: "Passion",
      description: "Every dish is crafted with love and dedication to culinary excellence.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We strive for perfection in every aspect of the dining experience.",
    },
    {
      icon: Users,
      title: "Community",
      description: "Building connections through shared memorable dining moments.",
    },
    {
      icon: Clock,
      title: "Tradition",
      description: "Honoring culinary heritage while embracing innovation.",
    },
  ];

  const team = [
    {
      name: "Chef Marcus Rivera",
      role: "Executive Chef",
      image: "https://images.unsplash.com/photo-1767785990437-dfe1fe516fe8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwY2hlZiUyMHRlYW0lMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc0MjQwMTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  return (
    <div className="bg-zinc-950 min-h-screen pt-24">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
        >
          <img
            src="https://images.unsplash.com/photo-1758745474056-ae3a209ce1e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwdGFibGUlMjBzZXR0aW5nJTIwZmluZSUyMGRpbmluZ3xlbnwxfHx8fDE3NzQyNDAxNjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="About Us"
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
              Our Story
            </h1>
            <p className="text-xl md:text-2xl text-zinc-300 max-w-3xl mx-auto">
              A journey of passion, dedication, and culinary artistry
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-gradient-to-b from-zinc-950 to-zinc-900">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-block px-6 py-2 bg-amber-500/10 border border-amber-500/30 rounded-full mb-8">
              <span className="text-amber-400 text-sm uppercase tracking-widest">
                Since 2015
              </span>
            </div>
            
            <p className="text-xl text-zinc-300 leading-relaxed mb-8">
              SAVORIA began with a simple vision: to create an unforgettable dining experience
              that celebrates the finest ingredients and culinary traditions from around the world.
              Our journey started in a small kitchen with a passionate team dedicated to excellence.
            </p>
            
            <p className="text-xl text-zinc-300 leading-relaxed mb-8">
              Today, we continue to push the boundaries of gastronomy, blending innovative
              techniques with time-honored recipes. Every dish that leaves our kitchen is a
              testament to our commitment to quality, creativity, and the art of fine dining.
            </p>
            
            <p className="text-xl text-zinc-300 leading-relaxed">
              Our award-winning chefs work tirelessly to source the freshest seasonal ingredients,
              ensuring each plate tells a story of passion, precision, and perfection.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-zinc-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-serif text-white mb-4">
              Our Values
            </h2>
            <p className="text-xl text-zinc-400">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-zinc-950/50 border border-zinc-800 rounded-2xl p-8 text-center hover:border-amber-500/30 transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-amber-500/20 to-amber-600/20 border border-amber-500/30 mb-6">
                  <value.icon className="h-8 w-8 text-amber-400" />
                </div>
                <h3 className="text-2xl font-serif text-white mb-4">{value.title}</h3>
                <p className="text-zinc-400">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-gradient-to-b from-zinc-900 to-zinc-950">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-serif text-white mb-4">
              Meet Our Chef
            </h2>
            <p className="text-xl text-zinc-400">
              The culinary mastermind behind every creation
            </p>
          </motion.div>

          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-8">
                <img
                  src={team[0].image}
                  alt={team[0].name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="text-center">
                <h3 className="text-3xl font-serif text-white mb-2">{team[0].name}</h3>
                <p className="text-amber-400 text-lg mb-4">{team[0].role}</p>
                <p className="text-zinc-400 leading-relaxed max-w-xl mx-auto">
                  With over 20 years of culinary experience across Michelin-starred restaurants
                  worldwide, Chef Marcus brings unparalleled expertise and creativity to every dish.
                  His passion for perfection and innovation has earned SAVORIA its prestigious reputation.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
