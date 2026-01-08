# Check Current IP and MongoDB Atlas Whitelist Status
Write-Host "`n=== MongoDB Atlas IP Whitelist Checker ===" -ForegroundColor Cyan
Write-Host ""

# Get current IP
Write-Host "🔍 Getting your current IP address..." -ForegroundColor Yellow
try {
    $currentIP = (Invoke-RestMethod -Uri "https://api.ipify.org?format=json").ip
    Write-Host "✅ Your Current IP Address: $currentIP" -ForegroundColor Green
} catch {
    Write-Host "❌ Could not get IP address" -ForegroundColor Red
    exit
}

Write-Host ""
Write-Host "📍 To fix the connection issue:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Go to: https://cloud.mongodb.com/" -ForegroundColor White
Write-Host "2. Click 'Network Access' (left sidebar)" -ForegroundColor White
Write-Host "3. Click 'Add IP Address'" -ForegroundColor White
Write-Host "4. Click 'Add Current IP Address' OR enter: $currentIP" -ForegroundColor White
Write-Host "5. Click 'Confirm'" -ForegroundColor White
Write-Host ""
Write-Host "⏳ Wait 1-2 minutes for changes to apply" -ForegroundColor Yellow
Write-Host ""
Write-Host "🧪 Then test connection:" -ForegroundColor Cyan
Write-Host "   cd server" -ForegroundColor White
Write-Host "   node scripts/test-db-connection.js" -ForegroundColor White
Write-Host ""


