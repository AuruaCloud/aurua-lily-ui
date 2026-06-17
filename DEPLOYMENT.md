# Lily UI - Multi-Organization Deployment Guide 💜

The complete frontend for Lily AI, your intelligent assistant with personality & heart.

---

## 🚀 Deploy to Multiple Organizations

This UI is designed to be deployed across **all your GitHub organizations** company-wide.

### Quick Deploy to Any Organization

```bash
# 1. Create new repo in your organization
gh repo create YOUR_ORG/aurua-lily-ui --public

# 2. Add as remote and push
git remote add YOUR_ORG git@github.com:YOUR_ORG/aurua-lily-ui.git
git push YOUR_ORG master --set-upstream

# 3. Done! Repeat for each organization
```

---

## 📦 What's Included

### ✨ Features
- **7 Different UI Modes**:
  - Fullscreen desktop app
  - Left sidebar (navigation style)
  - Right sidebar (VS Code style)
  - Bottom panel (Discord style)
  - Mobile view (touch-optimized)
  - Widget (embeddable)
  - Electron (coming soon)

- **Smart State Management**: Zustand for reactive UI
- **Beautiful Animations**: Framer Motion for smooth transitions
- **API Integration**: Ready to connect to any aurua-hazel backend
- **Dark Mode**: Elegant dark theme

### 🛠️ Tech Stack
- **Next.js 15.1.4** (stable, no dev indicator)
- **React 19** with TypeScript
- **TailwindCSS** for styling
- **Zustand** for state
- **Framer Motion** for animations
- **Lucide React** for icons

---

## 🏢 Organization-Specific Configuration

### Backend URL Setup

Each organization can point to its own backend instance:

1. **Create `.env.local` in each org's deployment**:
```bash
# For development
NEXT_PUBLIC_LILY_API_URL=http://localhost:3020

# For production (customize per org)
NEXT_PUBLIC_LILY_API_URL=https://lily-api.yourorg.com
NEXT_PUBLIC_TENANT_ID=your_org_name

# Disable Next.js dev indicator
NEXT_PUBLIC_DISABLE_DEV_OVERLAY=true
__NEXT_DISABLE_OVERLAY=1
```

2. **Update `lib/lily-api.ts` defaults**:
```typescript
// Default to your org's backend
const baseUrl = process.env.NEXT_PUBLIC_LILY_API_URL || 'https://lily-api.yourorg.com';
const tenantId = process.env.NEXT_PUBLIC_TENANT_ID || 'your_org_default';
```

---

## 📋 Deployment Checklist (Per Organization)

- [ ] Create GitHub repo: `YOUR_ORG/aurua-lily-ui`
- [ ] Push code from this template
- [ ] Create `.env.local` with org-specific backend URL
- [ ] Update `package.json` name: `"name": "@YOUR_ORG/aurua-lily-ui"`
- [ ] Deploy to Vercel/Netlify (optional):
  ```bash
  npm run build
  npm run start  # Production server
  ```
- [ ] Configure org-specific branding (colors, logo)
- [ ] Test all 7 view modes

---

## 🔗 Organizations to Deploy To

Add your organizations here:

1. **AuruaLily** ✅ (Base)
   - Repo: `AuruaLily/aurua-lily-ui`
   - Backend: `http://localhost:3020` (dev)
   - Status: Active

2. **[Org Name 2]**
   - Repo: `ORG2/aurua-lily-ui`
   - Backend: TBD
   - Status: Pending

3. **[Org Name 3]**
   - Repo: `ORG3/aurua-lily-ui`
   - Backend: TBD
   - Status: Pending

---

## 🤖 Automated Multi-Org Deploy

Use the included script:

```bash
# Edit deploy-to-orgs.sh with your organization names
./deploy-to-orgs.sh
```

This will:
1. Create repos in each org (if using GitHub CLI)
2. Add git remotes for each org
3. Push code to all orgs simultaneously

---

## 🎨 Per-Organization Branding

### Custom Colors (TailwindCSS)

Edit `tailwind.config.ts`:

```typescript
theme: {
  extend: {
    colors: {
      // Customize for your org
      primary: '#9333ea',      // Purple (default)
      secondary: '#ec4899',    // Pink (default)
      // Change to your org colors:
      // primary: '#your-color',
      // secondary: '#your-color',
    }
  }
}
```

### Custom Logo

Replace `public/logo.png` with your org's logo.

---

## 📱 Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

Access at: http://localhost:3000

---

## 🔧 Troubleshooting

### Next.js Dev Indicator Still Showing?
- Ensure `.env.local` is created with `NEXT_PUBLIC_DISABLE_DEV_OVERLAY=true`
- Hard refresh browser (Ctrl+Shift+R)
- Clear browser cache
- Close all browser windows and reopen

### Backend Not Connecting?
- Check `NEXT_PUBLIC_LILY_API_URL` in `.env.local`
- Ensure backend (aurua-hazel) is running on specified port
- Check CORS settings in backend
- Verify `X-Tenant-ID` header matches your backend config

### Build Errors?
- Clear Next.js cache: `rm -rf .next`
- Reinstall dependencies: `npm ci`
- Check Node.js version: `node -v` (need 18+)

---

## 📚 Documentation

- **API Client**: See `lib/lily-api.ts`
- **State Management**: See `lib/store.ts`
- **Components**: See `components/` directory
- **Backend Integration**: See `aurua-hazel/` repo

---

## 🚀 Production Deployment Options

### Option 1: Vercel (Recommended)
```bash
npm install -g vercel
vercel --prod
```

### Option 2: Netlify
```bash
npm run build
netlify deploy --prod --dir=.next
```

### Option 3: Docker
```dockerfile
# Dockerfile included - customize per org
docker build -t aurua-lily-ui .
docker run -p 3000:3000 aurua-lily-ui
```

### Option 4: Self-Hosted
```bash
npm run build
npm run start  # Runs on port 3000
```

---

## 🤝 Contributing

This is a company-wide shared UI. Changes should be:
1. Tested across all view modes
2. Compatible with all org deployments
3. Documented in this README

---

## 📄 License

Proprietary - AuruaLily Company-Wide

---

## 💜 Support

Questions? Contact: [Your Team/Email]

**Built with 💜 by the Lily team**
