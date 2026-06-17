# Lily UI 💜

**Your Intelligent AI Assistant with Personality & Heart**

Complete multi-view frontend for the Lily AI platform, designed for company-wide deployment across multiple GitHub organizations.

---

## ✨ Features

### 🎨 7 Different UI Modes
- **Fullscreen** - Desktop web application
- **Left Sidebar** - Navigation panel style
- **Right Sidebar** - VS Code extension style
- **Bottom Panel** - Discord/Slack style
- **Mobile View** - Touch-optimized responsive design
- **Widget** - Embeddable component
- **Electron** - Desktop app (coming soon)

### 🚀 Smart Architecture
- **Adaptive State Management** - Zustand for reactive UI
- **Beautiful Animations** - Framer Motion transitions
- **Multi-Organization Ready** - Deploy to unlimited orgs
- **Theme Customization** - Per-org branding support
- **Feature Flags** - Enable/disable views per organization
- **Real-time Chat** - Powered by aurua-hazel backend

---

## 🏢 Multi-Organization Deployment

This UI is built to be deployed across **all your GitHub organizations**. See [DEPLOYMENT.md](DEPLOYMENT.md) for complete multi-org deployment guide.

### Quick Deploy

```bash
# 1. Copy to your organization
git remote add YOUR_ORG git@github.com:YOUR_ORG/aurua-lily-ui.git
git push YOUR_ORG master

# 2. Configure for your org
cp .env.template .env.local
# Edit .env.local with your org settings

# 3. Customize branding (optional)
# Edit lib/org-config.ts
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm, yarn, or pnpm
- Backend service ([aurua-hazel](../aurua-hazel)) running

### Installation

```bash
# Install dependencies
npm install

# Copy environment template
cp .env.template .env.local

# Edit .env.local with your configuration
code .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
aurua-lily-ui/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Main page with view mode selector
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── chat-container.tsx    # Main chat UI
│   ├── chat-message.tsx      # Message bubbles
│   ├── chat-input.tsx        # Input field
│   ├── fullscreen-view.tsx   # Fullscreen mode
│   ├── sidebar-left.tsx      # Left sidebar
│   ├── sidebar-right.tsx     # Right sidebar
│   ├── sidebar-bottom.tsx    # Bottom panel
│   └── dev-indicator-remover.tsx  # Removes Next.js indicator
├── lib/                   # Utilities & logic
│   ├── store.ts          # Zustand state management
│   ├── lily-api.ts       # API client for backend
│   ├── org-config.ts     # Organization configurations
│   └── utils.ts          # Helper functions
├── public/               # Static assets
├── .env.template         # Environment variables template
├── .env.local           # Your configuration (create this)
├── deploy-to-orgs.ps1   # Multi-org deployment script
├── DEPLOYMENT.md        # Full deployment guide
└── package.json         # Dependencies
```

---

## ⚙️ Configuration

### Environment Variables

Copy `.env.template` to `.env.local` and customize:

```bash
# Your organization name
NEXT_PUBLIC_ORG_NAME=auruaLily

# Backend API URL
NEXT_PUBLIC_LILY_API_URL=http://localhost:3020

# Tenant ID
NEXT_PUBLIC_TENANT_ID=lily_development
```

### Organization Customization

Edit `lib/org-config.ts` to add your organization:

```typescript
yourOrgName: {
  name: 'yourOrgName',
  displayName: 'Your Organization',
  backendUrl: 'https://lily-api.yourorg.com',
  tenantId: 'your_tenant',
  theme: {
    primaryColor: '#9333ea',
    secondaryColor: '#ec4899',
  },
  features: {
    enableFullscreen: true,
    enableLeftSidebar: true,
    // ... customize features
  },
}
```

---

## 🎨 Tech Stack

- **[Next.js 15.1.4](https://nextjs.org/)** - React framework
- **[React 19](https://react.dev/)** - UI library
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety
- **[TailwindCSS](https://tailwindcss.com/)** - Styling
- **[Zustand](https://github.com/pmndrs/zustand)** - State management
- **[Framer Motion](https://www.framer.com/motion/)** - Animations
- **[Lucide React](https://lucide.dev/)** - Icons

---

## 🛠️ Development

### Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm run start

# Lint code
npm run lint

# Type check
npx tsc --noEmit
```

### Development Tips

1. **Hot Reload**: Changes auto-reload in dev mode
2. **View Modes**: Use the selector in top-left to test different UIs
3. **Backend**: Ensure aurua-hazel is running on port 3020
4. **API Testing**: Check browser console for API logs

---

## 🚀 Production Deployment

### Option 1: Vercel (Recommended)

```bash
npm install -g vercel
vercel --prod
```

### Option 2: Docker

```bash
docker build -t aurua-lily-ui .
docker run -p 3000:3000 aurua-lily-ui
```

### Option 3: Self-Hosted

```bash
npm run build
npm run start  # Runs on port 3000
```

---

## 🔗 Backend Integration

This UI connects to the [aurua-hazel](../aurua-hazel) backend service.

### Required Backend Endpoints
- `POST /api/chat` - Send messages
- `POST /api/memory/store` - Store conversation history
- `GET /api/memory/retrieve` - Retrieve context

### Connection Settings
Set in `.env.local`:
```bash
NEXT_PUBLIC_LILY_API_URL=http://localhost:3020
NEXT_PUBLIC_TENANT_ID=your_tenant_id
```

---

## 🧪 Testing

```bash
# Run type checks
npm run type-check

# Test API connection
curl http://localhost:3020/health

# Test all view modes
# Use the view mode selector in the app
```

---

## 📚 Documentation

- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Multi-organization deployment guide
- **[lib/org-config.ts](lib/org-config.ts)** - Organization configuration examples
- **[.env.template](.env.template)** - Environment variable documentation

---

## 🤝 Contributing

This is a company-wide shared UI. Please ensure:
1. ✅ Changes work across all 7 view modes
2. ✅ Configuration remains org-agnostic
3. ✅ No hard-coded organization-specific values
4. ✅ Documentation is updated

---

## 🐛 Troubleshooting

### Next.js Dev Indicator Still Showing?
```bash
# Ensure .env.local has:
NEXT_PUBLIC_DISABLE_DEV_OVERLAY=true
__NEXT_DISABLE_OVERLAY=1

# Hard refresh browser
Ctrl+Shift+R (Windows/Linux)
Cmd+Shift+R (Mac)
```

### Backend Connection Failed?
```bash
# Check backend is running
curl http://localhost:3020/health

# Verify .env.local has correct URL
cat .env.local | grep LILY_API_URL

# Check CORS settings in backend
```

### Build Errors?
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules
npm install

# Check Node version
node -v  # Should be 18+
```

---

## 📄 License

Proprietary - AuruaLily Company-Wide

---

## 💜 Support

Built with love by the Lily team.

For questions or issues, contact your organization's Lily administrator.

---

**Happy chatting with Lily! 💜✨**

