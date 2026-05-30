
import { Head, Link } from '@inertiajs/react';
import Header from '@/Layouts/Header';
import ProductCard from '@/Components/ProductCard';

export default function CategoryShow({ category, products }) {
    return (
        <>
         
            <Header />
            
            <div className="min-h-screen bg-gray-50">
                
                <div className="bg-blue-600 text-white py-6">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <Link
                            href="/categories"
                            className="inline-flex items-center text-blue-100 hover:text-white mb-4 transition"
                        >
                            ← Назад к категориям
                        </Link>
                        <h1 className="text-3xl font-bold">{category.name}</h1>
                        <p className="text-blue-100 mt-1">
                            {products.length} товаров в этой категории
                        </p>
                    </div>
                </div>

                
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {products.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {products.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16">
                            <p className="text-gray-500 text-lg mb-4">
                                В этой категории пока нет товаров
                            </p>
                            <Link
                                href="/categories"
                                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                            >
                                Вернуться к категориям
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}