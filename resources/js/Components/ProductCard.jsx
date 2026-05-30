import { useState } from 'react';
import { ShoppingCart, Heart } from 'lucide-react';
import { router, usePage } from '@inertiajs/react';
export default function ProductCard({ product }) {
    const [isAdding, setIsAdding] = useState(false);

    const handleAddToCart = () => {
       
        console.log("cart")
    };
  const [isFavorited, setIsFavorited] = useState(
        product.pivot?.user_id || product.is_favorite || false
    );

   
    const handleToggleFavorite = () => {
          router.post(
            `/favorites/${product.id}`,
            {},
            {
                preserveState: true,      
                preserveScroll: true,     
                onSuccess: () => {
                
                    setIsFavorited(!isFavorited);
                },
            }
        );
    };

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition">        
            <div className="aspect-square bg-gray-100 relative">
                {product.images?.[0]?.images_path ?(
                    <img
                      src={product.images[0].images_path}
                
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                    </div>
                )}
                
          
                <button
                    onClick={handleToggleFavorite}
                    className={`absolute top-2 right-2 p-2 rounded-full transition-all z-10 ${
                        isFavorited 
                            ? 'bg-red-50 text-red-500 hover:bg-red-100' 
                            : 'bg-white/80 text-gray-400 hover:text-red-500 hover:bg-white'
                    }`}
                    title={isFavorited ? 'Убрать из избранного' : 'Добавить в избранное'}
                >
                    <Heart 
                        className={`w-5 h-5 transition-all ${isFavorited ? 'fill-current' : ''}`} 
                    />
                </button>
            
            </div> 

        
            <div className="p-4">
                {product.brand?.name && (
                    <p className="text-sm text-gray-500 mb-1">{product.brand.name}</p>
                )}
                
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    {product.name}
                </h3>
                
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {product.description}
                </p>

                <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-blue-600">
                        {Number(product.price).toLocaleString('ru-RU')} ₽
                    </span>
                </div>

                <button
                    onClick={handleAddToCart}
                    disabled={isAdding}
                    className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
                >
                    <ShoppingCart className="w-4 h-4" />
                    {isAdding ? 'Добавление...' : 'В корзину'}
                </button>
            </div>
        </div>
    );
}