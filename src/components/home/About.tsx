"use client";
import { Education, Experience, Layout, Skills } from "@/components";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";

const AnimateNumber = ({ value }: { value: number }) => {
    const ref = useRef<any>(null);

    const motionValue = useMotionValue(0);
    const springValue = useSpring(motionValue, { duration: 3000 });
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (isInView) {
            motionValue.set(value);
        }
    }, [isInView, value, motionValue]);

    useEffect(() => {
        const unsubscribe = springValue.on("change", (latest) => {
            if (ref.current && latest.toFixed(0) <= value) {
                ref.current.textContent = latest.toFixed(0);
            }
        });
        return () => unsubscribe();
    }, [springValue, value]);

    return <span ref={ref}></span>;
};

const statVariants = {
    initial: { opacity: 0, scale: 0.5, y: 40 },
    animate: (i: number) => ({
        opacity: 1,
        scale: 1,
        y: 0,
        transition: {
            duration: 0.6,
            delay: 0.2 * i,
            ease: "easeOut",
        },
    }),
};

export const About = () => {
    const data = [
        { value: 50, text: "satisfied clients" },
        { value: 30, text: "projects completed" },
        { value: 2, text: "years of experience" },
    ];
    return (
        <section
            id="about"
            className="flex flex-col items-center justify-center w-full dark:text-light"
        >
            <Layout className="!pt-16">
                <div className="grid w-full grid-cols-8 sm:gap-16 gap-8">
                    <div className="flex justify-between col-span-8 flex-row items-center md:order-1 order-3">
                        {data.map((item, index) => (
                            <motion.div
                                key={index}
                                className="flex flex-col lg:items-end justify-center items-center"
                                variants={statVariants}
                                initial="initial"
                                whileInView="animate"
                                viewport={{ once: true }}
                                custom={index}
                            >
                                <span className="inline-block font-bold md:text-7xl sm:text-6xl text-4xl">
                                    <AnimateNumber value={item.value} />+
                                </span>
                                <h2 className="md:text-xl font-medium capitalize text-dark/75 dark:text-light/75 text-center xl:text-start sm:text-lg text-sm">
                                    {item.text}
                                </h2>
                            </motion.div>
                        ))}
                    </div>
                </div>
                <Skills />
                <Experience />
                <Education />
            </Layout>
        </section>
    );
};
