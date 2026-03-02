import { ExperienceProps } from "@/config/types";
import { AnimatePresence, motion } from "framer-motion";
import { TiArrowForward } from "react-icons/ti";

const detailVariants = {
  initial: { opacity: 0, x: 20 },
  animate: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
      delay: 0.15 * i,
      ease: "easeOut",
    },
  }),
  exit: { opacity: 0, x: -20, transition: { duration: 0.2 } },
};

const ExperienceDetails: React.FC<ExperienceProps> = ({ title, company, period, duration, details }) => {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={company}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full"
      >
        <motion.h3
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex gap-1 font-medium text-xl"
        >
          {title}
          <span className="dark:text-white text-black tracking-wide font-semibold">@{company}</span>
        </motion.h3>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="text-sm mt-1 font-medium dark:text-[#939393] text-gray-700"
        >
          {period}
        </motion.p>
        {duration && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.25 }}
            className="dark:text-white text-black text-sm mt-1 tracking-wide inline-block"
          >
            Duration: {duration}
          </motion.span>
        )}
        <ul className="mt-6 flex flex-col gap-3">
          {details.map((detail, index) => (
            <motion.li
              key={index}
              className="text-base flex gap-2 dark:text-[#939393] text-gray-700"
              variants={detailVariants}
              initial="initial"
              animate="animate"
              custom={index}
            >
              <motion.span
                className="dark:text-white text-black mt-1"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.15 * index + 0.1 }}
              >
                <TiArrowForward />
              </motion.span>
              {detail}
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </AnimatePresence>
  );
};

export default ExperienceDetails;