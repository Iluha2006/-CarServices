
import { Head, Link, router } from '@inertiajs/react';
import Header from '@/Layouts/Header';
                            
import ProductCard from '../../Components//ProductCard'
import { Heart, ArrowLeft, Trash2 } from 'lucide-react';

export default function FavoriteProduct({ products }) {
  
    const favoriteItems = products.data || products;

    const handleRemove = (productId, e) => {
        e.preventDefault();
        
        if (confirm('Удалить этот товар из избранного?')) {
            router.delete(`/favorites/${productId}`, {
                preserveState: true,
                preserveScroll: true,
            });
        }
    };

    return (
        <>
            <Head title="Избранное" />
            <Header />
            
            <div className="min-h-screen bg-gray-50 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                   
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-4">
                            <Link 
                                href="/products" 
                                className="p-2 hover:bg-gray-200 rounded-lg transition"
                            >
                                <ArrowLeft className="w-6 h-6 text-gray-600" />
                            </Link>
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900">Моё избранное</h1>
                                <p className="text-gray-500">
                                    {products.total || 0} товаров
                                </p>
                            </div>
                        </div>
                    </div>

                    
                    {favoriteItems?.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {favoriteItems.map((product) => (
                                <div key={product.id} className="relative group">
                                    <ProductCard product={product} />
                                    
                                   
                                    <button
                                        onClick={(e) => handleRemove(product.id, e)}
                                        className="absolute top-2 left-2 p-2 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-red-600"
                                        title="Удалить из избранного"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-white rounded-xl shadow-sm">
                            <div className="inline-flex items-center justify-center w-20 h-20 bg-red-50 rounded-full mb-6">
                                <Heart className="w-10 h-10 text-red-300" />
                            </div>
                            <h2 className="text-xl font-semibold text-gray-900 mb-2">
                                Список избранного пуст
                            </h2>
                            <p className="text-gray-500 mb-6">
                                Добавьте товары, которые вам нравятся, чтобы не потерять их
                            </p>
                            <Link
                                href="/products"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
                            >
                                Перейти в каталог
                            </Link>
                        </div>
                    )}

               
                    {products.links && (
                        <div className="mt-8 flex justify-center gap-1">
                            {products.links.map((link, i) => (
                                <Link
                                    key={i}
                                    href={link.url || '#'}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                                        link.active 
                                            ? 'bg-blue-600 text-white' 
                                            : link.url 
                                                ? 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300' 
                                                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                    }`}
                                    preserveScroll
                                >
                                    {link.label === '&laquo; Previous' ? '←' : link.label === 'Next &raquo;' ? '→' : link.label}
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}