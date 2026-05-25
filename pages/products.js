// js/pages/products.js
import { products } from '../data.js';
import { createProductCard } from '../components.js';

export const renderProducts = () => {
    const page = document.createElement('div');
    page.className = 'page-view container';
    page.style.padding = '2rem 1.5rem';
    
    // Parse URL params for initial filters
    const hashParams = window.location.hash.split('?')[1];
    const urlParams = new URLSearchParams(hashParams || '');
    const initialCategory = urlParams.get('category') || 'all';

    page.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 2rem; border-bottom: 1px solid var(--border-color); padding-bottom: 1rem;">
            <div>
                <h1 style="margin-bottom: 0;">Store</h1>
                <p class="text-muted text-sm">Browse our premium collection</p>
            </div>
            <div style="display: flex; gap: 1rem; align-items: center;">
                <label class="text-sm text-secondary">Sort by:</label>
                <select id="sort-select" class="form-control" style="width: auto; padding: 0.5rem;">
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                </select>
            </div>
        </div>
        
        <div style="display: grid; grid-template-columns: 250px 1fr; gap: 2rem;">
            <!-- Sidebar -->
            <aside class="filters-sidebar">
                <div class="glass-card" style="padding: 1.5rem; position: sticky; top: 100px;">
                    <h3 style="font-size: 1.1rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem; margin-bottom: 1rem;">Categories</h3>
                    <ul class="filter-list" id="category-list" style="list-style: none;">
                        <li><label><input type="radio" name="cat" value="all" ${initialCategory === 'all' ? 'checked' : ''}> All Products</label></li>
                        <li><label><input type="radio" name="cat" value="laptop" ${initialCategory === 'laptop' ? 'checked' : ''}> Laptops</label></li>
                        <li><label><input type="radio" name="cat" value="cpu" ${initialCategory === 'cpu' ? 'checked' : ''}> Processors</label></li>
                        <li><label><input type="radio" name="cat" value="gpu" ${initialCategory === 'gpu' ? 'checked' : ''}> Graphics Cards</label></li>
                        <li><label><input type="radio" name="cat" value="motherboard" ${initialCategory === 'motherboard' ? 'checked' : ''}> Motherboards</label></li>
                        <li><label><input type="radio" name="cat" value="ram" ${initialCategory === 'ram' ? 'checked' : ''}> Memory</label></li>
                        <li><label><input type="radio" name="cat" value="storage" ${initialCategory === 'storage' ? 'checked' : ''}> Storage</label></li>
                        <li><label><input type="radio" name="cat" value="psu" ${initialCategory === 'psu' ? 'checked' : ''}> Power Supplies</label></li>
                        <li><label><input type="radio" name="cat" value="case" ${initialCategory === 'case' ? 'checked' : ''}> Casings</label></li>
                    </ul>
                    
                    <h3 style="font-size: 1.1rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem; margin-bottom: 1rem; margin-top: 2rem;">Brands</h3>
                    <ul class="filter-list" id="brand-list" style="list-style: none;">
                        <!-- Generated dynamically -->
                    </ul>
                </div>
            </aside>
            
            <!-- Product Grid -->
            <div>
                <div id="products-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 1.5rem;">
                    <!-- Products injected here -->
                </div>
            </div>
        </div>
        
        <style>
            .filter-list li { margin-bottom: 0.75rem; }
            .filter-list label { display: flex; align-items: center; gap: 0.5rem; cursor: pointer; color: var(--text-secondary); transition: color var(--transition-fast); }
            .filter-list label:hover { color: var(--accent-cyan); }
            .filter-list input[type="radio"], .filter-list input[type="checkbox"] { accent-color: var(--accent-cyan); }
            @media (max-width: 768px) {
                .page-view > div:nth-child(2) { grid-template-columns: 1fr; }
                .filters-sidebar { display: none; /* Implement mobile filters button later if needed */ }
            }
        </style>
    `;

    // Extract unique brands
    const brands = [...new Set(products.map(p => p.brand))].sort();
    const brandList = page.querySelector('#brand-list');
    brands.forEach(brand => {
        brandList.innerHTML += `<li><label><input type="checkbox" name="brand" value="${brand}"> ${brand}</label></li>`;
    });

    const grid = page.querySelector('#products-grid');
    const catRadios = page.querySelectorAll('input[name="cat"]');
    const brandCheckboxes = page.querySelectorAll('input[name="brand"]');
    const sortSelect = page.querySelector('#sort-select');

    const updateGrid = () => {
        const selectedCat = document.querySelector('input[name="cat"]:checked').value;
        const selectedBrands = Array.from(document.querySelectorAll('input[name="brand"]:checked')).map(cb => cb.value);
        const sortMode = sortSelect.value;
        
        // Filter
        let filtered = products.filter(p => {
            const matchCat = selectedCat === 'all' || p.category === selectedCat;
            const matchBrand = selectedBrands.length === 0 || selectedBrands.includes(p.brand);
            return matchCat && matchBrand;
        });

        // Sort
        if (sortMode === 'price-asc') filtered.sort((a, b) => a.price - b.price);
        if (sortMode === 'price-desc') filtered.sort((a, b) => b.price - a.price);
        // 'featured' sorting keeps default array order but brings featured to top
        if (sortMode === 'featured') filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));

        grid.innerHTML = '';
        if (filtered.length === 0) {
            grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 3rem; background: var(--bg-surface); border-radius: 8px; border: 1px solid var(--border-color);">
                <i class="ph ph-magnifying-glass mb-4" style="font-size: 3rem; color: var(--text-muted);"></i>
                <h3 class="text-muted">No products found matching filters.</h3>
            </div>`;
        } else {
            filtered.forEach(p => grid.appendChild(createProductCard(p)));
        }
    };

    // Attach listeners
    catRadios.forEach(r => r.addEventListener('change', updateGrid));
    brandCheckboxes.forEach(cb => cb.addEventListener('change', updateGrid));
    sortSelect.addEventListener('change', updateGrid);

    // Initial render
    updateGrid();

    return page;
};
