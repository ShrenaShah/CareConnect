#!/bin/bash
# Build and prepare for deployment

echo "Building Frontend..."
cd Frontend
npm install
npm run build
cd ..

echo "Frontend build complete!"
echo "Backend is ready to serve the Frontend from /Frontend/dist"
echo ""
echo "Next steps for deployment:"
echo "1. Set all environment variables on your hosting platform"
echo "2. Push to your repository"
echo "3. Your hosting platform will run: npm start"
echo ""
echo "Environment variables needed:"
echo "- MONGO_URI"
echo "- JWT_SECRET"
echo "- CLOUDINARY_CLOUD_NAME"
echo "- CLOUDINARY_API_KEY"
echo "- CLOUDINARY_API_SECRET"
echo "- ALLOWED_ORIGINS (your production domain)"
echo "- NODE_ENV=production"
echo "- PORT (optional, defaults to 5000)"
