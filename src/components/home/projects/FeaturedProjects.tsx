"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";

const FramerLink = motion(Link);

const techTagVariants = {
    initial: { opacity: 0, scale: 0.8, y: 10 },
    animate: (i: number) => ({
        opacity: 1,
        scale: 1,
        y: 0,
        transition: {
            duration: 0.3,
            delay: 0.08 * i,
            ease: "easeOut",
        },
    }),
};

const FeaturedProjects = ({ title, summary, github, tech, index }: any) => {
    return (
        <motion.article
            className={`relative flex flex-col w-full lg:p-12 border border-solid shadow-2xl 
            sm:rounded-br-2xl sm:rounded-3xl bg-light dark:bg-dark dark:border-dark sm:p-8
            rounded-2xl rounded-br-3xl p-4 transition-shadow duration-500`}
            whileHover={{
                y: -8,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.35)",
                transition: { duration: 0.3, ease: "easeOut" },
            }}
        >
            <div className="flex flex-col items-start justify-between w-full">
                <motion.h2
                    className="w-full my-2 sm:text-4xl font-bold text-left dark:text-light text-sm"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    {title}
                </motion.h2>
                <motion.p
                    className={`py-2 font-medium text-dark dark:text-light text-sm text-justify sm:text-base
                    ${index % 2 === 1 ? 'lg:pr-6 lg:-pl-6 pr-0 pl-0' : ''} `}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    {summary}
                </motion.p>
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                    {tech.map(
                        (techItem: string, i: number) => (
                            <motion.div
                                key={i}
                                className="p-2 sm:px-4 font-medium rounded-lg shadow-xl dark:bg-light 
                                text-dark px-2 text-sm sm:text-base cursor-default"
                                variants={techTagVariants}
                                initial="initial"
                                whileInView="animate"
                                viewport={{ once: true }}
                                custom={i}
                                whileHover={{ scale: 1.1, y: -3, transition: { duration: 0.2 } }}
                            >
                                {techItem}
                            </motion.div>
                        )
                    )}
                </div>
                <motion.div
                    className="flex items-center mt-2 gap-x-4"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.4 }}
                >
                    <FramerLink
                        href={github}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ y: -2, scale: 1.05 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        <div className="flex gap-x-2 group items-center">
                            <p className="py-2 font-medium text-dark dark:text-light text-sm sm:text-base group-hover:text-[#1B9CFC] transition-colors duration-300">
                                Code
                            </p>
                            <FaGithub size={15} className="group-hover:text-[#1B9CFC] transition-colors duration-300" />
                        </div>
                    </FramerLink>
                </motion.div>
            </div>
        </motion.article>
    );
};

export default FeaturedProjects;