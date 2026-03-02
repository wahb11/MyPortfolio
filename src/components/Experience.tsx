"use client";
import { EXPERIENCE_DATA } from "@/config/constants";
import { motion } from "framer-motion";
import { useState } from "react";
import { AnimatedText } from "./AnimatedText";
import ExperienceDetails from "./ExperienceDetails";

const containerVariants = {
    initial: { opacity: 0, x: -60 },
    animate: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.7,
            ease: "easeOut",
            staggerChildren: 0.1,
        },
    },
};

const itemVariants = {
    initial: { opacity: 0, x: -30 },
    animate: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.4, ease: "easeOut" },
    },
};

export const Experience = () => {
    const [activeWork, setActiveWork] = useState(EXPERIENCE_DATA[0].id);

    return (
        <section id="experience" className="mt-28 max-w-[768px] mx-auto px-4">
            <AnimatedText
                text="Experience"
                className="lg:!text-8xl md:!text-7xl !text-6xl mb-16"
            />
            <motion.div
                className="w-full mt-10 flex flex-col md:flex-row gap-16"
                variants={containerVariants}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true, amount: 0.2 }}
            >
                <motion.ul className="md:w-32 flex flex-col">
                    {EXPERIENCE_DATA.map((work) => (
                        <motion.li key={work.id} variants={itemVariants}>
                            <button
                                type="button"
                                aria-pressed={activeWork === work.id}
                                onClick={() => setActiveWork(work.id)}
                                className={`${activeWork === work.id
                                    ? "dark:border-l-white dark:text-white border-l-black text-black "
                                    : "border-l-[#7c7c7c] text-[#7c7c7c]"
                                    } border-l-2 bg-transparent hover:dark:bg-[#272727] hover:bg-[#d1d1d1] py-3 text-sm cursor-pointer duration-300 px-8 font-medium
                                    transition-all`}
                            >
                                {work.label}
                            </button>
                        </motion.li>
                    ))}
                </motion.ul>
                <div>
                    {EXPERIENCE_DATA.map((work) => (
                        activeWork === work.id ? <ExperienceDetails key={work.id} {...work} /> : null
                    ))}
                </div>
            </motion.div>
        </section>
    );
};