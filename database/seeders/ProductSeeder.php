<?php

namespace Database\Seeders;

use App\Models\Products;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $products = [
            [
                'category_id' => 1,
                'brand_id' => 1,
                'name' => 'Тормозные колодки передние',
                'description' => 'Керамические тормозные колодки высокого качества',
                'price' => 3500.00,
             
            ],
            [
                'category_id' => 1,
                'brand_id' => 2,
                'name' => 'Тормозные диски вентилируемые',
                'description' => 'Передние тормозные диски, комплект 2 шт',
                'price' => 8900.00,
               
            ],
            [
                'category_id' => 2,
                'brand_id' => 3,
                'name' => 'Масляный фильтр',
                'description' => 'Оригинальный масляный фильтр премиум класса',
                'price' => 850.00,
              
            ],
            [
                'category_id' => 2,
                'brand_id' => 3,
                'name' => 'Воздушный фильтр',
                'description' => 'Фильтр воздушный двигателя',
                'price' => 1200.00,
                
            ],
            [
                'category_id' => 3,
                'brand_id' => 4,
                'name' => 'Свечи зажигания комплект',
                'description' => 'Комплект свечей зажигания (4 шт)',
                'price' => 2400.00,
               
            ],
            [
                'category_id' => 4,
                'brand_id' => 5,
                'name' => 'Ремень ГРМ',
                'description' => 'Ремень газораспределительного механизма',
                'price' => 3200.00,
               
            ],
            [
                'category_id' => 5,
                'brand_id' => 6,
                'name' => 'Аккумулятор 60Ah',
                'description' => 'Автомобильный аккумулятор 60 Ампер',
                'price' => 7500.00,
               
            ],
            [
                'category_id' => 6,
                'brand_id' => 7,
                'name' => 'Амортизатор передний',
                'description' => 'Газомасляный амортизатор, левый/правый',
                'price' => 4500.00,
            
            ],
            [
                'category_id' => 7,
                'brand_id' => 8,
                'name' => 'Моторное масло 5W-30',
                'description' => 'Синтетическое моторное масло, 4 литра',
                'price' => 3800.00,
            
            ],
            [
                'category_id' => 6,
                'brand_id' => 7,
                'name' => 'Шаровая опора',
                'description' => 'Шаровая опора передней подвески',
                'price' => 1800.00,
                
            ],
        ];

        foreach ($products as $product) {
            Products::create($product);
        }
    }
}