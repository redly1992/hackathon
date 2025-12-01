# Getting Started Script
# Run this to set up and test your Spec-Kit AI installation

Write-Host "🚀 Spec-Kit AI - Setup Script" -ForegroundColor Cyan
Write-Host "================================`n" -ForegroundColor Cyan

# Step 1: Install dependencies
Write-Host "📦 Step 1: Installing dependencies..." -ForegroundColor Yellow
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Installation failed!" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Dependencies installed`n" -ForegroundColor Green

# Step 2: Build project
Write-Host "🔨 Step 2: Building TypeScript..." -ForegroundColor Yellow
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Build failed!" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Build successful`n" -ForegroundColor Green

# Step 3: Install Playwright browsers
Write-Host "🎭 Step 3: Installing Playwright browsers..." -ForegroundColor Yellow
npx playwright install chromium --with-deps
if ($LASTEXITCODE -ne 0) {
    Write-Host "⚠️  Playwright install had issues, but continuing..." -ForegroundColor Yellow
}
Write-Host "✓ Playwright ready`n" -ForegroundColor Green

# Step 4: Initialize project
Write-Host "🔧 Step 4: Initializing project structure..." -ForegroundColor Yellow
npm start init
Write-Host "✓ Project initialized`n" -ForegroundColor Green

# Step 5: List available agents
Write-Host "📋 Step 5: Available agents:" -ForegroundColor Yellow
npm start list-agents
Write-Host ""

# Step 6: Show example specs
Write-Host "📝 Example specs available in:" -ForegroundColor Yellow
Write-Host "   - examples/login.md" -ForegroundColor Cyan
Write-Host "   - examples/search.md" -ForegroundColor Cyan
Write-Host "   - examples/registration.md" -ForegroundColor Cyan
Write-Host "   - examples/checkout.md" -ForegroundColor Cyan
Write-Host ""

Write-Host "🎉 Setup Complete!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "  1. Copy an example spec to specs/ directory:" -ForegroundColor White
Write-Host "     Copy-Item examples\login.md specs\" -ForegroundColor Cyan
Write-Host ""
Write-Host "  2. Run tests:" -ForegroundColor White
Write-Host "     npm start run -v" -ForegroundColor Cyan
Write-Host ""
Write-Host "  3. Create your own spec using SPEC_TEMPLATE.md" -ForegroundColor White
Write-Host ""
Write-Host "For help, see:" -ForegroundColor Yellow
Write-Host "  - README.md (overview)" -ForegroundColor Cyan
Write-Host "  - QUICKSTART.md (5-minute guide)" -ForegroundColor Cyan
Write-Host "  - EXTENDING.md (custom agents)" -ForegroundColor Cyan
Write-Host "  - ARCHITECTURE.md (system design)" -ForegroundColor Cyan
Write-Host ""
