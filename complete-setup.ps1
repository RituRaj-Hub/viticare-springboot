# Complete Setup Script for VitiCare
Write-Host "`n=== VitiCare Complete Setup ===" -ForegroundColor Cyan
Write-Host ""

# Check if MongoDB connection string is provided
$mongoUri = Read-Host "Enter your MongoDB Atlas connection string (or press Enter to use localhost)"

if (-not $mongoUri) {
    $mongoUri = "mongodb://localhost:27017/viticare"
    Write-Host "Using localhost MongoDB: $mongoUri" -ForegroundColor Yellow
    Write-Host "Note: Make sure MongoDB is installed and running locally" -ForegroundColor Yellow
} else {
    # Add database name if not present
    if ($mongoUri -notmatch "/viticare") {
        $mongoUri = $mongoUri -replace "(\?|$)", "/viticare`$1"
    }
    Write-Host "Using MongoDB Atlas connection" -ForegroundColor Green
}

# Update .env file
$envPath = "server\.env"
if (Test-Path $envPath) {
    $envContent = Get-Content $envPath -Raw
    if ($envContent -match "MONGODB_URI=") {
        $envContent = $envContent -replace "MONGODB_URI=.*", "MONGODB_URI=$mongoUri"
    } else {
        $envContent += "`nMONGODB_URI=$mongoUri"
    }
    Set-Content -Path $envPath -Value $envContent
    Write-Host "`n✓ .env file updated!" -ForegroundColor Green
} else {
    Write-Host "Creating .env file..." -ForegroundColor Yellow
    $envContent = @"
PORT=5000
MONGODB_URI=$mongoUri
JWT_SECRET=viticare_jwt_secret_key_change_in_production
JWT_EXPIRE=7d

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

FRONTEND_URL=http://localhost:5173
"@
    Set-Content -Path $envPath -Value $envContent
    Write-Host "✓ .env file created!" -ForegroundColor Green
}

Write-Host "`n=== Next Steps ===" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Start Backend Server:" -ForegroundColor Yellow
Write-Host "   cd server" -ForegroundColor White
Write-Host "   npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "2. In another terminal, create initial users:" -ForegroundColor Yellow
Write-Host "   cd server" -ForegroundColor White
Write-Host "   npm run create-users" -ForegroundColor White
Write-Host ""
Write-Host "3. Test the application:" -ForegroundColor Yellow
Write-Host "   - Registration: http://localhost:5173/register" -ForegroundColor White
Write-Host "   - Login: http://localhost:5173/login" -ForegroundColor White
Write-Host "   - Booking: http://localhost:5173/book" -ForegroundColor White
Write-Host ""
Write-Host "Default users after create-users:" -ForegroundColor Green
Write-Host "   Admin: admin@viticare.com / admin123" -ForegroundColor White
Write-Host "   Mentor: mentor@viticare.com / mentor123" -ForegroundColor White
Write-Host ""

