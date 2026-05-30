import { Search, ShoppingCart, Heart, Wrench } from "lucide-react";
import { useState } from "react";
import { Link, usePage, router } from "@inertiajs/react";

export default function Header() {
    
   
      const { props, url } = usePage();
    const favoritesCount = props.favoritesCount || 0;

    const isActive = (path) => {
        if (path === "/") return url === "/" || url === "";
        return url.startsWith(path);
    };

   

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 py-4">
           
                <div className="flex items-center justify-between mb-4">
                    <Link href="/" className="flex items-center gap-2 group">
                        <Wrench className="h-8 w-8 text-blue-600 group-hover:rotate-12 transition-transform" />
                        <span className="text-2xl font-bold text-gray-900">АвтоЗапчасти</span>
                    </Link>

                    <div className="flex gap-3">
                        <Link href="/favorites" className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
                            {favoritesCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                                    {favoritesCount}
                                </span>
                            )}
                            <Heart className={`h-6 w-6 ${favoritesCount > 0 ? "text-red-500" : "text-gray-600"}`} />
                        </Link>

                        <Link href="/cart" className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
                            
                            <ShoppingCart className="h-6 w-6 text-gray-600" />
                        </Link>
                    </div>
                </div>

          

            
                <nav className="flex gap-2 overflow-x-auto pb-1">
                    <Link
                        href="/"
                        className={`px-4 py-2 rounded-lg transition-colors whitespace-nowrap font-medium ${
                            isActive("/")
                                ? "bg-blue-600 text-white shadow-md"
                                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                    >
                        Главная
                    </Link>
                    <Link
                        href="/products"
                        className={`px-4 py-2 rounded-lg transition-colors whitespace-nowrap font-medium ${
                            isActive("/products")
                                ? "bg-blue-600 text-white shadow-md"
                                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                    >
                        Товары
                    </Link>
                    <Link
                        href="/cart"
                        className={`px-4 py-2 rounded-lg transition-colors whitespace-nowrap font-medium ${
                            isActive("/cart")
                                ? "bg-blue-600 text-white shadow-md"
                                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                    >
                        Корзина 
                    </Link>
                    <Link
                        href="/favorites"
                        className={`px-4 py-2 rounded-lg transition-colors whitespace-nowrap font-medium ${
                            isActive("/favorites")
                                ? "bg-blue-600 text-white shadow-md"
                                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                    >
                        Избранное {favoritesCount > 0 && `(${favoritesCount})`}
                    </Link>

                    <Link href="/registerForm"> 
                    
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" class="bi bi-person" viewBox="0 0 16 16">
  <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z"/>
</svg>
                    </Link>
                </nav>
            </div>
        </header>
    );
}