# User Registration Test
URL: https://example.com/register
Type: custom
Description: Test new user registration flow

## Test Steps

1. Navigate to URL
2. Fill input[name='firstName'] with 'John'
3. Fill input[name='lastName'] with 'Doe'
4. Fill input[name='email'] with 'john.doe@example.com'
5. Fill input[name='password'] with 'SecurePass123!'
6. Fill input[name='confirmPassword'] with 'SecurePass123!'
7. Click on input[type='checkbox'][name='terms']
8. Click on button[type='submit']
9. Wait 3000
10. Assert text contains 'Welcome'
11. Assert text contains 'Registration successful'
