#!/usr/bin/env pwsh
# deploy-to-orgs.ps1
# Deploy Lily UI to multiple GitHub organizations

param(
    [string]$Action = "setup"  # setup, push, all
)

Write-Host "🚀 Lily UI Multi-Organization Deployment" -ForegroundColor Magenta
Write-Host "=========================================" -ForegroundColor Magenta
Write-Host ""

# =============================================================================
# CONFIGURATION - Edit this section with your organization names
# =============================================================================

$organizations = @(
    "AuruaHQ",
    "AuruaLily",
    "AuruaCloud",
    "AuruaCore",
    "AuruaStudio",
    "AuruaGameEngine",
    "AuruaMedia",
    "AuruaSuites",
    "AuruaSocial",
    "AuruaLangs",
    "AuruaOS",
    "AuruaConsoles",
    "AuruaBrowser",
    "AuruaDevices",
    "AuruaGames",
    "AuruaMobile"
)

$repoName = "aurua-lily-ui"
$defaultBranch = "master"

# =============================================================================
# Functions
# =============================================================================

function Test-GitHubCLI {
    try {
        $null = gh --version
        return $true
    }
    catch {
        return $false
    }
}

function Create-OrgRepo {
    param([string]$org)
    
    Write-Host "📦 Creating repository: $org/$repoName" -ForegroundColor Cyan
    
    try {
        # Check if repo already exists
        $repoCheck = gh repo view "$org/$repoName" 2>$null
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host "   ✓ Repository already exists" -ForegroundColor Yellow
            return $true
        }
        
        # Create new repo
        gh repo create "$org/$repoName" --public --description "Lily AI - Intelligent Assistant UI 💜"
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host "   ✓ Repository created successfully" -ForegroundColor Green
            return $true
        }
        else {
            Write-Host "   ✗ Failed to create repository" -ForegroundColor Red
            return $false
        }
    }
    catch {
        Write-Host "   ✗ Error: $_" -ForegroundColor Red
        return $false
    }
}

function Add-GitRemote {
    param([string]$org)
    
    Write-Host "🔗 Adding git remote: $org" -ForegroundColor Cyan
    
    # Remove existing remote if it exists
    $remoteExists = git remote get-url $org 2>$null
    if ($remoteExists) {
        git remote remove $org 2>$null
        Write-Host "   • Removed existing remote" -ForegroundColor Yellow
    }
    
    # Add new remote
    git remote add $org "git@github.com:$org/$repoName.git"
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "   ✓ Remote added: git@github.com:$org/$repoName.git" -ForegroundColor Green
        return $true
    }
    else {
        Write-Host "   ✗ Failed to add remote" -ForegroundColor Red
        return $false
    }
}

function Push-ToOrg {
    param([string]$org)
    
    Write-Host "📤 Pushing to: $org/$repoName" -ForegroundColor Cyan
    
    try {
        git push $org $defaultBranch --force
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host "   ✓ Pushed successfully to $org" -ForegroundColor Green
            Write-Host "   🌐 https://github.com/$org/$repoName" -ForegroundColor Blue
            return $true
        }
        else {
            Write-Host "   ✗ Failed to push to $org" -ForegroundColor Red
            return $false
        }
    }
    catch {
        Write-Host "   ✗ Error: $_" -ForegroundColor Red
        return $false
    }
}

# =============================================================================
# Main Script
# =============================================================================

Write-Host "Organizations to deploy to:" -ForegroundColor White
foreach ($org in $organizations) {
    Write-Host "  • $org" -ForegroundColor Gray
}
Write-Host ""

# Check prerequisites
Write-Host "🔍 Checking prerequisites..." -ForegroundColor Yellow

if (-not (Test-GitHubCLI)) {
    Write-Host "⚠️  GitHub CLI (gh) not found. Installing is optional but recommended." -ForegroundColor Yellow
    Write-Host "   Install: https://cli.github.com/" -ForegroundColor Gray
    Write-Host ""
    $useGH = $false
}
else {
    Write-Host "✓ GitHub CLI found" -ForegroundColor Green
    $useGH = $true
}

# Check if we're in a git repo
if (-not (Test-Path ".git")) {
    Write-Host "✗ Not in a git repository. Please run from aurua-lily-ui directory." -ForegroundColor Red
    exit 1
}

Write-Host "✓ Git repository found" -ForegroundColor Green
Write-Host ""

# Execute based on action
switch ($Action.ToLower()) {
    "setup" {
        Write-Host "🛠️  SETUP MODE: Creating repos and adding remotes" -ForegroundColor Magenta
        Write-Host ""
        
        foreach ($org in $organizations) {
            Write-Host "Processing: $org" -ForegroundColor White
            Write-Host "-------------------" -ForegroundColor Gray
            
            if ($useGH) {
                Create-OrgRepo -org $org
            }
            else {
                Write-Host "   • Skipping repo creation (GitHub CLI not available)" -ForegroundColor Yellow
                Write-Host "   • Manually create: https://github.com/organizations/$org/repositories/new" -ForegroundColor Gray
            }
            
            Add-GitRemote -org $org
            Write-Host ""
        }
        
        Write-Host "✅ Setup complete! Run with -Action push to deploy code." -ForegroundColor Green
    }
    
    "push" {
        Write-Host "📤 PUSH MODE: Deploying code to all organizations" -ForegroundColor Magenta
        Write-Host ""
        
        # Commit any changes first
        Write-Host "💾 Committing changes..." -ForegroundColor Cyan
        git add .
        git commit -m "Deploy Lily UI to multiple organizations 💜" --allow-empty
        
        foreach ($org in $organizations) {
            Write-Host "Deploying to: $org" -ForegroundColor White
            Write-Host "-------------------" -ForegroundColor Gray
            Push-ToOrg -org $org
            Write-Host ""
        }
        
        Write-Host "✅ Deployment complete!" -ForegroundColor Green
    }
    
    "all" {
        Write-Host "🚀 FULL DEPLOYMENT: Setup + Push" -ForegroundColor Magenta
        Write-Host ""
        
        # Run setup first
        & $PSCommandPath -Action setup
        Write-Host ""
        Write-Host "Pausing for 3 seconds..." -ForegroundColor Yellow
        Start-Sleep -Seconds 3
        Write-Host ""
        
        # Then push
        & $PSCommandPath -Action push
    }
    
    default {
        Write-Host "❌ Unknown action: $Action" -ForegroundColor Red
        Write-Host ""
        Write-Host "Usage:" -ForegroundColor White
        Write-Host "  .\deploy-to-orgs.ps1 -Action setup   # Create repos and add remotes" -ForegroundColor Gray
        Write-Host "  .\deploy-to-orgs.ps1 -Action push    # Push code to all orgs" -ForegroundColor Gray
        Write-Host "  .\deploy-to-orgs.ps1 -Action all     # Setup + Push" -ForegroundColor Gray
    }
}

Write-Host ""
Write-Host "💜 Built with love by the Lily team" -ForegroundColor Magenta
