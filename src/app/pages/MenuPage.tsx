import { motion } from "motion/react";
import { useState } from "react";

export function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("appetizers");

  const categories = [
    { id: "appetizers", name: "Appetizers" },
    { id: "mains", name: "Main Courses" },
    { id: "desserts", name: "Desserts" },
    { id: "beverages", name: "Beverages" },
  ];

  const menuItems = {
    appetizers: [
      {
        name: "Seared Scallops",
        description: "Pan-seared scallops, cauliflower purée, crispy prosciutto, microgreens",
        price: "$28",
      },
      {
        name: "Truffle Arancini",
        description: "Crispy risotto balls, black truffle, aged parmesan, truffle aioli",
        price: "$22",
      },
      {
        name: "Burrata & Heirloom Tomatoes",
        description: "Fresh burrata, heirloom tomatoes, basil, aged balsamic, olive oil",
        price: "$24",
      },
      {
        name: "Beef Carpaccio",
        description: "Thinly sliced tenderloin, arugula, capers, truffle oil, parmesan shavings",
        price: "$26",
      },
      {
        name: "Oysters Rockefeller",
        description: "Fresh oysters, spinach, pernod, parmesan, herb butter",
        price: "$32",
      },
    ],
    mains: [
      {
        name: "Wagyu Ribeye",
        description: "12oz premium wagyu, truffle mashed potatoes, seasonal vegetables, red wine jus",
        price: "$85",
      },
      {
        name: "Pan-Roasted Sea Bass",
        description: "Chilean sea bass, saffron risotto, asparagus, lemon butter sauce",
        price: "$68",
      },
      {
        name: "Rack of Lamb",
        description: "Herb-crusted New Zealand lamb, garlic confit, root vegetables, mint jus",
        price: "$72",
      },
      {
        name: "Lobster Linguine",
        description: "Fresh lobster, handmade linguine, cherry tomatoes, garlic, white wine sauce",
        price: "$58",
      },
      {
        name: "Duck Breast",
        description: "Pan-seared duck breast, orange glaze, wild rice, broccolini",
        price: "$62",
      },
      {
        name: "Wild Mushroom Risotto",
        description: "Arborio rice, seasonal mushrooms, truffle oil, aged parmesan, crispy sage",
        price: "$42",
      },
    ],
    desserts: [
      {
        name: "Chocolate Fondant",
        description: "Molten chocolate cake, vanilla bean ice cream, raspberry coulis",
        price: "$18",
      },
      {
        name: "Crème Brûlée",
        description: "Classic vanilla custard, caramelized sugar, fresh berries",
        price: "$16",
      },
      {
        name: "Tiramisu",
        description: "Traditional Italian dessert, espresso-soaked ladyfingers, mascarpone",
        price: "$16",
      },
      {
        name: "Fruit Tart",
        description: "Fresh seasonal berries, vanilla pastry cream, almond tart shell",
        price: "$15",
      },
      {
        name: "Panna Cotta",
        description: "Vanilla bean panna cotta, passion fruit sauce, mint",
        price: "$14",
      },
    ],
    beverages: [
      {
        name: "Wine Pairing",
        description: "Sommelier-selected wines paired with your meal",
        price: "$45",
      },
      {
        name: "Signature Cocktails",
        description: "Handcrafted cocktails by our master mixologist",
        price: "$18",
      },
      {
        name: "Champagne",
        description: "Selection of premium champagnes",
        price: "$25+",
      },
      {
        name: "Artisan Coffee",
        description: "Freshly brewed single-origin coffee",
        price: "$6",
      },
      {
        name: "Premium Tea Selection",
        description: "Curated selection of fine teas",
        price: "$6",
      },
    ],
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
            src="https://images.unsplash.com/photo-1709433420444-0535a5f616b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGVhayUyMGRpbm5lciUyMHByZW1pdW0lMjBwbGF0aW5nfGVufDF8fHx8MTc3NDI0MDE2MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Menu"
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
              Our Menu
            </h1>
            <p className="text-xl md:text-2xl text-zinc-300 max-w-3xl mx-auto">
              Culinary masterpieces crafted with passion and precision
            </p>
          </motion.div>
        </div>
      </section>

      {/* Menu Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-8 py-4 rounded-full text-lg font-medium transition-all duration-300 ${
                  activeCategory === category.id
                    ? "bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg shadow-amber-500/30"
                    : "bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800 hover:border-amber-500/50"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Menu Items */}
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
          >
            {menuItems[activeCategory as keyof typeof menuItems].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
                className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-amber-500/30 transition-all duration-300 group"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-serif text-white group-hover:text-amber-400 transition-colors">
                    {item.name}
                  </h3>
                  <span className="text-2xl text-amber-400 font-semibold ml-4">
                    {item.price}
                  </span>
                </div>
                <p className="text-zinc-400 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Special Note */}
      <section className="py-16 bg-gradient-to-b from-transparent to-zinc-900">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-8 text-center"
          >
            <h3 className="text-2xl font-serif text-amber-400 mb-4">
              Chef's Tasting Menu
            </h3>
            <p className="text-zinc-300 text-lg mb-2">
              Experience an exclusive 7-course journey curated by our Executive Chef
            </p>
            <p className="text-amber-400 text-3xl font-semibold">$165 per person</p>
            <p className="text-zinc-400 text-sm mt-4">
              Wine pairing available for an additional $65
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
