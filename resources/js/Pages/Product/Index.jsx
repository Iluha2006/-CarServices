
import { Head } from '@inertiajs/react';
import Header from "../../Layouts/Header";
import ProductCard from "../../Components//ProductCard";
import { useProductSearch } from '../../hooks//useProductSearch';
import { Search, Loader2 } from 'lucide-react';

export default function ProductIndex({ products, categories, filters }) {
  
    const {
        searchQuery,
        setSearchQuery,
        selectedCategory,
        handleCategoryFilter,
    } = useProductSearch({
        initialSearch: filters?.search || '',
        initialCategory: filters?.category || '',
    });

    return (
        <>
            <Head title="Автозапчасти - Каталог" />
            <Header />
            
            <div className="min-h-screen bg-gray-50">
             
                <div className="bg-blue-600 text-white py-8">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h1 className="text-3xl font-bold">Качественные автозапчасти</h1>
                        <p className="mt-2 text-blue-100">Широкий ассортимент по доступным ценам</p>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                   
                    <div className="mb-8">
                    
                        <div className="relative mb-4">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Поиск по названию или бренду..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full max-w-md pl-12 pr-10 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow"
                            />
                         
                            {searchQuery && (
                                <div className="absolute right-4 top-1/2 -translate-y-1/2">
                                    <Loader2 className={`h-5 w-5 text-gray-400 ${searchQuery ? 'animate-spin' : ''}`} />
                                </div>
                            )}
                        </div>

                    
                        <div className="flex flex-wrap gap-2">
                            <button
                                onClick={() => handleCategoryFilter('')}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                                    selectedCategory === ''
                                        ? 'bg-gray-900 text-white shadow-md'
                                        : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:border-gray-400'
                                }`}
                            >
                                Все категории
                            </button>
                            {categories?.map((category) => (
                                <button
                                    key={category.id}
                                    onClick={() => handleCategoryFilter(category.name)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                                        selectedCategory === category.name
                                            ? 'bg-gray-900 text-white shadow-md'
                                            : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:border-gray-400'
                                    }`}
                                >
                                    {category.name}
                                </button>
                            ))}
                        </div>
                    </div>

                   
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {products?.length > 0 ? (
                            products.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))
                        ) : (
                            <div className="col-span-full text-center py-16">
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
                                    <Search className="w-8 h-8 text-gray-400" />
                                </div>
                                <p className="text-gray-500 text-lg font-medium">
                                    {searchQuery || selectedCategory
                                        ? 'Товары не найдены по заданным критериям'
                                        : 'В каталоге пока нет товаров'}
                                </p>
                                {(searchQuery || selectedCategory) && (
                                    <button
                                        onClick={() => {
                                            setSearchQuery('');
                                            handleCategoryFilter('');
                                        }}
                                        className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
                                    >
                                        Сбросить фильтры
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}