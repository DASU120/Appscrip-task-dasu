import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Filters from './components/Filters';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';

const App = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);

  // Fetch products
  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);
        injectSchema(data);
      })
      .catch((err) => console.error('Failed to fetch products:', err));
  }, []);

  // Handle category filtering
  useEffect(() => {
    if (selectedCategories.length === 0) {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter((p) =>
        selectedCategories.includes(p.category)
      );
      setFilteredProducts(filtered);
    }
  }, [selectedCategories, products]);

  const toggleCategory = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  // Inject Schema.org JSON-LD
const injectSchema = (productList) => {
  const itemListElement = productList.map((p, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "item": {
      "@type": "Product",
      "name": p.title,
      "image": p.image,
      "offers": {
        "@type": "Offer",
        "priceCurrency": "USD",
        "price": p.price,
        "url": window.location.href
      }
    }
  }));

  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": itemListElement // ✅ Now properly assigned
  };

  const script = document.getElementById('product-list-schema');
  if (script) {
    script.textContent = JSON.stringify(schema);
  }
};

  return (
    <div className="App">
      <Header />
      <main className="container">
        <div className="main-content">
          <Filters
            selectedCategories={selectedCategories}
            onCategoryChange={toggleCategory}
          />
          <ProductGrid products={filteredProducts} />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;