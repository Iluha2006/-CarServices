
import { useState, useEffect } from 'react';
import { router } from '@inertiajs/react';
import { useDebounce } from './useDebounce';


export function useProductSearch({ initialSearch = '', initialCategory = '' } = {}) {
    const [searchQuery, setSearchQuery] = useState(initialSearch);
    const [selectedCategory, setSelectedCategory] = useState(initialCategory);
    
   
    const debouncedSearch = useDebounce(searchQuery, 300);


    useEffect(() => {
       
        if (debouncedSearch !== searchQuery) {
            return;
        }

       
        router.get('/products', {
            category: selectedCategory,
            search: debouncedSearch,
        }, {
            preserveState: true,      
            preserveScroll: true,     
            replace: true,            
        });
    }, [debouncedSearch, selectedCategory, searchQuery]);


    const handleCategoryFilter = (categoryName) => {
        const newCategory = categoryName === selectedCategory ? '' : categoryName;
        setSelectedCategory(newCategory);
       
    };

    return {
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        handleCategoryFilter,
    };
}