<?php

namespace App\Http\Controllers;

use App\Models\Products;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class FavoriteController extends Controller
{
    
    public function index()
    {
        $user = Auth::user();
        
        $favoriteProducts = $user->favorites()
            ->with(['category', 'brand', 'images'])
            ->paginate(12);

        return Inertia::render('Favorites/FavoriteProduct', [
            'products' => $favoriteProducts,
        ]);
    }

    
    public function toggle(Request $request, int $productId)
    {
        $user = Auth::user();
        
        if (!$user) {
            return response()->json(['message' => 'Unauthorized'], 401);
        }

        $product = Products::findOrFail($productId);

        $isFavorited = $user->favorites()
            ->where('products.id', $productId)
            ->exists();

        if ($isFavorited) {
          
            $user->favorites()->detach($productId);
            
        } else {
         
            $user->favorites()->attach($productId);
         
        }

        $count = $user->favorites()->count();


        return back()->with('favoritesCount', $count);
    }

    public function destroy(int $productId)
    {
        $user = Auth::user();
   
        $user->favorites()->detach($productId);

        return back();
    }
}