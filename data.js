// js/data.js
// Remote Database Connection to MongoDB Backend

export let products = [];

export const fetchProducts = async () => {
    try {
        const response = await fetch('http://localhost:5000/api/products');
        if (!response.ok) throw new Error('Failed to fetch from backend');
        products = await response.json();
        console.log('✅ Products loaded from MongoDB backend');
    } catch (error) {
        console.error('❌ Database error. Is the Node server running?', error);
        products = [];
    }
};

export const saveProduct = async (productData, isUpdate = false) => {
    try {
        const url = isUpdate ? `http://localhost:5000/api/products/${productData.id}` : 'http://localhost:5000/api/products';
        const method = isUpdate ? 'PUT' : 'POST';
        
        const response = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(productData)
        });
        
        if (!response.ok) {
            const errData = await response.json();
            throw new Error(errData.error || 'Failed to save product');
        }
        
        const savedData = await response.json();
        
        if (isUpdate) {
            const idx = products.findIndex(p => p.id === savedData.id);
            if (idx > -1) products[idx] = savedData;
        } else {
            products.push(savedData);
        }
        
        return savedData;
    } catch (error) {
        console.error('Error saving product to DB:', error);
        throw error;
    }
};

export const deleteProduct = async (id) => {
    try {
        const response = await fetch(`http://localhost:5000/api/products/${id}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) throw new Error('Failed to delete product');
        
        products = products.filter(p => p.id !== id);
        return true;
    } catch (error) {
        console.error('Error deleting product:', error);
        throw error;
    }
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
