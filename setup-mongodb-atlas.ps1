# MongoDB Atlas Setup Helper Script
Write-Host "`n=== MongoDB Atlas Setup Helper ===" -ForegroundColor Cyan
Write-Host ""

Write-Host "Follow these steps:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. SIGN UP (if you haven't):" -ForegroundColor Green
Write-Host "   - Registration page should open in your browser"
Write-Host "   - Create a free account"
Write-Host ""
Write-Host "2. CREATE CLUSTER:" -ForegroundColor Green
Write-Host "   - Click 'Build a Database'"
Write-Host "   - Choose 'FREE (M0) Shared'"
Write-Host "   - Select AWS provider"
Write-Host "   - Choose region (Mumbai/Singapore recommended)"
Write-Host "   - Click 'Create'"
Write-Host ""
Write-Host "3. CREATE DATABASE USER:" -ForegroundColor Green
Write-Host "   - Username: viticare_user"
Write-Host "   - Password: (create a strong password - SAVE IT!)"
Write-Host "   - Click 'Create User'"
Write-Host ""
Write-Host "4. NETWORK ACCESS:" -ForegroundColor Green
Write-Host "   - Go to 'Network Access'"
Write-Host "   - Click 'Add IP Address'"
Write-Host "   - Click 'Allow Access from Anywhere' (0.0.0.0/0)"
Write-Host "   - Click 'Confirm'"
Write-Host ""
Write-Host "5. GET CONNECTION STRING:" -ForegroundColor Green
Write-Host "   - Go to 'Database' > Click 'Connect'"
Write-Host "   - Choose 'Connect your application'"
Write-Host "   - Select 'Node.js' and version '5.5 or later'"
Write-Host "   - Copy the connection string"
Write-Host ""
Write-Host "6. UPDATE .ENV FILE:" -ForegroundColor Green
Write-Host "   - Paste the connection string when prompted"
Write-Host ""

$connectionString = Read-Host "Paste your MongoDB Atlas connection string here (or press Enter to skip)"

if ($connectionString) {
    # Replace <password> with actual password if needed
    if ($connectionString -match "<password>") {
        $password = Read-Host "Enter your database password"
        $connectionString = $connectionString -replace "<password>", $password
    }
    
    # Add database name if not present
    if ($connectionString -notmatch "/viticare") {
        $connectionString = $connectionString -replace "(\?|$)", "/viticare`$1"
    }
    
    # Update .env file
    $envPath = "server\.env"
    if (Test-Path $envPath) {
        $envContent = Get-Content $envPath -Raw
        if ($envContent -match "MONGODB_URI=") {
            $envContent = $envContent -replace "MONGODB_URI=.*", "MONGODB_URI=$connectionString"
        } else {
            $envContent += "`nMONGODB_URI=$connectionString"
        }
        Set-Content -Path $envPath -Value $envContent
        Write-Host "`n✓ .env file updated successfully!" -ForegroundColor Green
        Write-Host "`nNext steps:" -ForegroundColor Yellow
        Write-Host "1. Start the backend server: cd server && npm run dev" -ForegroundColor White
        Write-Host "2. Create initial users: npm run create-users" -ForegroundColor White
    } else {
        Write-Host "`n✗ .env file not found. Creating it..." -ForegroundColor Red
        $envContent = @"
PORT=5000
MONGODB_URI=$connectionString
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
} else {
    Write-Host "`nYou can manually update server/.env file with:" -ForegroundColor Yellow
    Write-Host "MONGODB_URI=your_connection_string_here" -ForegroundColor White
}

Write-Host "`nPress any key to continue..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

