# Blog Page Visibility Guide

This document provides instructions on how to hide and unhide the blog page in the portfolio website.

## How to Hide the Blog Page

The following changes were made to hide the blog page:

1. **Modified App.tsx to redirect blog routes to home page**
   - Changed the `/blog` and `/blog/:slug` routes to redirect to the home page
   - Added `Navigate` import from react-router-dom

2. **Removed blog link from header navigation**
   - Removed the 'Blog' entry from the navigation array in header.tsx

3. **Removed blog link from footer quick links**
   - Removed the 'Blog' entry from the quickLinks array in footer.tsx

## How to Unhide the Blog Page

To restore the blog page functionality and make it visible again, follow these steps:

### 1. Restore App.tsx Routes

Open `src/App.tsx` and replace the redirect routes with the original blog routes:

```tsx
// Find these lines:
<Route path="/blog" element={<Navigate to="/" replace />} />
<Route path="/blog/:slug" element={<Navigate to="/" replace />} />

// Replace with these original routes:
<Route path="/blog" element={<Blog />} />
<Route path="/blog/:slug" element={<BlogPost />} />
```

Make sure the `Blog` and `BlogPost` components are properly imported at the top of the file:

```tsx
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
```

If you removed the `Navigate` import and it's not used elsewhere, you can remove it:

```tsx
// Remove if not used elsewhere
import { Navigate } from 'react-router-dom';
```

### 2. Restore Header Navigation Link

Open `src/components/layout/header.tsx` and add the Blog entry back to the navigation array:

```tsx
// Find the navigation array and add the Blog entry:
const navigation = [
  { name: 'Home', href: '/', icon: HomeIcon },
  { name: 'About', href: '/about', icon: UserIcon },
  { name: 'Portfolio', href: '/portfolio', icon: FolderIcon },
  { name: 'Blog', href: '/blog', icon: DocumentTextIcon }, // Add this line
  { name: 'Services', href: '/services', icon: WrenchScrewdriverIcon },
  { name: 'Contact', href: '/contact', icon: EnvelopeIcon },
];
```

Make sure the `DocumentTextIcon` (or whatever icon was originally used) is properly imported at the top of the file if needed.

### 3. Restore Footer Quick Link

Open `src/components/layout/footer.tsx` and add the Blog entry back to the quickLinks array:

```tsx
// Find the quickLinks array and add the Blog entry:
const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Blog', href: '/blog' }, // Add this line
  { name: 'Services', href: '/services' },
  { name: 'Contact', href: '/contact' },
];
```

### 4. Verify Changes

After making these changes:

1. Restart the development server if it's not set to automatically reload
2. Check that the Blog link appears in both the header and footer navigation
3. Click on the Blog link to ensure it navigates to the blog page correctly
4. Test opening a blog post to ensure the individual post pages work

## Notes

- No files were deleted during the hiding process, only modified
- All blog content and functionality remains intact in the codebase
- These changes only affect the visibility and accessibility of the blog pages
- The blog data in `src/data/blogs.ts` was not modified