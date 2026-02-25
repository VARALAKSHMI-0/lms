# Production Deployment Checklist

## Pre-Deployment

### Code Quality
- [ ] All console.log statements removed
- [ ] No hardcoded API URLs
- [ ] No sensitive data in code
- [ ] All .env files listed in .gitignore
- [ ] Code has been tested locally
- [ ] No breaking console errors
- [ ] All features working as expected

### Testing
- [ ] User authentication tested
- [ ] All user roles tested (Admin, Instructor, Student, ContentCreator)
- [ ] Course creation and enrollment working
- [ ] Assignment submission working
- [ ] Progress tracking working
- [ ] Admin dashboard functional
- [ ] Responsive design tested on mobile
- [ ] Cross-browser testing (Chrome, Firefox, Safari)

### Security
- [ ] JWT secret is strong (32+ characters)
- [ ] MongoDB password is strong
- [ ] No API keys in code
- [ ] CORS properly configured
- [ ] HTTPS enabled in production
- [ ] Input validation implemented
- [ ] SQL injection protection verified
- [ ] XSS protection verified

### Documentation
- [ ] README.md updated
- [ ] API documentation complete
- [ ] Database schema documented
- [ ] Deployment steps documented
- [ ] Environment variables documented
- [ ] Troubleshooting guide created

## MongoDB Atlas Setup

- [ ] Account created on MongoDB Atlas
- [ ] Free tier cluster created
- [ ] Database user created with strong password
- [ ] IP whitelist configured (allow 0.0.0.0/0 for initial testing)
- [ ] Connection string copied
- [ ] Test connection successful
- [ ] Backup enabled (even on free tier)
- [ ] Monitoring configured

## Backend Deployment (Render.com)

### Preparation
- [ ] Code pushed to GitHub
- [ ] server/.env.example exists with all variables
- [ ] package.json has correct start script
- [ ] server.js is entry point
- [ ] All dependencies listed in package.json

### Render Configuration
- [ ] Render account created
- [ ] GitHub repository connected
- [ ] Web Service created
- [ ] Build command set: `npm install`
- [ ] Start command set: `node server.js`
- [ ] Environment variables configured:
  - [ ] MONGODB_URI
  - [ ] JWT_SECRET (generate new for production)
  - [ ] NODE_ENV=production
  - [ ] FRONTEND_URL (update after frontend deployed)
  - [ ] PORT=5000

### Deployment
- [ ] Initial deployment successful
- [ ] Build logs reviewed
- [ ] No build errors
- [ ] Service is running
- [ ] Health check endpoint responds
- [ ] Backend URL copied

### Post-Deployment Backend Testing
- [ ] POST /api/auth/register works
- [ ] POST /api/auth/login works
- [ ] GET /api/auth/me works (with token)
- [ ] GET /api/admin/dashboard-stats works (as admin)
- [ ] CORS headers present in response
- [ ] Error handling working

## Frontend Deployment (Vercel)

### Preparation
- [ ] Code pushed to GitHub
- [ ] client/.env.example exists
- [ ] package.json configured
- [ ] Build script tested locally: `npm run build`
- [ ] Build folder clean and ready
- [ ] No build warnings or errors

### Vercel Configuration
- [ ] Vercel account created
- [ ] GitHub repository connected
- [ ] Project imported
- [ ] Framework preset: React
- [ ] Build command: `npm run build`
- [ ] Output directory: `build`
- [ ] Install command: `npm install`
- [ ] Environment variables configured:
  - [ ] REACT_APP_API_URL (backend URL from Render)

### Deployment
- [ ] Initial deployment successful
- [ ] Build logs reviewed
- [ ] No build errors
- [ ] Site is live
- [ ] Vercel URL copied

### Post-Deployment Frontend Testing
- [ ] Homepage loads
- [ ] Navigation works
- [ ] Login page accessible
- [ ] Registration works
- [ ] Can login with demo credentials
- [ ] Protected routes redirect properly
- [ ] API calls reach correct backend
- [ ] Notifications display properly
- [ ] Responsive on mobile (test with DevTools)

## Integration Testing

- [ ] Frontend connects to backend
- [ ] Authentication flow end-to-end works
- [ ] Student can browse and enroll in courses
- [ ] Instructor can create and manage courses
- [ ] Admin can approve courses and manage users
- [ ] Assignment submission and grading works
- [ ] Progress tracking updates correctly
- [ ] Database operations persist correctly

## Performance & Optimization

- [ ] Frontend bundle size acceptable
- [ ] Page load time < 3 seconds
- [ ] Images optimized
- [ ] No memory leaks in console
- [ ] API response times acceptable
- [ ] Database queries optimized
- [ ] No broken links
- [ ] All assets loading correctly

## Monitoring & Logging

### Render Dashboard
- [ ] Logs accessible
- [ ] Errors/warnings reviewed
- [ ] Performance metrics visible
- [ ] Automatic backups configured

### Vercel Dashboard
- [ ] Deployment history visible
- [ ] Analytics enabled
- [ ] Error tracking configured
- [ ] Performance metrics visible

### Database (MongoDB Atlas)
- [ ] Metrics dashboard accessible
- [ ] Backups scheduled
- [ ] Alerts configured
- [ ] Usage within free tier limits

## DNS & Domain (Optional)

- [ ] Custom domain purchased (if needed)
- [ ] DNS records configured
- [ ] SSL certificate installed
- [ ] Domain points to services
- [ ] HTTPS enforced

## Final Verification

### Frontend
- [ ] All pages load correctly
- [ ] All buttons functional
- [ ] Forms submit properly
- [ ] Error messages display
- [ ] Loading states visible
- [ ] Responsive design works

### Backend
- [ ] All endpoints accessible
- [ ] Proper error responses
- [ ] Status codes correct
- [ ] CORS working
- [ ] Rate limiting working (if implemented)

### Database
- [ ] Data persists
- [ ] Queries efficient
- [ ] Backups available
- [ ] No connection timeouts

### Security
- [ ] Tokens not exposed in frontend
- [ ] Sensitive data not logged
- [ ] HTTPS in use
- [ ] CORS properly restricted
- [ ] Input validation working

## Documentation Updates

- [ ] README reflects production URLs
- [ ] API documentation updated
- [ ] Deployment instructions clear
- [ ] Troubleshooting guide relevant
- [ ] Environment variables documented
- [ ] Database schema documented
- [ ] Role-based access documented

## Team Communication

- [ ] Team notified of deployment
- [ ] Access credentials shared securely
- [ ] Documentation shared
- [ ] Support contact established
- [ ] Monitoring process communicated

## Post-Deployment Maintenance

### Day 1
- [ ] Monitor logs for errors
- [ ] Check database size
- [ ] Verify backups running
- [ ] Test all critical features
- [ ] Collect user feedback

### Week 1
- [ ] Monitor performance metrics
- [ ] Check error rates
- [ ] Review user analytics
- [ ] Verify backups completed
- [ ] Plan any necessary updates

### Ongoing
- [ ] Weekly log review
- [ ] Monthly security updates
- [ ] Quarterly dependency updates
- [ ] Regular backup verification
- [ ] Performance optimization

## Troubleshooting During Deployment

### If Backend Won't Deploy
1. Check Node.js version compatibility
2. Verify package.json syntax
3. Check for missing dependencies
4. Review build logs in Render
5. Ensure all files are committed

### If Frontend Won't Deploy
1. Check React version compatibility
2. Verify build command works locally
3. Check for TypeScript errors
4. Review build logs in Vercel
5. Ensure all dependencies installed

### If API Connection Fails
1. Verify REACT_APP_API_URL is correct
2. Check backend URL is accessible
3. Verify CORS configuration
4. Check network tab for 404s
5. Ensure backend is running

### If Database Connection Fails
1. Verify MongoDB URI is correct
2. Check username/password
3. Verify IP whitelist in Atlas
4. Check network connectivity
5. Review connection logs

## Rollback Plan

If something goes wrong in production:

### Frontend Rollback
1. In Vercel dashboard
2. Go to Deployments
3. Find previous working deployment
4. Click three dots → Promote to Production

### Backend Rollback
1. In Render dashboard
2. Go to Deployments
3. Select previous working deployment
4. Restart service

### Database Rollback
1. In MongoDB Atlas
2. Go to Backup section
3. Restore from backup
4. Verify data integrity

## Success Criteria

✅ All items checked above
✅ No critical errors in logs
✅ All features working as designed
✅ Performance metrics acceptable
✅ Team can access and use system
✅ Monitoring in place
✅ Documentation complete
✅ Backup strategy confirmed

---

## Deployment Complete! 🎉

Your LMS is now live in production. Monitor the dashboards and be ready to respond to any issues.

For more information, see:
- `README.md` - Complete documentation
- `server/README.md` - Backend guide
- `client/README.md` - Frontend guide
