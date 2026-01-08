# MongoDB Setup Script for VitiCare
Write-Host "`n=== VitiCare MongoDB Setup ===" -ForegroundColor Cyan
Write-Host ""

# Check if MongoDB is already installed locally
$mongodbInstalled = $false
try {
    $mongodbService = Get-Service -Name "MongoDB" -ErrorAction SilentlyContinue
    if ($mongodbService) {
        $mongodbInstalled = $true
        Write-Host "✓ MongoDB service found!" -ForegroundColor Green
    }
} catch {
    $mongodbInstalled = $false
}

if ($mongodbInstalled) {
    Write-Host "`nMongoDB appears to be installed locally." -ForegroundColor Yellow
    Write-Host "Checking if service is running..." -ForegroundColor Yellow
    
    $service = Get-Service -Name "MongoDB" -ErrorAction SilentlyContinue
    if ($service -and $service.Status -eq 'Running') {
        Write-Host "✓ MongoDB service is running!" -ForegroundColor Green
        Write-Host "`nYour .env file should have:" -ForegroundColor Cyan
        Write-Host "MONGODB_URI=mongodb://localhost:27017/viticare" -ForegroundColor White
    } else {
        Write-Host "MongoDB service is not running. Starting it..." -ForegroundColor Yellow
        try {
            Start-Service -Name "MongoDB" -ErrorAction Stop
            Write-Host "✓ MongoDB service started!" -ForegroundColor Green
        } catch {
            Write-Host "✗ Could not start MongoDB service. You may need to run as Administrator." -ForegroundColor Red
        }
    }
} else {
    Write-Host "MongoDB is not installed locally." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "=== Setup Options ===" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Option 1: MongoDB Atlas (Cloud - Recommended)" -ForegroundColor Green
    Write-Host "  • Free tier available"
    Write-Host "  • No installation needed"
    Write-Host "  • Quick setup (5 minutes)"
    Write-Host "  • Sign up: https://www.mongodb.com/cloud/atlas/register"
    Write-Host ""
    Write-Host "Option 2: Local Installation" -ForegroundColor Yellow
    Write-Host "  • Download: https://www.mongodb.com/try/download/community"
    Write-Host "  • Install as Windows Service"
    Write-Host "  • Requires ~500MB disk space"
    Write-Host ""
    
    $choice = Read-Host "Choose option (1 for Atlas, 2 for Local, or press Enter to open Atlas)"
    
    if ($choice -eq "2" -or $choice -eq "local") {
        Write-Host "`nOpening MongoDB download page..." -ForegroundColor Cyan
        Start-Process "https://www.mongodb.com/try/download/community"
        Write-Host ""
        Write-Host "After installation:" -ForegroundColor Yellow
        Write-Host "1. Run this script again to verify installation"
        Write-Host "2. Or manually start MongoDB service"
        Write-Host "3. Update server/.env with: MONGODB_URI=mongodb://localhost:27017/viticare"
    } else {
        Write-Host "`nOpening MongoDB Atlas registration page..." -ForegroundColor Cyan
        Start-Process "https://www.mongodb.com/cloud/atlas/register"
        Write-Host ""
        Write-Host "=== MongoDB Atlas Setup Steps ===" -ForegroundColor Cyan
        Write-Host ""
        Write-Host "1. Sign up for free account"
        Write-Host "2. Create a FREE (M0) cluster"
        Write-Host "3. Create database user (username + password)"
        Write-Host "4. Network Access: Allow access from anywhere (0.0.0.0/0)"
        Write-Host "5. Click 'Connect' → 'Connect your application'"
        Write-Host "6. Copy the connection string"
        Write-Host "7. Update server/.env with your connection string"
        Write-Host ""
        Write-Host "Connection string format:" -ForegroundColor Yellow
        Write-Host "MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/viticare?retryWrites=true&w=majority" -ForegroundColor White
    }
}

Write-Host "`n=== Next Steps ===" -ForegroundColor Cyan
Write-Host "1. Make sure MongoDB is running (local) or Atlas is configured (cloud)"
Write-Host "2. Update server/.env with correct MONGODB_URI"
Write-Host "3. Test connection: cd server && npm run dev"
Write-Host ""

