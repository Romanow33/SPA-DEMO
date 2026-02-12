# Single SPA Microfrontend Architecture - Template Demo

A modern **microfrontend template** built with **Vue 3**, **Vite**, and **Single SPA** framework. This project demonstrates a scalable approach to building large-scale web applications using module federation and independent microfrontends.

## 🏗️ Project Architecture

This monorepo contains three independent applications:

### **1. SPA-Host** (Main Container)
- **Role**: Shell application that orchestrates and renders microfrontends
- **Tech Stack**: Vue 3, Vue Router, Vite, Single SPA
- **Port**: 3000 (default)
- **Responsibility**: 
  - Dynamic import and registration of microfrontends
  - Route management and navigation
  - Environment variable configuration for MFE URLs
  - Global state and props propagation

### **2. SPA-Birthday** (Microfrontend)
- **Role**: Independent feature module displaying birthday/holiday information
- **Tech Stack**: Vue 3, Vite Plugin Single SPA, Axios
- **Port**: 9001 (served via http-server)
- **API**: Integrates with [Nager.Date API](https://date.nager.at)
- **Features**: 
  - Displays public holidays
  - Independently deployable
  - System.js compatible module format

### **3. SPA-Weather** (Microfrontend)
- **Role**: Independent feature module for weather data display
- **Tech Stack**: Vue 3, Vite Plugin Single SPA, Axios
- **Port**: 9002 (served via http-server)
- **API**: Integrates with [Open-Meteo Weather API](https://open-meteo.com)
- **Features**: 
  - Real-time weather information
  - Independently deployable
  - System.js compatible module format

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Setup Instructions

#### Step 1: Install Dependencies

```bash
# Birthday Microfrontend
cd spa-birthday
npm install

# Weather Microfrontend
cd ../spa-weather
npm install

# Host Application
cd ../spa-host
npm install
```

#### Step 2: Build Microfrontends

Each microfrontend must be built and served independently:

```bash
# Terminal 1 - Build and serve Birthday MFE
cd spa-birthday
npm run build
npx http-server dist -p 9001 --cors

# Terminal 2 - Build and serve Weather MFE
cd spa-weather
npm run build
npx http-server dist -p 9002 --cors
```

**Output:**
- Birthday MFE available at: `http://localhost:9001/main.js`
- Weather MFE available at: `http://localhost:9002/main.js`

#### Step 3: Configure Host Environment

Update `spa-host/.env` with the running microfrontend URLs:

```dotenv
# spa-host/.env
VITE_API_BIRTHDAY_URL='http://localhost:9001/main.js'
VITE_API_WEATHER_URL='http://localhost:9002/main.js'
```

#### Step 4: Run Host Application

```bash
# Terminal 3 - Start host
cd spa-host
npm run dev
```

**Host available at:** `http://localhost:5173`

## 📁 File Structure

```
spa-demo/
├── spa-host/                          # Container/Shell Application
│   ├── src/
│   │   ├── main.ts                   # Entry point with MFE registration
│   │   ├── App.vue
│   │   ├── router.ts                 # Vue Router configuration
│   │   └── spaFactory/
│   │       ├── mfeDictionary.ts      # MFE definitions (URLs, basePaths)
│   │       ├── mfeRegister.ts        # Single SPA registration logic
│   │       └── importMapFactory.ts   # System.js import map configuration
│   ├── vite.config.ts
│   ├── .env                          # Environment variables for MFE URLs
│   └── package.json
│
├── spa-birthday/                      # Microfrontend 1
│   ├── src/
│   │   ├── main.ts                   # Single SPA bootstrap entry
│   │   ├── App.vue
│   │   ├── API/
│   │   │   └── birthdayApi.ts        # API integration
│   │   └── components/
│   │       └── Dashboard.vue
│   ├── vite.config.ts                # Configured for System.js output
│   ├── .env                          # External API configuration
│   └── package.json
│
└── spa-weather/                       # Microfrontend 2
    ├── src/
    │   ├── main.ts                   # Single SPA bootstrap entry
    │   ├── App.vue
    │   ├── API/
    │   │   └── weatherApi.ts         # API integration
    │   └── components/
    │       └── Dashboard.vue
    ├── vite.config.ts                # Configured for System.js output
    ├── .env                          # External API configuration
    └── package.json
```

## 🔧 Technical Stack

| Aspect | Technology | Version |
|--------|-----------|---------|
| **Framework** | Vue.js | 3.5.25 |
| **Build Tool** | Vite | 7.3.1 |
| **Micro Frontend** | Single SPA | 6.0.3 |
| **Module System** | SystemJS | 6.15.1 |
| **Language** | TypeScript | 5.9.3 |
| **Module Format** | System.js (ESM) | - |
| **HTTP Server** | http-server | latest |

## 🔌 How It Works

### Module Registration Flow

1. **Host loads configuration** → Reads `mfeDictionary.ts` with MFE URLs from `.env`
2. **System.js setup** → Import map configured in `importMapFactory.ts`
3. **Dynamic registration** → `mfeRegister.ts` registers each MFE with Single SPA
4. **Route-based activation** → MFEs load when their route becomes active
5. **Independent rendering** → Each MFE renders in its designated container

### Communication Pattern

```
┌─────────────────────────────┐
│     SPA-HOST Container      │
│  (Vue Router + Single SPA)  │
└──────────┬──────────────────┘
           │
    ┌──────┴────────┐
    │               │
    ▼               ▼
┌─────────┐   ┌─────────┐
│Birthday │   │ Weather │
│  (MFE)  │   │ (MFE)   │
└─────────┘   └─────────┘
```

## 🌍 Environment Variables

### Host Configuration (`spa-host/.env`)
```dotenv
# URLs to built/deployed microfrontend entry points
VITE_API_BIRTHDAY_URL='http://localhost:9001/main.js'
VITE_API_WEATHER_URL='http://localhost:9002/main.js'
```

### MFE External APIs (`spa-birthday/.env` and `spa-weather/.env`)
```dotenv
# External API endpoints consumed by individual MFEs
VITE_API_BIRTHDAY_URL='https://date.nager.at/api/v3/publicholidays/2026'
VITE_API_WEATHER_URL='https://api.open-meteo.com/v1'
```

## 📦 Build & Deployment

### Production Build

```bash
# 1. Build each microfrontend
cd spa-birthday && npm run build
cd spa-weather && npm run build

# 2. Deploy dist folders to separate servers/CDN
# Birthday MFE → https://your-cdn.com/birthday/
# Weather MFE → https://your-cdn.com/weather/

# 3. Configure host .env with production URLs
cat > spa-host/.env << EOF
VITE_API_BIRTHDAY_URL='https://your-cdn.com/birthday/main.js'
VITE_API_WEATHER_URL='https://your-cdn.com/weather/main.js'
EOF

# 4. Build and deploy host
cd spa-host && npm run build
# Deploy dist folder to main server
```

## ✨ Key Features

- ✅ **Independent Deployment**: Each MFE can be deployed/updated independently
- ✅ **Isolated Dependencies**: Shared libraries can be deduped via import map
- ✅ **Route-Based Loading**: MFEs load only when needed
- ✅ **Type-Safe**: Full TypeScript support across all applications
- ✅ **CORS-Ready**: Pre-configured for cross-origin MFE loading
- ✅ **Dynamic Configuration**: Environment-based URL management
- ✅ **Production-Ready**: System.js module format for efficient loading

## 🧪 Development Tips

### Local Testing
```bash
# Test without modifying host .env (use localhost)
# Test with different port numbers for MFEs
npx http-server dist -p 9001 --cors

# Enable CORS for local development
--cors flag enables cross-origin requests
```

### Debugging
```bash
# Check MFE registration in browser console
System.get('@SPA-DEMO-WEATHER')
System.get('@SPA-DEMO-BIRTHDAY')

# Monitor route changes
app config.globalProperties.$route
```

## 📚 Resources & References

- [Single SPA Documentation](https://single-spa.js.org/)
- [Vite Plugin Single SPA](https://www.npmjs.com/package/vite-plugin-single-spa)
- [SystemJS Module Loader](https://github.com/systemjs/systemjs)
- [Module Federation Concepts](https://webpack.js.org/concepts/module-federation/)

## 🎓 Use Cases

This template is suitable for:
- **Large-scale applications** with multiple independent teams
- **Monorepo development** with separate deployment cycles
- **Micro-frontend SPA learning** and experimentation
- **Framework-independent development** (can be extended with React, Angular, etc.)


## 📄 License

MIT

---

**Created as a production-ready template for Single SPA microfrontend architectures.**
