import React from 'react';
import TechIcon from './TechIcon';

const TECHS = [
    'react',
    'js',
    'gsap',
    'typescript',
    'html',
    'css',
    'tailwind',
    'astro',
    'firebase',
    'github',
    'docker',
    'python',
    'django',
    'sql',
    'php',
];

const InfiniteTechCarousel: React.FC = () => {
    return (
        <section
            className="py-6 w-full overflow-hidden"
            aria-label="Tech carousel"
        >
            <div className="opacity-85 w-full mask-linear-gradient">
                <div className="flex w-max animate-infinite-scroll hover:paused">
                    {/* Icons */}
                    {TECHS.map((tech, index) => (
                        <div
                            key={`tech-1-${index}`}
                            className="flex items-center justify-center w-[80px] h-[64px] mx-5"
                        >
                            <TechIcon name={tech} size={48} />
                        </div>
                    ))}

                    {/* Duplicates */}
                    {TECHS.map((tech, index) => (
                        <div
                            key={`tech-2-${index}`}
                            className="flex items-center justify-center w-[80px] h-[64px] mx-5"
                        >
                            <TechIcon name={tech} size={48} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default InfiniteTechCarousel;
