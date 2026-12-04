import { motion } from "framer-motion";

export function SiteFooter() {
  return (
    <footer className="mx-auto mt-auto w-full max-w-6xl px-4 py-8 text-center text-xs text-zinc-500 sm:px-6">
      Say Hello{" "}
      <motion.a
        href="https://portfoliio-omar-kamal.vercel.app/"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        whileHover={{ scale: 1.08 }}
        className="inline-block font-semibold text-zinc-300 transition-colors hover:text-violet-400"
      >
        Omar Kamal
      </motion.a>
    </footer>
  );
}
