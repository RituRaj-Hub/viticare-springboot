# Update Email Configuration in .env
Write-Host "`n=== Update Email Configuration ===" -ForegroundColor Cyan
Write-Host ""

# Check if .env exists
$envPath = ".\.env"
if (-not (Test-Path $envPath)) {
    Write-Host "❌ .env file not found!" -ForegroundColor Red
    Write-Host "Please create it first or run complete-setup.ps1" -ForegroundColor Yellow
    exit
}

Write-Host "Current email configuration:" -ForegroundColor Yellow
Get-Content $envPath | Select-String -Pattern "EMAIL"
Write-Host ""

# Get email address
$email = Read-Host "Enter your Gmail address (e.g., yourname@gmail.com)"
if (-not $email -or $email -eq "your_email@gmail.com") {
    Write-Host "❌ Please enter a valid Gmail address!" -ForegroundColor Red
    exit
}

# Get app password
Write-Host "`n⚠️  You need a Gmail App Password (not regular password)" -ForegroundColor Yellow
Write-Host "Get it from: https://myaccount.google.com/apppasswords" -ForegroundColor Cyan
Write-Host ""
$appPassword = Read-Host "Enter your 16-character App Password (remove spaces)"

if (-not $appPassword -or $appPassword -eq "your_app_password") {
    Write-Host "❌ Please enter a valid App Password!" -ForegroundColor Red
    exit
}

# Remove spaces from app password
$appPassword = $appPassword -replace '\s', ''

# Read current .env
$envContent = Get-Content $envPath -Raw

# Update EMAIL_USER
if ($envContent -match "EMAIL_USER=") {
    $envContent = $envContent -replace "EMAIL_USER=.*", "EMAIL_USER=$email"
} else {
    $envContent += "`nEMAIL_USER=$email"
}

# Update EMAIL_PASS
if ($envContent -match "EMAIL_PASS=") {
    $envContent = $envContent -replace "EMAIL_PASS=.*", "EMAIL_PASS=$appPassword"
} else {
    $envContent += "`nEMAIL_PASS=$appPassword"
}

# Ensure EMAIL_HOST and EMAIL_PORT exist
if ($envContent -notmatch "EMAIL_HOST=") {
    $envContent = $envContent -replace "(EMAIL_USER=)", "EMAIL_HOST=smtp.gmail.com`nEMAIL_PORT=587`n`$1"
} else {
    if ($envContent -notmatch "EMAIL_PORT=") {
        $envContent = $envContent -replace "(EMAIL_HOST=.*)", "`$1`nEMAIL_PORT=587"
    }
}

# Write back to file
Set-Content -Path $envPath -Value $envContent

Write-Host "`n✅ .env file updated successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "Updated configuration:" -ForegroundColor Cyan
Get-Content $envPath | Select-String -Pattern "EMAIL"
Write-Host ""
Write-Host "Next step: Test email configuration" -ForegroundColor Yellow
Write-Host "Run: npm run test-email" -ForegroundColor White

