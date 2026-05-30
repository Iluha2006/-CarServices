<?php

namespace App\Models;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use App\Filters\ProductFilter; 
class Products extends Model
{
     protected $fillable = [
        'category_id',
        'brand_id', 
        'name',
        'description',
        'price',
       
    ];

  
     public function scopeFilter(Builder $query, ProductFilter $filter): Builder
    {
        return $filter->apply($query);
    }
    public function category()
    {
        return $this->belongsTo(Categories::class);
    }

 
    public function brand()
    {
        return $this->belongsTo(Brands::class, 'brands_id');
    }

    
    public function images()
    {
        return $this->hasMany(ProductsImages::class, 'product_id');
    }

    
    
    public function carts()
    {
        return $this->belongsToMany(Carts::class, 'cart_items')
                    ->withPivot('quantity', 'price')
                    ->withTimestamps();
    }

    public function favoritedBy()
    {
        return $this->belongsToMany(User::class, 'favorites', 'product_id', 'user_id')
                    ->withTimestamps();
    }
}
