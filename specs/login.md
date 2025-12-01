# Common Login Test
URL: https://example.com
Type: common
Description: Test basic login functionality

## Test Steps

1. Navigate to URL
2. Click on selector: .login-button
3. Fill input[name='username'] with 'testuser'
4. Fill input[name='password'] with 'password123'
5. Click on button[type='submit']
6. Assert text contains 'Welcome'
