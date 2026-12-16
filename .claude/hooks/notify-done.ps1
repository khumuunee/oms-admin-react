# Stop hook: play a sound and show a Windows balloon notification when Claude finishes.
$ErrorActionPreference = 'SilentlyContinue'

[System.Media.SystemSounds]::Asterisk.Play()

Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing

$project = Split-Path -Leaf $env:CLAUDE_PROJECT_DIR
if (-not $project) { $project = 'project' }

$notify = New-Object System.Windows.Forms.NotifyIcon
$notify.Icon = [System.Drawing.SystemIcons]::Information
$notify.BalloonTipIcon = 'Info'
$notify.BalloonTipTitle = 'Claude Code'
$notify.BalloonTipText = "Task finished in $project"
$notify.Visible = $true
$notify.ShowBalloonTip(4000)

Start-Sleep -Seconds 4
$notify.Dispose()
