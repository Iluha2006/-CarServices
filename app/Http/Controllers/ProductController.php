<?php

namespace App\Http\Controllers;

use App\Filters\ProductFilter;
use App\Http\Requests\ProductFilterRequest;
use App\Models\Categories;
use App\Models\Products;
use Illuminate\Http\Request;
use Inertia\Inertia;
class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
   

    
    public function index(ProductFilterRequest $request, ProductFilter $filter)
{
    $products = Products::with(['category', 'brand', 'images'])
        ->filter($filter)->get();

 
    $categories = Categories::get();

    return Inertia::render("Product/Index", [ 
        'products' => $products, 
        'categories' => $categories,
        'filters' => [
            'category' => $request->input('category'),
            'search' => $request->input('search'),
            'price_min' => $request->input('price_min'),
            'price_max' => $request->input('price_max'),
        ]
    ]);
}

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
