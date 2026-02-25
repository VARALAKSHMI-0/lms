# Frontend Setup and Deployment Guide

## Local Development

### Prerequisites
- Node.js v14+
- npm/yarn

### Installation

```bash
# Navigate to client directory
cd client

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env with your backend API URL
```

### Environment Variables (.env)

```
REACT_APP_API_URL=http://localhost:5000/api
```

For production:
```
REACT_APP_API_URL=https://your-backend-url.onrender.com/api
```

### Running the Development Server

```bash
npm start
```

Opens on `http://localhost:3000`

### Build for Production

```bash
npm run build
```

Creates optimized production build in `build/` folder

## Deployment on Vercel

### Step-by-Step Guide

#### 1. Prepare Repository

```bash
# Ensure .env.example exists
# Ensure package.json is correct
# Commit all changes
git push origin main
```

#### 2. Create Vercel Account

1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub account
3. Authorize Vercel to access repositories

#### 3. Import Project

1. Click "Add New..." → "Project"
2. Select GitHub repository
3. Configure:
   - **Project Name**: lms-frontend
   - **Framework**: React
   - **Root Directory**: ./client (if monorepo)
   - **Build Command**: `npm run build`
   - **Install Command**: `npm install`
   - **Output Directory**: `build`

#### 4. Set Environment Variables

1. Go to "Settings" → "Environment Variables"
2. Add:
   ```
   REACT_APP_API_URL=https://your-backend-url.onrender.com/api
   ```
3. Apply to Production environment

#### 5. Deploy

1. Click "Deploy"
2. Wait for build completion
3. Get your Vercel URL (e.g., https://lms-frontend-xxxx.vercel.app)

### Update Backend URL

After backend is deployed on Render:

1. Update Vercel environment variable:
   ```
   REACT_APP_API_URL=https://lms-backend-xxxx.onrender.com/api
   ```
2. Trigger redeploy from Vercel dashboard

## Alternative Deployment Options

### Netlify

1. Go to [netlify.com](https://netlify.com)
2. Connect GitHub repo
3. Build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `build`
4. Add environment variables
5. Deploy

### Firebase Hosting

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize project
firebase init hosting

# Build and deploy
npm run build
firebase deploy
```

### AWS Amplify

1. Go to AWS Amplify Console
2. Connect GitHub repo
3. Configure build settings
4. Deploy

## Docker Deployment

### Dockerfile

```dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### nginx.conf

```nginx
server {
    listen 80;
    location / {
        root /usr/share/nginx/html;
        index index.html index.htm;
        try_files $uri $uri/ /index.html;
    }
}
```

### Build and Deploy

```bash
# Build image
docker build -t lms-frontend:1.0 .

# Run locally
docker run -p 80:80 lms-frontend:1.0

# Push to registry
docker tag lms-frontend:1.0 username/lms-frontend:1.0
docker push username/lms-frontend:1.0
```

## Performance Optimization

### Build Optimization

```bash
# Analyze bundle size
npm install --save-dev webpack-bundle-analyzer

# See build stats
npm run build -- --stats
```

### Code Splitting

Already configured with React Router. Routes are lazy loaded.

### Image Optimization

```javascript
// Use optimized image hosting or CDN
// Compress images before upload
// Use webp format where possible
```

### Caching Strategy

Vercel automatically handles:
- Static file caching
- Service workers
- Browser caching headers

## Continuous Deployment

### Automatic Deployments

Vercel automatically deploys on:
- Push to main branch
- Pull request (preview deployment)
- Manual trigger from dashboard

### Preview Deployments

Every PR gets a unique preview URL:
- Share with team for testing
- Auto-deleted when PR closes

## Monitoring

### Vercel Analytics

1. Go to Vercel dashboard
2. Check "Analytics" tab
3. Monitor:
   - Page load times
   - Core Web Vitals
   - Errors
   - Traffic patterns

### Error Tracking

Add error tracking service:

```bash
npm install @sentry/react
```

## Troubleshooting

### Build Failures

1. Check build logs in Vercel dashboard
2. Verify Node version compatibility
3. Test locally: `npm run build`
4. Check for circular dependencies

### Environment Variables Not Loading

1. Verify variable names start with `REACT_APP_`
2. Restart build after adding variables
3. Check for typos in variable names

### API Connection Issues

1. Verify `REACT_APP_API_URL` is correct
2. Check backend is running and accessible
3. Check CORS configuration in backend
4. Verify firewall rules

### 404 on Page Refresh

React Router SPA issue. Solved by:
- Vercel automatically configured with `_redirects`
- All routes redirect to index.html

## Security Best Practices

1. ✅ Never commit `.env.local`
2. ✅ Use environment variables for API URLs
3. ✅ Store tokens in localStorage (or sessionStorage for better security)
4. ✅ Never commit sensitive data
5. ✅ Use HTTPS only in production
6. ✅ Configure CORS properly
7. ✅ Validate all user input
8. ✅ Use Security headers

### Add Security Headers

Create `vercel.json`:
```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "SAMEORIGIN" },
        { "key": "X-XSS-Protection", "value": "1; mode=block" }
      ]
    }
  ]
}
```

## Customization

### Update Branding

1. Change site title in `public/index.html`
2. Update favicon
3. Update logo in components
4. Update colors in `tailwind.config.js`

### Add Custom Domain

In Vercel:
1. Go to "Settings" → "Domains"
2. Add custom domain
3. Update DNS records
4. Wait for verification

## API Integration Testing

### Test Connection

In browser console:
```javascript
// Test API connection
fetch('https://your-backend-url/api/health')
  .then(r => r.json())
  .then(d => console.log(d))
```

### Test Authentication

```javascript
// Test login
fetch('https://your-backend-url/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'admin@lms.com',
    password: 'Admin@123'
  })
}).then(r => r.json()).then(d => console.log(d))
```

## Production Checklist

- [ ] Update all environment variables
- [ ] Test all user roles locally
- [ ] Verify API endpoints
- [ ] Test authentication flow
- [ ] Check responsive design
- [ ] Test on multiple browsers
- [ ] Verify error handling
- [ ] Check loading states
- [ ] Test CORS
- [ ] Monitor performance
- [ ] Set up error tracking
- [ ] Configure analytics
- [ ] Set up logging
- [ ] Document deployment process

## Rollback

### Revert to Previous Deployment

In Vercel dashboard:
1. Go to "Deployments"
2. Find previous deployment
3. Click three dots
4. Select "Promote to Production"

## Logs and Debugging

### Vercel Logs

Access in Vercel dashboard:
- Function logs
- Build logs
- Runtime logs

### Browser DevTools

1. Open DevTools (F12)
2. Check Console for errors
3. Check Network tab for API calls
4. Check Application tab for storage

---

**Next Step**: Ensure backend is deployed and update environment variables
