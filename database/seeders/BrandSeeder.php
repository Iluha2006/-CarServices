<?php

namespace Database\Seeders;

use App\Models\Brands;
use Illuminate\Database\Seeder;

class BrandSeeder extends Seeder
{
    public function run(): void
    {
        $brands = [
            ['name' => 'Brembo'],           // id: 1 - тормозные колодки
            ['name' => 'Bosch'],            // id: 2 - тормозные диски
            ['name' => 'Mann-Filter'],      // id: 3 - фильтры
            ['name' => 'NGK'],              // id: 4 - свечи зажигания
            ['name' => 'Gates'],            // id: 5 - ремень ГРМ
            ['name' => 'Varta'],            // id: 6 - аккумулятор
            ['name' => 'KYB'],              // id: 7 - амортизаторы, шаровые
            ['name' => 'Mobil 1'],          // id: 8 - моторное масло
        ];

        foreach ($brands as $brand) {
            Brands::create($brand);
        }
    }
}