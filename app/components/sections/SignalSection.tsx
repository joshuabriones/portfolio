import { motion } from 'framer-motion';
import { ArrowRight, Github, Twitter, Linkedin, Mail } from 'lucide-react';
import { SectionLabel } from '../shared/SectionLabel';

export const SignalSection = () => {
    return (
        <section className="relative w-screen h-screen overflow-y-auto overflow-x-hidden bg-[#050403] text-[#e3d5c6] flex-shrink-0 no-scrollbar">
            {/* Abstract Background - The Void Field */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Moving Gradients */}
                <motion.div 
                    animate={{ 
                        scale: [1, 1.2, 1],
                        rotate: [0, 10, -10, 0],
                        opacity: [0.1, 0.2, 0.1]
                    }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-900/20 via-[#0f0c08] to-transparent blur-3xl"
                />
                
                {/* Geometric Shards */}
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute border border-orange-500/10 backdrop-blur-[1px]"
                        initial={{ 
                            width: Math.random() * 300 + 100,
                            height: Math.random() * 300 + 100,
                            x: Math.random() * 100 + "vw",
                            y: Math.random() * 100 + "vh",
                            rotate: Math.random() * 360
                        }}
                        animate={{
                            y: [null, Math.random() * 100 - 50 + "vh"],
                            rotate: [null, Math.random() * 360],
                            opacity: [0.05, 0.15, 0.05]
                        }}
                        transition={{ duration: 20 + Math.random() * 10, repeat: Infinity, ease: "linear" }}
                    />
                ))}
            </div>

            <div className="min-h-screen flex flex-col items-center justify-center relative z-10 px-6 py-20">
                
                <div className="w-full max-w-2xl relative">
                    {/* Central Energy Line */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-orange-500/50 to-transparent -translate-x-1/2 pointer-events-none" />

                    <div className="text-center mb-16 relative bg-[#050403] py-4 z-10">
                        <SectionLabel text="Transmission" />
                        <h2 className="text-6xl md:text-9xl font-serif font-black text-transparent bg-clip-text bg-gradient-to-b from-[#e3d5c6] to-[#8c7b6c] tracking-tighter opacity-90">
                            CONNECT
                        </h2>
                    </div>

                    <motion.form 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="space-y-12 relative z-20 bg-[#050403]/80 backdrop-blur-sm p-8 md:p-12 border-y border-orange-900/30"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            <div className="group relative">
                                <label className="block text-[10px] font-serif uppercase tracking-[0.3em] text-orange-500/50 mb-4 group-focus-within:text-orange-400 transition-colors">
                                    Entity ID
                                </label>
                                <input 
                                    type="text" 
                                    className="w-full bg-transparent text-2xl font-serif text-[#e3d5c6] focus:outline-none placeholder-[#3d3228] transition-all"
                                    placeholder="Name"
                                />
                                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-[#3d3228] group-focus-within:bg-orange-500 transition-colors" />
                            </div>
                            
                            <div className="group relative">
                                <label className="block text-[10px] font-serif uppercase tracking-[0.3em] text-orange-500/50 mb-4 group-focus-within:text-orange-400 transition-colors">
                                    Coordinates
                                </label>
                                <input 
                                    type="email" 
                                    className="w-full bg-transparent text-2xl font-serif text-[#e3d5c6] focus:outline-none placeholder-[#3d3228] transition-all"
                                    placeholder="Email"
                                />
                                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-[#3d3228] group-focus-within:bg-orange-500 transition-colors" />
                            </div>
                        </div>

                        <div className="group relative">
                            <label className="block text-[10px] font-serif uppercase tracking-[0.3em] text-orange-500/50 mb-4 group-focus-within:text-orange-400 transition-colors">
                                Message Data
                            </label>
                            <textarea 
                                rows={3}
                                className="w-full bg-transparent text-3xl md:text-4xl font-serif text-[#e3d5c6] focus:outline-none placeholder-[#3d3228] transition-all resize-none leading-tight"
                                placeholder="What seeks you?"
                            />
                            {/* Animated Underline */}
                            <motion.div 
                                className="absolute bottom-0 left-0 w-full h-[1px] bg-[#3d3228]" 
                            />
                            <motion.div 
                                className="absolute bottom-0 left-0 h-[1px] bg-orange-500 w-0 group-focus-within:w-full transition-all duration-700 ease-out" 
                            />
                        </div>

                        <div className="flex justify-between items-end pt-8">
                            <div className="hidden md:flex gap-6">
                                {[Github, Twitter, Linkedin, Mail].map((Icon, i) => (
                                    <a key={i} href="#" className="text-[#3d3228] hover:text-orange-400 transition-colors">
                                        <Icon size={20} />
                                    </a>
                                ))}
                            </div>

                            <button className="group flex items-center gap-4 text-orange-500 font-serif text-sm tracking-widest uppercase hover:text-[#e3d5c6] transition-colors">
                                <span>Initiate</span>
                                <div className="w-12 h-12 border border-orange-500/30 rounded-full flex items-center justify-center group-hover:bg-orange-500 group-hover:border-transparent transition-all">
                                    <ArrowRight size={20} className="group-hover:text-black transition-colors" />
                                </div>
                            </button>
                        </div>
                    </motion.form>
                </div>
            </div>
        </section>
    )
}
