const ProductCard = ({ product }) => {
  return (
    <article className="product-card" itemScope itemType="https://schema.org/Product">
      <img
        src={product.image}
        alt={`${product.title}`}
        itemProp="image"
      />
      <h2 itemProp="name">{product.title}</h2>

      {/* Price and Favorite Button in Same Row */}
      <div className="price-favorite-row">
        <p className="price" itemProp="offers" itemScope itemType="https://schema.org/Offer">
          <span itemProp="priceCurrency" content="USD">$</span>
          <span itemProp="price" content={product.price}>{product.price.toFixed(2)}</span>
        </p>
        
      </div>

      {/* Pricing Info */}
      <div className="pricing-info">
        
      </div>

    </article>
  );
};

export default ProductCard;