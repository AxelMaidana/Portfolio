import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { TextAnimate } from "./ui/text-animate";
import { AnimatePresence } from "motion/react";

export const Preloader = () => {
    const comp = useRef(null);
    const [showText, setShowText] = React.useState(true);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const t1 = gsap.timeline();

            t1.from("#intro-slider", {
                duration: 1.3,
                delay: 0.3,
                ease: "power4.inOut"
            })
                .to({}, { duration: 1 })
                .call(() => setShowText(false))
                .to({}, { duration: 0.5 })
                .to("#intro-slider", {
                    yPercent: -100,
                    duration: 1,
                    ease: "power4.inOut"
                })
                .set("#intro-slider", {
                    display: "none",
                });

        }, comp);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={comp} className="relative z-[9999]" aria-hidden="true">
            <div
                id="intro-slider"
                className="fixed inset-0 z-50 flex h-screen w-full flex-col items-center justify-center gap-4 bg-background tracking-tight text-foreground"
            >
                <AnimatePresence>
                    {showText && (
                        <TextAnimate
                            key="web-developer-text"
                            by="character"
                            animation="blurInUp"
                            duration={1}
                            className="text-3xl font-bold md:text-4xl"
                        >
                            Web Developer
                        </TextAnimate>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};
