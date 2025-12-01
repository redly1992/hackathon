# Login Feature Test
URL: https://example.com/login
Type: common
Description: Verify login functionality with valid credentials

## Test Steps

1. Navigate to URL
2. Click on selector: .login-link
3. Fill input[name='email'] with 'user@example.com'
4. Fill input[name='password'] with 'SecurePass123'
5. Click on button[type='submit']
6. Assert text contains 'Dashboard'
7. Assert selector: .user-profile
