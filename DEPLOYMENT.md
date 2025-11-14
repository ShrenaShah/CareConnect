# CareConnect Deployment Guide

## Environment Variables Required

### Backend (.env)
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
PORT=5000
NODE_ENV=production
ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
```

### Frontend (.env.production)
```
VITE_API_URL=https://yourdomain.com/api
```

## Deployment Steps

### Option 1: Heroku
1. Install Heroku CLI
2. `heroku login`
3. `heroku create your-app-name`
4. Set environment variables:
   ```
   heroku config:set MONGO_URI=your_mongodb_uri
   heroku config:set JWT_SECRET=your_secret
   heroku config:set CLOUDINARY_CLOUD_NAME=your_name
   heroku config:set CLOUDINARY_API_KEY=your_key
   heroku config:set CLOUDINARY_API_SECRET=your_secret
   heroku config:set ALLOWED_ORIGINS=https://yourdomain.com
   ```
5. `git push heroku main`

### Option 2: Render
1. Create account on render.com
2. Connect GitHub repository
3. Create new Web Service
4. Set environment variables in dashboard
5. Deploy

### Option 3: Railway/Fly.io
Similar process - connect repo, set env vars, deploy

## Security Checklist
- [ ] .env files are in .gitignore
- [ ] All secrets moved to environment variables
- [ ] JWT_SECRET is strong and unique
- [ ] ALLOWED_ORIGINS is restricted to your domain
- [ ] MongoDB has IP whitelist enabled
- [ ] HTTPS enabled on domain
- [ ] Cloudinary credentials are secure

## Post-Deployment
1. Test API endpoints
2. Verify CORS is working
3. Check MongoDB connection
4. Test file uploads to Cloudinary
5. Verify JWT authentication
