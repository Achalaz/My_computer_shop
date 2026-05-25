// js/data.js
// Database for High-End PC Hardware with LocalStorage Persistence

const defaultProducts = [
    {
        id: 'cpu-1',
        name: 'Intel Core i9-14900K',
        category: 'cpu',
        brand: 'Intel',
        price: 245000,
        image: 'https://placehold.co/400x400/101520/00e5ff?text=i9-14900K',
        specs: { Socket: 'LGA 1700', Cores: 24, Threads: 32, BaseClock: '3.2 GHz', BoostClock: '6.0 GHz', TDP: 253 },
        rating: 4.9,
        reviews: 124,
        inStock: true,
        featured: true,
        isHotDeal: false,
        socket: 'LGA1700'
    },
    {
        id: 'cpu-2',
        name: 'AMD Ryzen 7 7800X3D',
        category: 'cpu',
        brand: 'AMD',
        price: 185000,
        image: 'https://placehold.co/400x400/101520/ff1744?text=Ryzen+7',
        specs: { Socket: 'AM5', Cores: 8, Threads: 16, BaseClock: '4.2 GHz', BoostClock: '5.0 GHz', TDP: 120 },
        rating: 5.0,
        reviews: 215,
        inStock: true,
        featured: true,
        isHotDeal: true,
        socket: 'AM5'
    },
    {
        id: 'cpu-3',
        name: 'Intel Core i5-13600K',
        category: 'cpu',
        brand: 'Intel',
        price: 120000,
        image: 'https://placehold.co/400x400/101520/00e5ff?text=i5-13600K',
        specs: { Socket: 'LGA 1700', Cores: 14, Threads: 20, BaseClock: '3.5 GHz', BoostClock: '5.1 GHz', TDP: 181 },
        rating: 4.8,
        reviews: 95,
        inStock: true,
        featured: false,
        socket: 'LGA1700'
    },
    {
        id: 'mb-1',
        name: 'ASUS ROG MAXIMUS Z790 HERO',
        category: 'motherboard',
        brand: 'ASUS',
        price: 260000,
        image: 'https://placehold.co/400x400/101520/9d4edd?text=Z790+HERO',
        specs: { Socket: 'LGA 1700', FormFactor: 'ATX', MemoryType: 'DDR5', MaxMemory: '192GB', PCIe: '5.0' },
        rating: 4.9,
        reviews: 42,
        inStock: true,
        featured: true,
        socket: 'LGA1700',
        ramType: 'DDR5'
    },
    {
        id: 'mb-2',
        name: 'MSI MAG B650 TOMAHAWK WIFI',
        category: 'motherboard',
        brand: 'MSI',
        price: 95000,
        image: 'https://placehold.co/400x400/101520/64748b?text=B650+TOMAHAWK',
        specs: { Socket: 'AM5', FormFactor: 'ATX', MemoryType: 'DDR5', MaxMemory: '192GB', PCIe: '4.0' },
        rating: 4.7,
        reviews: 88,
        inStock: true,
        featured: false,
        socket: 'AM5',
        ramType: 'DDR5'
    },
    {
        id: 'gpu-1',
        name: 'ASUS ROG Strix GeForce RTX 4090 OC 24GB',
        category: 'gpu',
        brand: 'ASUS',
        price: 850000,
        image: 'https://placehold.co/400x400/101520/00e676?text=RTX+4090',
        specs: { VRAM: '24GB GDDR6X', CoreClock: '2610 MHz', Length: '357.6 mm', RecommendedPSU: '1000W' },
        rating: 5.0,
        reviews: 31,
        inStock: true,
        featured: true,
        powerDraw: 450
    },
    {
        id: 'gpu-2',
        name: 'Gigabyte GeForce RTX 4070 Ti SUPER WINDFORCE OC 16G',
        category: 'gpu',
        brand: 'Gigabyte',
        price: 365000,
        image: 'https://placehold.co/400x400/101520/00e676?text=RTX+4070+Ti',
        specs: { VRAM: '16GB GDDR6X', CoreClock: '2625 MHz', Length: '261 mm', RecommendedPSU: '750W' },
        rating: 4.8,
        reviews: 64,
        inStock: true,
        featured: false,
        isHotDeal: true,
        powerDraw: 285
    },
    {
        id: 'ram-1',
        name: 'Corsair Dominator Titanium RGB 64GB (2x32GB) DDR5 6000MHz',
        category: 'ram',
        brand: 'Corsair',
        price: 110000,
        image: 'https://placehold.co/400x400/101520/ffffff?text=DDR5+64GB',
        specs: { Type: 'DDR5', Capacity: '64GB (2x32GB)', Speed: '6000 MHz', CasLatency: 'CL30' },
        rating: 4.9,
        reviews: 55,
        inStock: true,
        featured: true,
        ramType: 'DDR5'
    },
    {
        id: 'storage-1',
        name: 'Samsung 990 PRO 2TB PCIe 4.0 NVMe M.2 SSD',
        category: 'storage',
        brand: 'Samsung',
        price: 78000,
        image: 'https://placehold.co/400x400/101520/ffffff?text=990+PRO+2TB',
        specs: { FormFactor: 'M.2 2280', Interface: 'PCIe Gen 4.0 x4', ReadSpeed: '7450 MB/s', WriteSpeed: '6900 MB/s' },
        rating: 5.0,
        reviews: 320,
        inStock: true,
        featured: true
    },
    {
        id: 'psu-1',
        name: 'Corsair RM1000x Shift 80 PLUS Gold Fully Modular',
        category: 'psu',
        brand: 'Corsair',
        price: 75000,
        image: 'https://placehold.co/400x400/101520/ffb300?text=1000W+PSU',
        specs: { Wattage: '1000W', Efficiency: '80+ Gold', Modular: 'Fully Modular', FormFactor: 'ATX' },
        rating: 4.8,
        reviews: 110,
        inStock: true,
        wattage: 1000
    },
    {
        id: 'case-1',
        name: 'Lian Li O11 Dynamic EVO Mid-Tower (Black)',
        category: 'case',
        brand: 'Lian Li',
        price: 68000,
        image: 'https://placehold.co/400x400/101520/ffffff?text=O11+Dynamic',
        specs: { Type: 'Mid-Tower', MotherboardSupport: 'E-ATX, ATX, M-ATX, ITX', Materials: 'Aluminum, Tempered Glass' },
        rating: 4.9,
        reviews: 210,
        inStock: true,
        featured: true
    },
    {
        id: 'cooler-1',
        name: 'NZXT Kraken Elite 360 RGB AIO Liquid Cooler',
        category: 'cooler',
        brand: 'NZXT',
        price: 115000,
        image: 'https://placehold.co/400x400/101520/9d4edd?text=Kraken+Elite',
        specs: { RadiatorSize: '360mm', Fans: '3x 120mm RGB', SocketSupport: 'LGA1700, AM5', Screen: 'LCD Display' },
        rating: 4.7,
        reviews: 85,
        inStock: true
    },
    {
        id: 'laptop-1',
        name: 'ASUS ROG Zephyrus G14 (2024) - OLED',
        category: 'laptop',
        brand: 'ASUS',
        price: 750000,
        image: 'https://placehold.co/400x400/101520/00e5ff?text=ROG+Zephyrus',
        specs: { CPU: 'AMD Ryzen 9 8945HS', GPU: 'RTX 4070', RAM: '32GB LPDDR5X', Display: '14" 3K OLED 120Hz', Weight: '1.5 kg' },
        rating: 4.9,
        reviews: 45,
        inStock: true,
        featured: true
    }
];

export let products = JSON.parse(localStorage.getItem('nanotek_products')) || defaultProducts;

export const saveProducts = (newProducts) => {
    products = newProducts;
    localStorage.setItem('nanotek_products', JSON.stringify(products));
};

export const formatPrice = (price) => {
    return new Intl.NumberFormat('en-LK', { style: 'currency', currency: 'LKR', maximumFractionDigits: 0 }).format(price);
};

export const getProductsByCategory = (category) => {
    return products.filter(p => p.category === category);
};

export const getProductById = (id) => {
    return products.find(p => p.id === id);
};

export const getFeaturedProducts = () => {
    return products.filter(p => p.featured).slice(0, 4);
};

export const getHotDeals = () => {
    return products.filter(p => p.isHotDeal);
};
