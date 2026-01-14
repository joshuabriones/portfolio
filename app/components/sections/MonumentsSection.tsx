import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Feather, ArrowRight } from 'lucide-react';
import { SectionLabel } from '../shared/SectionLabel';
import { ProjectModal } from '../modals/ProjectModal';

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  desc: string;
  tech: string[];
  details: string;
}

export const MonumentsSection = () => {
    const [activeTab, setActiveTab] = useState("All");
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    const categories = ["All", "Web", "Mobile", "Design"];

    const projects: Project[] = [
        {
            id: 1,
            title: "Lumina",
            category: "Web",
            image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1740&auto=format&fit=crop",
            desc: "An interactive light simulation built for a digital art gallery.",
            tech: ["Three.js", "React", "WebGL"],
            details: "Lumina is a web-based immersive experience that allows users to manipulate light sources in real-time. Built using custom shaders and React Three Fiber, it serves as a digital installation for modern art galleries."
        },
        {
            id: 2,
            title: "Nexus",
            category: "Mobile",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1740&auto=format&fit=crop",
            desc: "A high-performance crypto analytics platform.",
            tech: ["React Native", "D3.js", "Firebase"],
            details: "Nexus brings institutional-grade crypto analytics to mobile devices. Featuring real-time websocket connections, interactive charts, and push notifications for market movements."
        },
        {
            id: 3,
            title: "Aether",
            category: "Design",
            image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1664&auto=format&fit=crop",
            desc: "Voice-controlled productivity AI interface design.",
            tech: ["Figma", "Protopie", "Spline"],
            details: "A conceptual design for a next-generation AI assistant. The interface focuses on voice-first interactions with fluid, organic visual feedback loops."
        },
        {
            id: 4,
            title: "Obsidian",
            category: "Web",
            image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1738&auto=format&fit=crop",
            desc: "Secure markdown knowledge base.",
            tech: ["Electron", "React", "GraphDB"],
            details: "A local-first knowledge graph application. Obsidian allows users to link notes bi-directionally, visualizing their second brain in a 3D constellation."
        },
         {
            id: 5,
            title: "Vanguard",
            category: "Mobile",
            image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1740&auto=format&fit=crop",
            desc: "Fitness tracking with AR capabilities.",
            tech: ["Swift", "ARKit", "HealthKit"],
            details: "Vanguard gamifies fitness by overlaying digital obstacles in the real world using AR. It tracks heart rate and pace to adjust difficulty dynamically."
        }
    ];

    const filteredProjects = activeTab === "All" 
        ? projects 
        : projects.filter(p => p.category === activeTab);

    return (
        <section className="relative w-screen h-screen overflow-y-auto overflow-x-hidden bg-[#1c1917] text-[#e3d5c6] flex-shrink-0 no-scrollbar">
            <div className="min-h-screen flex flex-col items-center justify-center relative py-20 px-6">
                <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] mix-blend-multiply"></div>
                
                <div className="z-10 w-full max-w-7xl">
                    <div className="mb-12 md:flex md:items-end md:justify-between border-b border-[#3d3228] pb-10">
                        <div>
                             <SectionLabel text="The Creations" />
                             <motion.h2 
                                className="text-5xl md:text-8xl font-serif font-black text-[#d4b483]" 
                                initial={{ opacity: 0, x: -50 }} 
                                whileInView={{ opacity: 1, x: 0 }}
                             >
                                MONUMENTS
                             </motion.h2>
                             
                             {/* TABS */}
                             <div className="flex flex-wrap gap-4 mt-8">
                                {categories.map(cat => (
                                    <button 
                                        key={cat}
                                        onClick={() => setActiveTab(cat)}
                                        className={`px-6 py-2 border rounded-sm font-serif tracking-widest text-sm uppercase transition-all duration-300 ${activeTab === cat ? 'bg-[#a67c52] border-[#a67c52] text-[#1c1917] font-bold' : 'border-[#3d3228] text-[#8c7b6c] hover:border-[#a67c52]/50 hover:text-[#a67c52]'}`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <p className="text-[#8c7b6c] font-serif italic text-right hidden md:block max-w-xs">
                            Standing stones of code and logic, built to last.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-32">
                        {filteredProjects.map((p) => (
                            <motion.div 
                                key={p.id} 
                                onClick={() => setSelectedProject(p)}
                                className="h-[400px] bg-[#292524] border border-[#44403c] p-8 flex flex-col justify-end group hover:border-orange-500/30 hover:bg-[#302c2a] transition-all relative overflow-hidden cursor-pointer"
                            >
                                <div className="absolute top-0 right-0 p-4 opacity-10">
                                    <Feather size={100} />
                                </div>
                                
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500">
                                    <img src={p.image} alt="" className="w-full h-full object-cover grayscale" />
                                </div>
                                
                                <div className="relative z-10 pointer-events-none">
                                    <div className="h-[1px] w-12 bg-orange-500/50 mb-4" />
                                    <span className="text-orange-500/50 text-xs font-serif tracking-widest uppercase mb-1 block">{p.category}</span>
                                    <h3 className="text-4xl font-serif font-bold mb-2 text-[#e3d5c6] group-hover:text-orange-200 transition-colors">{p.title}</h3>
                                    <p className="text-[#8c7b6c] font-serif italic line-clamp-2">{p.desc}</p>
                                    <div className="mt-6 text-xs uppercase tracking-[0.2em] text-orange-400 hover:text-orange-300 flex items-center gap-2">
                                        Inspect Glyphs <ArrowRight size={14} />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {selectedProject && (
                    <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
                )}
            </AnimatePresence>
        </section>
    );
};
