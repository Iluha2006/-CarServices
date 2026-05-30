
import { motion } from 'motion/react';
import { Link } from '@inertiajs/react';
import { Wrench, ArrowRight, Sparkles } from 'lucide-react';

export default function Main() {
    return (
        <main className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100">
    
            <section className="relative overflow-hidden py-20 md:py-32">
          
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            rotate: [0, 180, 360],
                        }}
                        transition={{
                            duration: 20,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                        className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200/30 rounded-full blur-3xl"
                    />
                    <motion.div
                        animate={{
                            scale: [1.2, 1, 1.2],
                            x: [-20, 20, -20],
                        }}
                        transition={{
                            duration: 15,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl"
                    />
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
       
                    <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        className="inline-flex items-center justify-center w-20 h-20 bg-blue-600 rounded-2xl shadow-xl mb-8"
                    >
                        <Wrench className="w-10 h-10 text-white" />
                        <motion.div
                            animate={{ scale: [1, 1.3, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="absolute inset-0 bg-blue-400/30 rounded-2xl"
                        />
                    </motion.div>

             
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6"
                    >
                        АвтоЗапчасти
                        <motion.span
                            initial={{ width: 0 }}
                            animate={{ width: "100%" }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                            className="block h-1 bg-gradient-to-r from-blue-500 to-blue-700 rounded-full mt-2 mx-auto max-w-xs"
                        />
                    </motion.h1>

                 
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                        className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed"
                    >
                        Качественные детали для вашего автомобиля{' '}
                        <span className="text-blue-600 font-semibold">по доступным ценам</span>
                    </motion.p>

                
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.6 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                    >
                        <Link
                            href="/products"
                            className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all overflow-hidden"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                Перейти в каталог
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </span>
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-blue-700 to-blue-800"
                                initial={{ x: "-100%" }}
                                whileHover={{ x: 0 }}
                                transition={{ duration: 0.3 }}
                            />
                        </Link>

                        <Link
                            href="/categories"
                            className="group px-8 py-4 bg-white text-gray-700 border-2 border-gray-200 rounded-xl font-semibold text-lg hover:border-blue-400 hover:text-blue-600 transition-all shadow-sm hover:shadow-md"
                        >
                            <span className="flex items-center gap-2">
                                <Sparkles className="w-5 h-5" />
                                Категории
                            </span>
                        </Link>
                    </motion.div>

                
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8, duration: 0.6 }}
                        className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
                    >
                        {[
                            { label: 'Товаров', value: '1000+' },
                            { label: 'Брендов', value: '50+' },
                            { label: 'Доставка', value: '24/7' },
                            { label: 'Гарантия', value: '100%' },
                        ].map((item, index) => (
                            <motion.div
                                key={item.label}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.9 + index * 0.1 }}
                                className="bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-sm"
                            >
                                <div className="text-2xl md:text-3xl font-bold text-blue-600">
                                    {item.value}
                                </div>
                                <div className="text-sm text-gray-500">{item.label}</div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

     
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gray-50 to-transparent" />
        </main>
    );
}