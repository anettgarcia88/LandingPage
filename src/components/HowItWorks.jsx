import { motion } from 'framer-motion';
import { FaRoute, FaClock, FaUserShield, FaQrcode, FaExclamationTriangle, FaDatabase, FaShieldAlt, FaVideo, FaMapMarkedAlt } from 'react-icons/fa';

const HowItWorks = () => {
    const steps = [
        { icon: <FaRoute />, title: 'Define rutas', description: 'Establece rutas de patrullaje', number: 1 },
        { icon: <FaClock />, title: 'Asigna turnos', description: 'Sistema de turnos automático', number: 2 },
        { icon: <FaUserShield />, title: 'Inicia rondas', description: 'Patrullaje programado', number: 3 },
        { icon: <FaQrcode />, title: 'Escanea QR', description: 'Verificación en tiempo real', number: 4 },
        { icon: <FaExclamationTriangle />, title: 'Registra incidencias', description: 'Reporte inmediato', number: 5 },
        { icon: <FaDatabase />, title: 'Almacena datos', description: 'Sistema central MIS', number: 6 }
    ];

    return (
        <section className="min-h-screen py-20 px-6 relative flex items-center">
            <div className="max-w-7xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
                        Sistema Inteligente de <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">Patrullaje con Control QR</span>
                    </h2>
                    <p className="text-gray-300 text-lg max-w-3xl mx-auto">
                        Optimiza la seguridad, controla rondas en tiempo real y gestiona incidencias desde un solo sistema.
                    </p>

                    {/* Call to action buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="group relative px-8 py-4 bg-gradient-to-r from-secondary to-primary text-white font-semibold rounded-2xl overflow-hidden shadow-lg shadow-secondary/50 hover:shadow-secondary/70 transition-all duration-300"
                        >
                            <span className="relative z-10">Solicitar Demo</span>
                            <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 glass text-white font-semibold rounded-2xl hover:bg-white/10 transition-all duration-300"
                        >
                            Ver cómo funciona
                        </motion.button>
                    </div>

                    {/* Features Pills */}
                    <div className="flex flex-wrap gap-3 justify-center pt-6">
                        <span className="px-4 py-2 glass rounded-full text-sm text-white flex items-center gap-2 hover:bg-white/10 transition-all">
                            <FaVideo className="text-secondary" />
                            Control en Tiempo Real
                        </span>
                        <span className="px-4 py-2 glass rounded-full text-sm text-white flex items-center gap-2 hover:bg-white/10 transition-all">
                            <FaQrcode className="text-secondary" />
                            Escaneo QR
                        </span>
                        <span className="px-4 py-2 glass rounded-full text-sm text-white flex items-center gap-2 hover:bg-white/10 transition-all">
                            <FaMapMarkedAlt className="text-secondary" />
                            GPS en Vivo
                        </span>
                    </div>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 items-center mt-16">
                    {/* Steps List - LEFT SIDE */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="space-y-4 order-1"
                    >
                        <h3 className="text-3xl font-bold text-white mb-8">
                            ¿Cómo <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">Funciona?</span>
                        </h3>
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ x: 10 }}
                                className="glass-dark rounded-2xl p-6 border border-secondary/20 hover:border-secondary/50 hover:shadow-lg hover:shadow-secondary/20 transition-all duration-300"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-secondary to-primary flex items-center justify-center text-white text-2xl shadow-lg flex-shrink-0">
                                        {step.icon}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="text-secondary font-bold text-xl">{step.number}</span>
                                            <div className="h-px flex-1 bg-gradient-to-r from-secondary/50 to-transparent"></div>
                                        </div>
                                        <h3 className="text-white font-bold text-lg mb-1">{step.title}</h3>
                                        <p className="text-gray-400 text-sm">{step.description}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Phone Mockup - RIGHT SIDE */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative order-2"
                    >
                        <div className="relative max-w-sm mx-auto">
                            {/* Phone Frame */}
                            <div className="glass-dark rounded-[3rem] p-3 shadow-2xl shadow-secondary/30">
                                <div className="bg-gradient-to-b from-gray-900 to-black rounded-[2.5rem] overflow-hidden">
                                    {/* Notch */}
                                    <div className="h-8 bg-black flex items-center justify-center">
                                        <div className="w-32 h-6 bg-gray-900 rounded-b-2xl"></div>
                                    </div>

                                    {/* Phone Screen Content */}
                                    <div className="p-6 space-y-4 h-[600px] overflow-hidden">
                                        {/* Header */}
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-secondary to-primary flex items-center justify-center">
                                                    <FaShieldAlt className="text-white" />
                                                </div>
                                                <div>
                                                    <p className="text-xs text-gray-400">Sistema</p>
                                                    <p className="text-sm font-semibold text-white">Patrullaje QR</p>
                                                </div>
                                            </div>
                                            <div className="w-8 h-8 glass rounded-full flex items-center justify-center">
                                                <div className="w-2 h-2 bg-secondary rounded-full animate-pulse"></div>
                                            </div>
                                        </div>

                                        {/* Large Circle Display */}
                                        <div className="relative h-64 flex items-center justify-center">
                                            <div className="absolute inset-0 bg-gradient-to-r from-secondary/20 to-primary/20 rounded-full blur-2xl"></div>
                                            <div className="relative w-56 h-56 rounded-full border-4 border-secondary/30 flex items-center justify-center">
                                                <div className="w-48 h-48 rounded-full glass-dark flex flex-col items-center justify-center">
                                                    <FaUserShield className="text-6xl text-secondary mb-2" />
                                                    <p className="text-2xl font-bold text-white">24</p>
                                                    <p className="text-xs text-gray-400">Guardias Activos</p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Stats Grid */}
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="glass-dark rounded-2xl p-4">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <FaQrcode className="text-secondary text-xl" />
                                                    <p className="text-xs text-gray-400">Checkpoints</p>
                                                </div>
                                                <p className="text-2xl font-bold text-white">89</p>
                                            </div>
                                            <div className="glass-dark rounded-2xl p-4">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <FaMapMarkedAlt className="text-primary text-xl" />
                                                    <p className="text-xs text-gray-400">Rondas Hoy</p>
                                                </div>
                                                <p className="text-2xl font-bold text-white">156</p>
                                            </div>
                                        </div>

                                        {/* Action Button */}
                                        <button className="w-full py-4 bg-gradient-to-r from-secondary to-primary rounded-2xl text-white font-semibold shadow-lg shadow-secondary/50">
                                            Iniciar Ronda
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Cards */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 3, repeat: Infinity }}
                                className="absolute -top-6 -left-6 w-32 h-20 glass-dark rounded-xl p-3 shadow-xl"
                            >
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-secondary to-primary flex items-center justify-center">
                                        <FaVideo className="text-white text-xs" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-secondary font-semibold">En vivo</p>
                                        <p className="text-[10px] text-gray-400">3 cámaras</p>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 4, repeat: Infinity }}
                                className="absolute -bottom-6 -right-6 w-32 h-20 glass-dark rounded-xl p-3 shadow-xl"
                            >
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                                        <FaShieldAlt className="text-white text-xs" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-primary font-semibold">Protegido</p>
                                        <p className="text-[10px] text-gray-400">100%</p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 }}
                    className="mt-12 text-center"
                >
                    <div className="inline-flex items-center gap-2 glass rounded-full px-6 py-3">
                        <div className="w-2 h-2 bg-secondary rounded-full animate-pulse"></div>
                        <p className="text-gray-300 text-sm">Flujo continuo de datos hacia el sistema central MIS</p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default HowItWorks;
