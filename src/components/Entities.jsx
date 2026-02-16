import { motion } from 'framer-motion';
import { FaUserShield, FaBuilding, FaMapPin, FaRoute, FaClock, FaCalendar, FaClipboardList, FaQrcode, FaExclamationTriangle, FaTools } from 'react-icons/fa';

const Entities = () => {
    const entities = [
        {
            icon: <FaUserShield />,
            name: 'Usuario',
            description: 'Guardias, supervisores y coordinadores del sistema',
        },
        {
            icon: <FaBuilding />,
            name: 'Sitio',
            description: 'Instalaciones y edificios bajo vigilancia',
        },
        {
            icon: <FaMapPin />,
            name: 'Checkpoint',
            description: 'Puntos de control con códigos QR únicos',
        },
        {
            icon: <FaRoute />,
            name: 'Ruta',
            description: 'Secuencia de checkpoints a verificar',
        },
        {
            icon: <FaClock />,
            name: 'Turno',
            description: 'Horarios de patrullaje asignados',
        },
        {
            icon: <FaCalendar />,
            name: 'Planificación',
            description: 'Programación de rondas y recursos',
        },
        {
            icon: <FaClipboardList />,
            name: 'Ronda',
            description: 'Rondas de patrullaje en ejecución',
        },
        {
            icon: <FaQrcode />,
            name: 'Escaneo',
            description: 'Registro de checkpoint verificado',
        },
        {
            icon: <FaExclamationTriangle />,
            name: 'Incidencia',
            description: 'Eventos y situaciones reportadas',
        },
        {
            icon: <FaTools />,
            name: 'Falla Técnica',
            description: 'Problemas técnicos documentados',
        }
    ];

    return (
        <section className="py-20 px-6 relative">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
                        Entidades del <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">Sistema</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Componentes técnicos que conforman el MIS de patrullaje
                    </p>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                    {entities.map((entity, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                            whileHover={{ y: -5 }}
                            className="glass-dark rounded-xl p-4 border border-white/10 hover:border-secondary/50 hover:shadow-lg hover:shadow-secondary/20 transition-all duration-300"
                        >
                            <div className="flex flex-col items-center text-center">
                                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-secondary to-primary flex items-center justify-center text-white text-xl mb-3 shadow-lg">
                                    {entity.icon}
                                </div>
                                <h3 className="text-white font-bold text-sm mb-2">{entity.name}</h3>
                                <p className="text-gray-400 text-xs leading-relaxed">{entity.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Entities;
