# Lo lanza el Programador de tareas de Windows (tarea «Konte - Redes sociales») cada 10 días.
# Primero mira sin Claude si quedan más de 25 días programados; si no, Claude Code sin ventana sigue robot.md:
# escribe publicaciones nuevas, las dibuja, las sube a la web y las manda al calendario de conpase.com.
$ErrorActionPreference = 'Continue'
$raiz = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
Set-Location $raiz
$log = Join-Path $PSScriptRoot 'robot.log'
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
Add-Content $log "`n===== $(Get-Date -Format s) ====="
$est = (& node marketing/redes/enviar.mjs estado 2>&1 | ForEach-Object { "$_" }) -join "`n"
Add-Content $log "estado: $($est -replace '\s+', ' ')"
try { $e = $est | ConvertFrom-Json } catch { $e = $null }
if ($e -and -not $e.hacenFaltaPublicaciones) {
  # Las historias siguen al calendario real: se programan las que falten aunque no haga falta escribir publicaciones
  $h = (& node marketing/redes/historias.mjs enviar 2>&1 | ForEach-Object { "$_" }) -join ' '
  Add-Content $log "historias: $h"
  Add-Content $log "(hay contenido para $($e.diasCubiertos) dias; nada que escribir)"; exit 0
}
# El ejecutable de Claude Code cambia de carpeta con cada versión de la extensión: el más nuevo
$claude = Get-ChildItem "$env:USERPROFILE\.antigravity-ide\extensions", "$env:USERPROFILE\.antigravity\extensions", "$env:USERPROFILE\.vscode\extensions" -Filter claude.exe -Recurse -ErrorAction SilentlyContinue |
  Where-Object { $_.FullName -match 'anthropic\.claude-code' } | Sort-Object LastWriteTime -Descending | Select-Object -First 1
if (-not $claude) { Add-Content $log "ERROR: no encuentro claude.exe"; exit 1 }
$permitidas = 'Bash(node marketing/redes/enviar.mjs *) Bash(node marketing/redes/generar.mjs *) Bash(node marketing/redes/historias.mjs *) Bash(git add *) Bash(git commit *) Bash(git push origin main) Read Edit(marketing/redes/posts.js)'
Get-Content (Join-Path $PSScriptRoot 'robot.md') -Raw |
  & $claude.FullName -p --allowedTools $permitidas --permission-mode dontAsk 2>&1 |
  ForEach-Object { "$_" } | Add-Content $log
Add-Content $log "(fin, codigo $LASTEXITCODE a las $(Get-Date -Format s))"
