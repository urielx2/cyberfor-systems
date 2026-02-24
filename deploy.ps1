# ============================================
#  CYBERFOR SYSTEMS - Deploy Script
#  Uso: .\deploy.ps1
#  O con mensaje: .\deploy.ps1 "tu mensaje"
# ============================================

param(
    [string]$Message = ""
)

Write-Host ""
Write-Host "  ██████╗██╗   ██╗██████╗ ███████╗██████╗ ███████╗ ██████╗ ██████╗ " -ForegroundColor Cyan
Write-Host "  ██╔════╝╚██╗ ██╔╝██╔══██╗██╔════╝██╔══██╗██╔════╝██╔═══██╗██╔══██╗" -ForegroundColor Cyan
Write-Host "  ██║      ╚████╔╝ ██████╔╝█████╗  ██████╔╝█████╗  ██║   ██║██████╔╝" -ForegroundColor Cyan
Write-Host "  ██║       ╚██╔╝  ██╔══██╗██╔══╝  ██╔══██╗██╔══╝  ██║   ██║██╔══██╗" -ForegroundColor Cyan
Write-Host "  ╚██████╗   ██║   ██████╔╝███████╗██║  ██║██║     ╚██████╔╝██║  ██║" -ForegroundColor Cyan
Write-Host "   ╚═════╝   ╚═╝   ╚═════╝ ╚══════╝╚═╝  ╚═╝╚═╝      ╚═════╝ ╚═╝  ╚═╝" -ForegroundColor Cyan
Write-Host ""
Write-Host "  🚀 DEPLOY PIPELINE v1.0" -ForegroundColor White
Write-Host "  ─────────────────────────────────────────" -ForegroundColor DarkGray
Write-Host ""

# Pedir mensaje si no se pasó como argumento
if ($Message -eq "") {
    $Message = Read-Host "  📝 Descripción del cambio"
    if ($Message -eq "") {
        $Message = "update: $(Get-Date -Format 'yyyy-MM-dd HH:mm')"
    }
}

Write-Host ""
Write-Host "  [1/3] 📦 Agregando archivos..." -ForegroundColor Yellow
git add .

Write-Host ""
Write-Host "  [2/3] 💾 Haciendo commit: '$Message'" -ForegroundColor Yellow
git commit -m $Message

Write-Host ""
Write-Host "  [3/3] ☁️  Subiendo a GitHub..." -ForegroundColor Yellow
git push

Write-Host ""
Write-Host "  ✅ ¡Deploy enviado!" -ForegroundColor Green
Write-Host "  🌐 Vercel está desplegando tu sitio automáticamente..." -ForegroundColor Cyan
Write-Host ""
Write-Host "  🔗 https://github.com/urielx2/cyberfor-systems" -ForegroundColor DarkCyan
Write-Host ""
