<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ProductFilterRequest extends FormRequest
{
   
    public function authorize(): bool
    {
        return true; 
    }

    
    public function rules(): array
    {
        return [
             'category' => 'nullable|string|max:255',
    
            'category_id' => 'nullable|integer|exists:categories,id',
            'brand' => 'nullable|integer|exists:brands,id',
            'sort' => 'nullable|in:newest,price_asc,price_desc,name_asc',
            'search' => 'nullable|string|max:100',
            'per_page' => 'nullable|integer|min:1|max:100',
        ];
    }
    
   
    
}