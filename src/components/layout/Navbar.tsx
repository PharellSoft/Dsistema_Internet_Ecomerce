import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-slate-900 text-white p-4 shadow-lg sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Pharellsoft Tech
        </h1>
        <div className="space-x-6 font-semibold hidden md:block">
          <button className="hover:text-blue-400 transition-colors">
            Laptops
          </button>
          <button className="hover:text-blue-400 transition-colors">
            Componentes
          </button>
          <button className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg transition-colors">
            Carrito (0)
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
