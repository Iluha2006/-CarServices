<?php

namespace Database\Seeders;

use App\Models\Products;
use App\Models\ProductsImages;
use Illuminate\Database\Seeder;

class ProductImageSeeder extends Seeder
{
    public function run(): void
    {
   
        $images = [
            'https://avatars.mds.yandex.net/i?id=668d087892df98bd92db0c235f60fd3c22431a8e-5238486-images-thumbs&n=13', // тормоза
            'https://avatars.mds.yandex.net/i?id=c2b2b0788f4c2f8f0edaa85001090dd8_l-4985796-images-thumbs&n=13', // фильтр
            'https://kitzap.ru/upload/iblock/87a/kk2tatoji5wauefyhrk6nqf5uc1s0ppy.JPG', // двигатель
            'https://avatars.mds.yandex.net/i?id=7571bc6d9f90a88911630fdc0387c6f1_l-5878042-images-thumbs&n=13', // подвеска
            'https://basket-20.wbbasket.ru/vol3282/part328217/328217987/images/big/1.webp', // масло
            'https://avatars.mds.yandex.net/get-mpic/13581167/2a0000019ad527af6f4945417ebb61db5f69/9hq', // аккумулятор
            'https://images.unsplash.com/photo-1619642751034-765df12412b6?w=400&h=400&fit=crop', // свечи
            'https://images.unsplash.com/photo-1507136566006-cfc505b114fc?w=400&h=400&fit=crop', // ремень
            'https://images.unsplash.com/photo-1562408598-11011356490d?w=400&h=400&fit=crop', // диски
            'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=400&h=400&fit=crop', // амортизаторы
        ];

        $products = Products::all();

        foreach ($products as $index => $product) {
    
            $imageCount = rand(1, 3);
            
            for ($i = 0; $i < $imageCount; $i++) {
                $imageIndex = ($index + $i) % count($images);
                
                ProductsImages::create([
                    'product_id' => $product->id,
                    'images_path' => $images[$imageIndex],
                ]);
            }
        }
    }
}