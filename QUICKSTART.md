# Quick Setup Guide for New Organization

Follow these steps to deploy Lily UI to a new organization.

---

## ⚡ 5-Minute Setup

### Step 1: Create GitHub Repository

```bash
# Option A: Using GitHub CLI (recommended)
gh repo create YOUR_ORG/aurua-lily-ui --public --description "Lily AI - Intelligent Assistant UI 💜"

# Option B: Manually
# Go to: https://github.com/organizations/YOUR_ORG/repositories/new
# Name: aurua-lily-ui
# Description: Lily AI - Intelligent Assistant UI 💜
# Public/Private: Your choice
```

### Step 2: Push Code

```bash
# Add your org as a git remote
git remote add YOUR_ORG git@github.com:YOUR_ORG/aurua-lily-ui.git

# Push the code
git push YOUR_ORG master
```

### Step 3: Configure for Your Organization

```bash
# 1. Clone your org's repo
git clone git@github.com:YOUR_ORG/aurua-lily-ui.git
cd aurua-lily-ui

# 2. Install dependencies
npm install

# 3. Create environment file
cp .env.template .env.local

# 4. Edit .env.local
# Set these values:
#   NEXT_PUBLIC_ORG_NAME=yourOrgName
#   NEXT_PUBLIC_LILY_API_URL=https://lily-api.yourorg.com
#   NEXT_PUBLIC_TENANT_ID=your_org_tenant
```

### Step 4: Add Organization Config

Edit `lib/org-config.ts` and add your organization:

```typescript
const orgConfigs: Record<string, OrgConfig> = {
  // ... existing configs ...
  
  // Add your organization
  yourOrgName: {
    name: 'yourOrgName',
    displayName: 'Your Organization Name',
    backendUrl: 'https://lily-api.yourorg.com',
    tenantId: 'your_org_tenant',
    theme: {
      primaryColor: '#9333ea',   // Your brand color
      secondaryColor: '#ec4899', // Your accent color
      logoUrl: '/logo.png',      // Your logo
    },
    features: {
      enableFullscreen: true,
      enableLeftSidebar: true,
      enableRightSidebar: true,
      enableBottomPanel: true,
      enableMobile: true,
      enableWidget: true,
      enableElectron: false,  // Enable when ready
    },
  },
};
```

### Step 5: Test Locally

```bash
# Start dev server
npm run dev

# Open http://localhost:3000
# Test all view modes
```

### Step 6: Deploy to Production

```bash
# Option A: Vercel (easiest)
npm install -g vercel
vercel --prod

# Option B: Build and self-host
npm run build
npm run start

# Option C: Docker
docker build -t aurua-lily-ui .
docker run -p 3000:3000 aurua-lily-ui
```

---

## ✅ Verification Checklist

After deployment, verify:

- [ ] All 7 view modes work (fullscreen, sidebars, mobile, widget)
- [ ] Backend connection works (messages send/receive)
- [ ] Organization branding appears correctly
- [ ] No Next.js dev indicator shows (in production)
- [ ] Chat history persists
- [ ] Animations are smooth
- [ ] Mobile view is responsive
- [ ] Widget can be embedded

---

## 🎨 Customization Options

### Change Brand Colors

Edit `lib/org-config.ts`:
```typescript
theme: {
  primaryColor: '#YOUR_COLOR',
  secondaryColor: '#YOUR_COLOR',
}
```

### Add Custom Logo

1. Place logo in `public/your-org-logo.png`
2. Update config:
```typescript
theme: {
  logoUrl: '/your-org-logo.png',
}
```

### Disable Specific Views

```typescript
features: {
  enableBottomPanel: false,  // Disable bottom panel
  enableElectron: false,     // Disable electron (not ready)
}
```

### Change Backend URL

In `.env.local`:
```bash
NEXT_PUBLIC_LILY_API_URL=https://lily-api.yourorg.com
```

---

## 🔗 Backend Setup (aurua-hazel)

Your organization needs a running backend instance:

1. Deploy aurua-hazel to your infrastructure
2. Configure tenant ID matching your frontend
3. Set up API keys and authentication
4. Configure CORS to allow your frontend domain

See: [aurua-hazel README](../aurua-hazel/README.md)

---

## 🚀 CI/CD Setup (Optional)

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy Lily UI

on:
  push:
    branches: [master]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - name: Deploy to Vercel
        run: vercel --prod --token=${{ secrets.VERCEL_TOKEN }}
```

---

## 📱 Mobile App (Optional)

Convert to mobile app using:

### React Native
```bash
# Coming soon - Expo/React Native wrapper
```

### Capacitor
```bash
npm install @capacitor/core @capacitor/cli
npx cap init
npx cap add ios
npx cap add android
```

---

## 🖥️ Electron App (Optional)

Desktop app wrapper:

```bash
# Coming soon - electron configuration
npm install electron electron-builder
```

---

## 🆘 Need Help?

Common issues:

### Backend not connecting?
- Check `NEXT_PUBLIC_LILY_API_URL` in `.env.local`
- Verify backend is running: `curl https://your-backend/health`
- Check CORS settings in backend

### Build failing?
```bash
# Clear everything and reinstall
rm -rf .next node_modules package-lock.json
npm install
npm run build
```

### UI not loading?
- Check browser console for errors
- Verify all environment variables are set
- Try in incognito/private window

---

## 📞 Support

Contact your Lily administrator or development team for assistance.

---

**Your organization is ready! 💜**

Test it out and customize to your needs.
