# Search Functionality Test
URL: https://example.com
Type: custom
Description: Test the search feature with various queries

## Test Steps

1. Navigate to URL
2. Click on selector: .search-icon
3. Fill input[placeholder='Search...'] with 'playwright testing'
4. Click on button.search-submit
5. Wait 2000
6. Assert text contains 'Results for'
7. Assert selector: .search-results
8. Click on .result-item:first-child
9. Assert text contains 'playwright'
