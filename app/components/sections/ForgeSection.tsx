import { useRef } from 'react';
import { motion, useMotionValue, useTransform, useMotionTemplate } from 'framer-motion';
import { Cpu, Database, Layout, Globe } from 'lucide-react';
import { SectionLabel } from '../shared/SectionLabel';

interface RelicCardProps {
  name: string;
  icon: any;
  desc: string;
  skills: string[];
  index: number;
  image: string;
}

const RelicCard = ({ name, icon: Icon, desc, skills, index, image }: RelicCardProps) => {
    const cardRef = useRef(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = (e: React.MouseEvent) => {
        const { left, top, width, height } = cardRef.current!.getBoundingClientRect();
        mouseX.set(e.clientX - left - width / 2);
        mouseY.set(e.clientY - top - height / 2);
    };

    const rotateX = useTransform(mouseY, [-200, 200], [5, -5]);
    const rotateY = useTransform(mouseX, [-200, 200], [-5, 5]);

    return (
        <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.8, ease: "easeOut" }}
            style={{ perspective: 1000 }}
            className={`w-full h-[500px] cursor-none group ${index % 2 === 0 ? 'md:mt-0' : 'md:mt-24'}`} 
        >
            <motion.div
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                className="relative w-full h-full bg-[#1c1917] rounded-xl overflow-hidden shadow-2xl border border-[#3d3228] group-hover:border-orange-500/50 transition-colors duration-500"
            >
                <div className="absolute inset-0 z-0">
                    <img 
                        src={image} 
                        alt={name} 
                        className="w-full h-full object-cover opacity-40 grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-[#1c1917]/80 to-transparent opacity-90 group-hover:opacity-60 transition-opacity duration-500" />
                </div>

                <div className="absolute inset-0 z-20 flex flex-col justify-end p-8 transition-all duration-500 group-hover:translate-y-[-10px]">
                    <div className="mb-auto pt-8 flex justify-center opacity-100 group-hover:opacity-0 transition-opacity duration-300">
                        <div className="w-16 h-16 border border-orange-500/30 rounded-full flex items-center justify-center animate-pulse">
                            <Icon className="text-orange-500/50" size={32} />
                        </div>
                    </div>

                    <div className="border-l-2 border-orange-500/50 pl-4 mb-4">
                        <h4 className="text-orange-500/70 text-xs font-serif tracking-[0.3em] uppercase mb-1">Artifact {index + 1}</h4>
                        <h3 className="text-3xl font-serif font-bold text-[#e3d5c6] leading-tight">{name}</h3>
                    </div>
                    
                    <p className="text-[#8c7b6c] font-serif italic text-sm line-clamp-2 group-hover:line-clamp-none transition-all duration-300">
                        {desc}
                    </p>

                    <div className="mt-6 pt-6 border-t border-[#3d3228] opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                        <div className="flex flex-wrap gap-2">
                            {skills.map((skill, i) => (
                                <span key={i} className="px-2 py-1 bg-orange-500/10 border border-orange-500/20 text-orange-300 text-[10px] font-mono rounded tracking-wider uppercase">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-700 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-screen pointer-events-none" />
            </motion.div>
        </motion.div>
    );
};

export const ForgeSection = () => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const { currentTarget, clientX, clientY } = e;
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    };

    const artifacts = [
        { 
            name: "Logic Core", 
            icon: Cpu, 
            desc: "A pulsing heart of pure computation, capable of processing infinite logic streams.", 
            skills: ["React", "Next.js", "TypeScript", "Redux"],
            image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1740&auto=format&fit=crop" 
        },
        { 
            name: "Data Monolith", 
            icon: Database, 
            desc: "An eternal vault where memories are etched into silicon stone, never to be lost.", 
            skills: ["PostgreSQL", "Firebase", "Prisma", "Redis"],
            image: "https://images.unsplash.com/photo-1558494949-ef526b0042a0?q=80&w=1740&auto=format&fit=crop" 
        },
        { 
            name: "Aether Canvas", 
            icon: Layout, 
            desc: "A window into the visual realm, structuring the invisible currents of design.", 
            skills: ["Tailwind", "Framer Motion", "Figma", "GSAP"],
            image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1664&auto=format&fit=crop" 
        },
        { 
            name: "Nexus Link", 
            icon: Globe, 
            desc: "The bridge between worlds, connecting distant nodes in a vast web of starlight.", 
            skills: ["Node.js", "GraphQL", "REST API", "Docker"],
            image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1744&auto=format&fit=crop" 
        },
    ];

    return (
        <section 
            className="relative w-screen h-screen overflow-y-auto overflow-x-hidden bg-[#0f0c08] text-[#d4b483] flex-shrink-0 no-scrollbar group"
            onMouseMove={handleMouseMove}
        >
            <div className="min-h-screen flex flex-col items-center relative py-24 px-6">
                
                <motion.div 
                    className="absolute inset-0 pointer-events-none opacity-20 z-0"
                    style={{
                        background: useMotionTemplate`radial-gradient(800px circle at ${mouseX}px ${mouseY}px, rgba(234, 88, 12, 0.15), transparent 80%)`
                    }}
                />
                
                <div className="z-10 text-center mb-24 max-w-4xl relative">
                    <SectionLabel text="The Arsenal" />
                    <motion.h2 
                        className="text-5xl md:text-8xl font-serif font-bold text-[#e3d5c6] mb-6 tracking-tight"
                        initial={{ opacity: 0, y: 30 }} 
                        whileInView={{ opacity: 1, y: 0 }}
                    >
                        HALL OF RELICS
                    </motion.h2>
                    <p className="text-xl text-[#8c7b6c] font-serif italic max-w-2xl mx-auto">
                        "Ancient artifacts imbued with modern power. Hover to awaken the spirits within."
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 z-10 w-full max-w-7xl px-4 pb-32">
                    {artifacts.map((art, idx) => (
                        <RelicCard key={idx} index={idx} {...art} />
                    ))}
                </div>
            </div>
        </section>
    );
};
