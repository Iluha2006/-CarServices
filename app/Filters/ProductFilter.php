<?php

namespace App\Filters;

use Illuminate\Database\Eloquent\Builder;

class ProductFilter extends Filter
{
   
 protected array $filters = [
        'category',   
        'brand',      
        'price_min',  
        'price_max',      
        'search'  
    ];
   
    protected function category(string $value): Builder
    {
        return $this->builder->whereHas('category', function ($query) use ($value) {
            $query->where('name', $value)->orWhere('name', 'like', "%{$value}%");
        });
    }
    
  
    protected function brand(string $value): Builder
    {
        return $this->builder->where('brand_id', $value);
    }
    
  
    protected function price_min(string $value): Builder
    {
        return $this->builder->where('price', '>=', $value);
    }
    
  
    protected function price_max(string $value): Builder
    {
        return $this->builder->where('price', '<=', $value);
    }
    
  
    protected function search(string $value): Builder
    {
        return $this->builder->where(function ($query) use ($value) {
            $query->where('name', 'like', "%{$value}%")
                  ->orWhere('description', 'like', "%{$value}%");
        });
    }
    
    
   
}