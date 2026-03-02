"use client";
import { AnimatedText, Layout, ParticleContainer } from "@/components";
import { motion } from "framer-motion";
import Link from "next/link";
import { LuExternalLink } from "react-icons/lu";

const FramerLink = motion(Link);

export const CTA = () => {
    return (
        <main
            id="cta"
            className="flex items-center w-full min-h-screen text-dark dark:text-light"
        >
            <Layout className="md:!pt-0 sm:pt-16 pt-8">
                <div className="flex items-center justify-center w-full">
                    <ParticleContainer />
                    <div className="flex flex-col items-center self-center w-full max-w-3xl text-center">
                        <AnimatedText
                            text="Hi, my name is"
                            className="!font-medium sm:!text-base !text-sm"
                        />
                        <AnimatedText
                            text="Muhammad Wahb"
                            className="xl:!text-7xl lg:!text-6xl md:!text-6xl sm:!text-5xl !text-4xl"
                        />
                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
                            className="my-4 md:text-base font-medium sm:text-sm text-xs text-center max-w-2xl"
                        >
                            Passionate Full Stack Web Developer with 2+ years of experience building scalable web apps and AI-powered solutions.
                            Skilled in React, Flutter, and full-stack development, with hands-on experience integrating AI and machine learning
                            technologies to create intelligent, data-driven applications.
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 1.6, ease: "easeOut" }}
                            className="flex items-center mt-2 self-center"
                        >
                            <FramerLink
                                href="/Wahb.pdf"
                                target={"_blank"}
                                rel="noopener noreferrer"
                                className="flex items-center bg-dark text-light md:p-2.5 md:px-6 
                                rounded-lg md:text-lg font-semibold
                                hover:bg-light hover:text-dark
                                border-2 border-solid border-transparent hover:border-dark
                                dark:bg-light dark:text-dark hover:dark:bg-dark hover:dark:text-light 
                                hover:dark:border-light p-2 px-4 text-base gap-x-2
                                transition-all duration-300"
                                download={true}
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Resume
                                <LuExternalLink size={20} />
                            </FramerLink>
                            <FramerLink
                                href="mailto:Wahbusman@gmail.com"
                                target={"_blank"}
                                rel="noopener noreferrer"
                                className="ml-4 md:text-lg font-medium underline capitalize text-dark dark:text-light text-base"
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Contact
                            </FramerLink>
                        </motion.div>
                    </div>
                </div>
            </Layout>
        </main>
    );
};
