# FAHIS Deployment Guide

This guide covers deployment options and configurations for the FAHIS application.

## 🚀 Deployment Options

### 1. Static Hosting (Recommended)

Since FAHIS is a React SPA, it can be deployed to any static hosting service:

#### Netlify
```bash
# Build the app
npm run build

# Deploy to Netlify (using Netlify CLI)
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

#### Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

#### GitHub Pages
```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts
"deploy": "gh-pages -d dist"

# Deploy
npm run build
npm run deploy
```

### 2. Docker Deployment

#### Dockerfile
```dockerfile
# Build stage
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### nginx.conf
```nginx
events {
    worker_connections 1024;
}

http {
    include /etc/nginx/mime.types;
    default_type application/octet-stream;

    server {
        listen 80;
        server_name localhost;
        root /usr/share/nginx/html;
        index index.html;

        # Handle client-side routing
        location / {
            try_files $uri $uri/ /index.html;
        }

        # Security headers
        add_header X-Frame-Options DENY;
        add_header X-Content-Type-Options nosniff;
        add_header X-XSS-Protection "1; mode=block";
        add_header Strict-Transport-Security "max-age=31536000; includeSubDomains";
    }
}
```

#### Docker Commands
```bash
# Build image
docker build -t fahis-app .

# Run container
docker run -p 80:80 fahis-app
```

### 3. AWS S3 + CloudFront

```bash
# Build the app
npm run build

# Sync to S3 bucket
aws s3 sync dist/ s3://your-bucket-name --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
```

## 🔧 Environment Configuration

### Environment Variables

Create environment files for different stages:

#### .env.development
```env
VITE_APP_ENV=development
VITE_API_URL=http://localhost:3000/api
VITE_ENABLE_ANALYTICS=false
```

#### .env.production
```env
VITE_APP_ENV=production
VITE_API_URL=https://api.fahis.com
VITE_ENABLE_ANALYTICS=true
```

### Build Configuration

#### vite.config.ts
```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          animations: ['framer-motion'],
          icons: ['lucide-react']
        }
      }
    }
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
```

## 🔒 Security Considerations

### Content Security Policy (CSP)

Add to your HTML head or server configuration:

```html
<meta http-equiv="Content-Security-Policy" content="
  default-src 'self';
  script-src 'self' 'unsafe-inline';
  style-src 'self' 'unsafe-inline';
  img-src 'self' data: https:;
  media-src 'self' blob:;
  connect-src 'self' https:;
  font-src 'self';
">
```

### HTTPS Configuration

Always serve FAHIS over HTTPS in production:

```nginx
server {
    listen 443 ssl http2;
    ssl_certificate /path/to/certificate.crt;
    ssl_certificate_key /path/to/private.key;
    
    # SSL configuration
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers ECDHE-RSA-AES256-GCM-SHA512:DHE-RSA-AES256-GCM-SHA512;
    ssl_prefer_server_ciphers off;
}
```

## 📊 Monitoring & Analytics

### Performance Monitoring

```typescript
// Add to main.tsx
if (import.meta.env.PROD) {
  // Initialize performance monitoring
  import('./utils/performance').then(({ initPerformanceMonitoring }) => {
    initPerformanceMonitoring();
  });
}
```

### Error Tracking

```typescript
// utils/errorTracking.ts
export const initErrorTracking = () => {
  window.addEventListener('error', (event) => {
    // Send error to monitoring service
    console.error('Global error:', event.error);
  });

  window.addEventListener('unhandledrejection', (event) => {
    // Send promise rejection to monitoring service
    console.error('Unhandled promise rejection:', event.reason);
  });
};
```

## 🚀 CI/CD Pipeline

### GitHub Actions Deployment

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v4
    
    - name: Setup Node.js
      uses: actions/setup-node@v4
      with:
        node-version: '18'
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Build application
      run: npm run build
      env:
        VITE_APP_ENV: production
    
    - name: Deploy to S3
      run: aws s3 sync dist/ s3://${{ secrets.S3_BUCKET }} --delete
      env:
        AWS_ACCESS_KEY_ID: ${{ secrets.AWS_ACCESS_KEY_ID }}
        AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
    
    - name: Invalidate CloudFront
      run: aws cloudfront create-invalidation --distribution-id ${{ secrets.CLOUDFRONT_DISTRIBUTION_ID }} --paths "/*"
```

## 🔍 Health Checks

### Application Health Check

```typescript
// utils/healthCheck.ts
export const performHealthCheck = async () => {
  const checks = {
    camera: await checkCameraAccess(),
    storage: checkLocalStorage(),
    network: await checkNetworkConnectivity(),
    performance: checkPerformanceMetrics()
  };
  
  return checks;
};
```

### Monitoring Endpoints

```typescript
// Add health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    version: process.env.npm_package_version
  });
});
```

## 📱 Mobile Deployment Considerations

### PWA Configuration

```json
// public/manifest.json
{
  "name": "FAHIS - Medical Screening",
  "short_name": "FAHIS",
  "description": "Medical self-screening application",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#ec4899",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

### Service Worker

```typescript
// public/sw.js
const CACHE_NAME = 'fahis-v1';
const urlsToCache = [
  '/',
  '/static/js/bundle.js',
  '/static/css/main.css'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});
```

## 🔄 Rollback Strategy

### Blue-Green Deployment

1. Deploy to staging environment
2. Run automated tests
3. Switch traffic to new version
4. Monitor for issues
5. Rollback if necessary

### Version Management

```bash
# Tag releases
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin v1.0.0

# Rollback to previous version
git checkout v0.9.0
npm run build
# Deploy previous version
```

## 📋 Pre-Deployment Checklist

- [ ] All tests passing
- [ ] Security scan completed
- [ ] Performance benchmarks met
- [ ] Accessibility audit passed
- [ ] Cross-browser testing completed
- [ ] Mobile responsiveness verified
- [ ] Arabic/English translations verified
- [ ] Camera functionality tested
- [ ] Error handling tested
- [ ] Analytics configured
- [ ] Monitoring setup
- [ ] Backup strategy in place
- [ ] Rollback plan documented

---

For additional deployment support, contact the DevOps team or create an issue in the repository.