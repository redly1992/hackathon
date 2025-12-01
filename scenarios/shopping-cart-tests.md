# E-commerce Shopping Cart Test Scenarios

Test scenarios for shopping cart functionality.

## Add Product to Cart

Verify that users can add products to their shopping cart.

### Preconditions

- User is on the product listing page
- Products are available in stock

### Test Steps

1. Navigate to "https://shop.example.com/products"
2. Click on the first product card
3. Wait for product details
4. Click on "Add to Cart" button
5. Verify that success notification is visible
6. Verify that cart badge shows "1"

### Expected Results

- Product is added to cart
- Cart count updates
- Success notification appears

## Update Cart Quantity

Test increasing and decreasing product quantities in cart.

### Preconditions

- User has at least one item in cart

### Test Steps

1. Navigate to "https://shop.example.com/cart"
2. Click on the quantity increase button
3. Verify that quantity shows "2"
4. Verify that the total price has updated
5. Click on the quantity decrease button
6. Verify that quantity shows "1"

### Expected Results

- Quantity updates correctly
- Price recalculates automatically
- Cart totals are accurate

## Remove Item from Cart

Verify that users can remove items from their cart.

### Test Steps

1. Navigate to "https://shop.example.com/cart"
2. Click on the "Remove" button for first item
3. Verify that the item is no longer visible
4. Verify that cart total has decreased

### Expected Results

- Item is removed from cart
- Cart updates immediately
- Totals recalculate correctly
