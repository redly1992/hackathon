# Common E-commerce Checkout Test
URL: https://example.com/products
Type: common
Description: Test the checkout flow for purchasing products

## Test Steps

1. Navigate to URL
2. Click on selector: .product-card:first-child .add-to-cart
3. Click on selector: .cart-icon
4. Assert text contains 'Shopping Cart'
5. Click on button.checkout-btn
6. Fill input[name='shippingAddress'] with '123 Main St'
7. Fill input[name='city'] with 'New York'
8. Fill input[name='zipCode'] with '10001'
9. Click on button.continue-payment
10. Assert text contains 'Payment Method'
