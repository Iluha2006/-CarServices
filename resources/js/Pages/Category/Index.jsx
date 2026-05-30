import { Head, Link } from '@inertiajs/react';
import Header from "../../Layouts/Header"

export default function CategoryIndex({ categories}) {
    return (
        <>
            <Head title="Категории" />
            <Header />
            
            <div className="min-h-screen bg-gray-50 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-8">Все категории</h1>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {categories.map((category) => (
                            <Link
                                key={category.id}
                                href={`/categories/${category.id}`}
                     
                           
                                className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition block"
                            >
                                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                                    {category.name}
                                </h2>
                                <p className="text-gray-600">
                               {category.products_count ?? 0} товаров
                                    
                                </p>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}