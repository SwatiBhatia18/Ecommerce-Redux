import React from "react"
import CartItem from "../components/CartItem"
import { useSelector } from "react-redux"

export default function WishList() {
  const wishList = useSelector((state) => state.wishList)

  return (
    <div className="cart-container">
      <h2>Your WishList</h2>
      <div className="cart-items-container">
        <div className="cart-header cart-item-container">
          <div className="cart-item">Item</div>
          <div className="item-price">Price</div>
          <div className="item-price">Action</div>
        </div>
        {wishList.map(({ productId, title, rating, price, imageUrl }) => (
          <CartItem
            key={productId}
            productId={productId}
            title={title}
            price={price}
            imageUrl={imageUrl}
            rating={rating}
          />
        ))}
        
      </div>
    </div>
  )
}
