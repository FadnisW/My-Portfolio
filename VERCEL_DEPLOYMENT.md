# Vercel Deployment Guide

This document provides instructions for deploying this portfolio website to Vercel.

## Prerequisites

1. A Vercel account (sign up at [vercel.com](https://vercel.com))
2. Git repository with your project code

## Environment Variables

Before deploying, you need to set up the following environment variables in your Vercel project settings:

```
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID_CONTACT=your_contact_template_id
VITE_EMAILJS_TEMPLATE_ID_NEWSLETTER=your_newsletter_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Replace the placeholder values with your actual EmailJS credentials.

## Deployment Steps

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Log in to your Vercel account
3. Click "New Project"
4. Import your Git repository
5. Configure the project:
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
6. Add the environment variables mentioned above
7. Click "Deploy"

## Vercel Configuration

The project includes a `vercel.json` file that configures the deployment with the following settings:

- Build output directory: `dist`
- Routing configuration for SPA (Single Page Application)

## Troubleshooting

If you encounter any issues during deployment:

1. Check the Vercel deployment logs for errors
2. Verify that all environment variables are correctly set
3. Ensure your build process completes successfully locally before deploying

## Local Testing

Before deploying, you can test the production build locally:

```bash
npm run build
```

This will create a `dist` directory with the production-ready files.