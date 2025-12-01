# Spec-Kit AI Specification Template

Use this template to create your test specifications.

---

# [Test Name]
URL: [https://your-url.com]
Type: common | custom
Description: [Brief description of what this test validates]

## Test Steps

1. Navigate to URL
2. [Action] [selector/value]
3. [Action] [selector/value]
...

---

## Supported Actions

### Navigation
- `Navigate to URL` - Goes to the URL specified in the header

### Click Actions
- `Click on selector: .button-class`
- `Click on #element-id`
- `Click on button[type='submit']`

### Input/Fill Actions
- `Fill input[name='username'] with 'value'`
- `Fill .search-box with 'search term'`
- `Type [selector] with 'text'`

### Assertions
- `Assert text contains 'expected text'` - Checks if page contains text
- `Assert selector: .element` - Verifies element is visible
- `Expect [selector] contains 'text'`

### Wait Actions
- `Wait 2000` - Wait for milliseconds
- `Wait for selector: .element`

---

## Examples

### Example 1: Login Test
```markdown
# User Login Test
URL: https://myapp.com/login
Type: common
Description: Test user authentication with valid credentials

## Test Steps

1. Navigate to URL
2. Fill input[name='email'] with 'user@example.com'
3. Fill input[name='password'] with 'password123'
4. Click on button[type='submit']
5. Wait 2000
6. Assert text contains 'Welcome'
7. Assert selector: .dashboard
```

### Example 2: Form Submission
```markdown
# Contact Form Submission
URL: https://myapp.com/contact
Type: custom
Description: Verify contact form submission workflow

## Test Steps

1. Navigate to URL
2. Fill input[name='name'] with 'John Doe'
3. Fill input[name='email'] with 'john@example.com'
4. Fill textarea[name='message'] with 'Test message'
5. Click on button.submit-btn
6. Wait 3000
7. Assert text contains 'Thank you'
8. Assert text contains 'We will contact you soon'
```

### Example 3: Multi-step Workflow
```markdown
# Shopping Cart Test
URL: https://shop.example.com
Type: custom
Description: Add product to cart and proceed to checkout

## Test Steps

1. Navigate to URL
2. Click on selector: .product-card:first-child
3. Wait 1000
4. Click on button.add-to-cart
5. Assert text contains 'Added to cart'
6. Click on .cart-icon
7. Assert selector: .cart-items
8. Click on button.checkout
9. Assert text contains 'Checkout'
10. Fill input[name='email'] with 'customer@example.com'
```

---

## Tips

1. **Be Specific with Selectors**: Use unique classes, IDs, or attributes
2. **Add Waits**: Add waits after navigation or dynamic content
3. **Test One Feature**: Each spec should test one logical feature
4. **Use Descriptive Names**: Make test names clear and specific
5. **Common vs Custom**: 
   - `common`: Standard features (login, search, etc.)
   - `custom`: Application-specific features

---

## File Naming

Save your spec files as: `[feature-name].md`

Examples:
- `login.md`
- `user-registration.md`
- `product-search.md`
- `checkout-flow.md`

---

## Need Help?

Check the `examples/` directory for more sample specifications!
