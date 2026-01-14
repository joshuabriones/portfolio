import { motion } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';

interface ProjectData {
  id: number;
  title: string;
  category: string;
  image: string;
  desc: string;
  tech: string[];
  details: string;
}

interface ProjectModalProps {
  project: ProjectData;
  onClose: () => void;
}

export const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
    return (
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
            onClick={onClose}
        >
            <motion.div 
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-[#1c1917] border border-[#3d3228] w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl relative shadow-2xl"
                onClick={e => e.stopPropagation()} 
            >
                <button 
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 bg-black/50 rounded-full hover:bg-orange-500/20 text-white z-10 transition-colors"
                >
                    <X size={24} />
                </button>

                <div className="h-64 md:h-80 w-full relative">
                    <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1c1917] to-transparent"></div>
                    
                    <div className="absolute bottom-6 left-6 md:left-10">
                        <span className="px-3 py-1 bg-orange-500/20 border border-orange-500/40 text-orange-200 text-xs font-serif tracking-widest uppercase rounded mb-3 inline-block">
                            {project.category}
                        </span>
                        <h2 className="text-4xl md:text-6xl font-serif font-black text-[#e3d5c6]">{project.title}</h2>
                    </div>
                </div>

                <div className="p-6 md:p-10">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        <div className="md:col-span-2 space-y-6">
                            <h3 className="text-xl font-serif font-bold text-orange-200/80 uppercase tracking-widest">Description</h3>
                            <p className="text-[#8c7b6c] text-lg leading-relaxed font-serif">
                                {project.details}
                            </p>
                            
                            <div className="pt-6">
                                <button className="px-8 py-3 bg-[#a67c52] hover:bg-[#8c6b4a] text-[#1c1917] font-bold font-serif uppercase tracking-widest transition-colors flex items-center gap-2 rounded">
                                    Launch Artifact <ArrowRight size={16} />
                                </button>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="bg-[#292524] p-6 rounded-lg border border-[#3d3228]">
                                <h3 className="text-sm font-serif font-bold text-orange-200/60 uppercase tracking-widest mb-4">Forged With</h3>
                                <div className="flex flex-wrap gap-2">
                                    {project.tech.map((t, i) => (
                                        <span key={i} className="px-2 py-1 bg-black/40 text-[#a69580] text-xs font-mono border border-[#3d3228] rounded">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    )
}
