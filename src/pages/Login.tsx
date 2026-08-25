import { motion } from "framer-motion";

export default function Login() {
  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="bg-slate-800 p-8 rounded-2xl shadow-2xl w-full max-w-md border border-slate-700"
      >
        <h2 className="text-3xl font-bold text-center text-white mb-2">
          Pharellsoft Tech
        </h2>
        <p className="text-slate-400 text-center mb-8">
          Ingresa a tu cuenta para continuar
        </p>

        <form className="space-y-6">
          <div>
            <label className="block text-slate-300 text-sm font-medium mb-2">
              Correo Electrónico
            </label>
            <input
              type="email"
              className="w-full bg-slate-900 text-white border border-slate-600 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
              placeholder="ejemplo@correo.com"
            />
          </div>

          <div>
            <label className="block text-slate-300 text-sm font-medium mb-2">
              Contraseña
            </label>
            <input
              type="password"
              className="w-full bg-slate-900 text-white border border-slate-600 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
              placeholder="••••••••"
            />
          </div>

          <button
            type="button"
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 px-4 rounded-lg transition-colors mt-4"
          >
            Iniciar Sesión
          </button>
        </form>
      </motion.div>
    </div>
  );
}
