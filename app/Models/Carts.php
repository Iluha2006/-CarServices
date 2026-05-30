<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Carts extends Model
{

protected $fillable = [
        'user_id',
        'quantity'
    ];
     public function user()
    {
        return $this->belongsTo(User::class);
    }

   
    public function products()
    {
        return $this->belongsToMany(Products::class);
            
    }

    public function getTotalAttribute()
    {
        return $this->products->sum(function ($product) {
            return $product->price * $this->attributes("quantity");
        });
    }
}
