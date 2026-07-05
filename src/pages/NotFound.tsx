import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex flex-col"
    >

      
      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center bg-[#0A0A0C]">
        <div className="max-w-5xl mx-auto relative px-4">
          <div className="flex items-center justify-center min-h-[200px] border-2 border-white bg-[#141417] p-12 shadow-[8px_8px_0px_0px_#E60000]">
            <div className="text-center">
              <h1 className="text-6xl font-extrabold text-white mb-4 tracking-tighter uppercase">404</h1>
              <p className="text-sm font-mono text-[#71717A] uppercase tracking-widest">
                // PAGE_NOT_FOUND
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
