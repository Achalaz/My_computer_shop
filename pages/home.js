// js/pages/home.js
import { getFeaturedProducts, getHotDeals } from '../data.js';
import { createProductCard } from '../components.js';

export const renderHome = () => {
    const page = document.createElement('div');
    page.className = 'page-view';

    // Hero Section
    const heroSection = document.createElement('section');
    heroSection.style.padding = '4rem 0';
    heroSection.style.position = 'relative';
    heroSection.style.overflow = 'hidden';
    heroSection.innerHTML = `
        <div class="container" style="display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; min-height: 60vh;">
            <div>
                <div class="badge badge-cyan mb-4">Latest Arrival</div>
                <h1 style="font-size: 3.5rem; margin-bottom: 1.5rem;">
                    DOMINATE THE <br>
                    <span class="text-neon-cyan">METAVERSE</span>
                </h1>
                <p class="text-secondary mb-8" style="font-size: 1.1rem; max-width: 500px;">
                    Experience unparalleled performance with our custom-built gaming rigs and premium tech hardware. Designed for enthusiasts, by enthusiasts.
                </p>
                <div style="display: flex; gap: 1rem;">
                    <a href="#/builder" class="btn btn-primary"><i class="ph-fill ph-cpu"></i> Build Your PC</a>
                    <a href="#/products" class="btn btn-outline">Shop All</a>
                </div>
            </div>
            <div style="position: relative;">
                <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 100%; height: 100%; background: radial-gradient(circle, var(--accent-cyan-glow) 0%, transparent 70%); z-index: 1;"></div>
                <img src="https://placehold.co/800x600/101520/00e5ff?text=High+End+Gaming+PC" alt="Gaming PC" style="width: 100%; border-radius: 12px; position: relative; z-index: 2; box-shadow: var(--shadow-glow); animation: float 6s ease-in-out infinite;">
            </div>
        </div>
    `;

    // Add float animation keyframes locally to style if needed, or rely on a global one.
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
            100% { transform: translateY(0px); }
        }
        .category-card {
            background: var(--bg-surface);
            border: 1px solid var(--border-color);
            border-radius: 12px;
            padding: 2rem;
            text-align: center;
            transition: all var(--transition-base);
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 1rem;
        }
        .category-card:hover {
            border-color: var(--accent-cyan);
            background: var(--bg-surface-light);
            transform: translateY(-5px);
        }
        .category-card i {
            font-size: 3rem;
            color: var(--accent-cyan);
        }
        @media (max-width: 768px) {
            .hero-grid { grid-template-columns: 1fr !important; text-align: center; }
            .hero-grid > div:first-child { display: flex; flex-direction: column; align-items: center; }
        }
    `;
    page.appendChild(style);

    // Ensure hero section is responsive
    heroSection.querySelector('.container').classList.add('hero-grid');
    page.appendChild(heroSection);

    // Categories Section
    const categoriesSection = document.createElement('section');
    categoriesSection.style.padding = '4rem 0';
    categoriesSection.style.background = '#05070a';
    categoriesSection.innerHTML = `
        <div class="container">
            <h2 class="text-center mb-8">Shop by Category</h2>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem;">
                <a href="#/products?category=laptops" class="category-card">
                    <i class="ph ph-laptop"></i>
                    <h3>Laptops</h3>
                </a>
                <a href="#/products?category=cpu" class="category-card">
                    <i class="ph ph-cpu"></i>
                    <h3>Processors</h3>
                </a>
                <a href="#/products?category=gpu" class="category-card">
                    <i class="ph ph-graphics-card"></i>
                    <h3>Graphics Cards</h3>
                </a>
                <a href="#/products?category=motherboard" class="category-card">
                    <i class="ph ph-motherboard"></i>
                    <h3>Motherboards</h3>
                </a>
                <a href="#/products?category=ram" class="category-card">
                    <i class="ph ph-memory"></i>
                    <h3>Memory</h3>
                </a>
            </div>
        </div>
    `;
    page.appendChild(categoriesSection);

    // Featured Products
    const featuredSection = document.createElement('section');
    featuredSection.style.padding = '4rem 0';
    const featuredContainer = document.createElement('div');
    featuredContainer.className = 'container';
    featuredContainer.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
            <h2>Featured Products</h2>
            <a href="#/products" class="text-neon-cyan">View All <i class="ph ph-arrow-right"></i></a>
        </div>
    `;
    
    const featuredGrid = document.createElement('div');
    featuredGrid.style.display = 'grid';
    featuredGrid.style.gridTemplateColumns = 'repeat(auto-fit, minmax(280px, 1fr))';
    featuredGrid.style.gap = '1.5rem';
    
    getFeaturedProducts().forEach(product => {
        featuredGrid.appendChild(createProductCard(product));
    });
    
    featuredContainer.appendChild(featuredGrid);
    featuredSection.appendChild(featuredContainer);
    page.appendChild(featuredSection);

    // Banner Section
    const bannerSection = document.createElement('section');
    bannerSection.style.padding = '4rem 0';
    bannerSection.innerHTML = `
        <div class="container">
            <div style="background: linear-gradient(135deg, rgba(157, 78, 221, 0.2), rgba(0, 229, 255, 0.2)); border: 1px solid var(--border-color); border-radius: 12px; padding: 4rem; text-align: center; position: relative; overflow: hidden;">
                <h2 style="font-size: 2.5rem; margin-bottom: 1rem;">Experience the Power of RTX 40 Series</h2>
                <p class="text-secondary mb-8 text-center mx-auto" style="max-width: 600px;">Ray tracing, AI-powered performance, and ultra-low latency. Upgrade your rig today.</p>
                <a href="#/products?category=gpu" class="btn btn-primary" style="background: linear-gradient(135deg, #00e676, #00b4d8); box-shadow: 0 4px 15px rgba(0, 230, 118, 0.3);">Shop RTX 40 Series</a>
            </div>
        </div>
    `;
    page.appendChild(bannerSection);

    return page;
};
