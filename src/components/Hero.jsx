import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 bg-gradient-to-b from-slate-950 to-slate-900">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-4xl"
      >
        <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
          Hi, I'm{" "}
          <span className="text-blue-400">
            Yogesh Mishra
          </span>
        </h1>

        <p className="text-gray-300 text-xl md:text-2xl mb-10 leading-9">
          Python Developer specializing in AI apps,
          automation tools, FastAPI backends,
          and modern full-stack applications.
        </p>

        <div className="flex justify-center gap-5 flex-wrap">
          <a
            href="https://github.com/mishrayogesh214"
            target="_blank"
            className="bg-blue-500 hover:bg-blue-600 transition px-8 py-4 rounded-xl text-lg font-semibold"
          >
            View GitHub
          </a>

          <button className="border border-gray-500 hover:border-white hover:bg-white hover:text-black transition px-8 py-4 rounded-xl text-lg">
            Download Resume
          </button>
        </div>
      </motion.div>
    </section>
  );
}