<?php

namespace Database\Seeders;

use App\Models\Categories;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Тормозная система', ],
            ['name' => 'Фильтры',],
            ['name' => 'Зажигание', ],
            ['name' => 'ГРМ', ],
            ['name' => 'Электрика', ],
            ['name' => 'Подвеска', ],
            ['name' => 'Масла', ],
        ];

        foreach ($categories as $category) {
            Categories::create($category);
        }
    }
}