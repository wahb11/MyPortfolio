"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";

const FramerLink = motion(Link);

const FeaturedProjects = ({ title, summary, github, tech, index }: any) => {
    return (
        <article className={`relative flex flex-col w-full lg:p-12 border border-solid shadow-2xl 
        sm:rounded-br-2xl sm:rounded-3xl bg-light dark:bg-dark dark:border-dark sm:p-8
        rounded-2xl rounded-br-3xl p-4`}>
            <div className="flex flex-col items-start justify-between w-full">
                <h2 className="w-full my-2 sm:text-4xl font-bold text-left dark:text-light text-sm">
                    {title}
                </h2>
                <p className={`py-2 font-medium text-dark dark:text-light text-sm text-justify sm:text-base
                    ${index % 2 === 1 ? 'lg:pr-6 lg:-pl-6 pr-0 pl-0' : ''} `}>
                    {summary}
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                    {tech.map(
                        (techItem: string, i: number) => (
                            <div key={i} className="p-2 sm:px-4 font-medium rounded-lg shadow-xl dark:bg-light 
                            text-dark px-2 text-sm sm:text-base">
                                {techItem}
                            </div>
                        )
                    )}
                </div>
                <div className="flex items-center mt-2 gap-x-4">
                    <FramerLink
                        href={github}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        <div className="flex gap-x-2 group items-center">
                            <p className="py-2 font-medium text-dark dark:text-light text-sm sm:text-base group-hover:text-[#1B9CFC]">
                                Code
                            </p>
                            <FaGithub size={15} className="group-hover:text-[#1B9CFC]" />
                        </div>
                    </FramerLink>
                </div>
            </div>
        </article>
    );
};

export default FeaturedProjects;