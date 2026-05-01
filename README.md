# My Gallery - Pixel Art Portfolio

![App Preview](https://imgix.cosmicjs.com/52a000c0-45b9-11f1-a3ff-65bbafb72c6d-autopilot-photo-1438761681033-6461ffad8d80-1777679768261.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A retro pixel art-themed photography portfolio built with Next.js 16 and [Cosmic](https://www.cosmicjs.com).

## Features

- 🎮 Pixel art retro design with Press Start 2P and VT323 fonts
- 🖼️ Photo collections with detailed views
- 📸 Individual photo galleries
- 👤 About page
- ⭐ Client testimonials
- 📱 Fully responsive
- ⚡ Server-side rendered with Next.js 16

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69f53d52c27d356ff500374d&clone_repository=69f53e39c27d356ff500378b)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a photography portfolio with photo galleries, collections, an about section, and client testimonials.
> 
> User instructions: qUERO FAZER PIXEL ART"

### Code Generation Prompt

> Build a Next.js application for a creative portfolio called "My Gallery". The content is managed in Cosmic CMS with the following object types: collections, photos, about, testimonials. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
> 
> User instructions: qUERO FAZER PIXEL ART

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Cosmic SDK** - Content management
- **Press Start 2P & VT323** - Pixel art fonts

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A Cosmic account with the bucket set up

### Installation

```bash
bun install
```

Set up your environment variables and run:

```bash
bun run dev
```

## Cosmic SDK Examples

```typescript
// Fetch all collections
const { objects: collections } = await cosmic.objects
  .find({ type: 'collections' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch photos in a collection
const { objects: photos } = await cosmic.objects
  .find({ type: 'photos', 'metadata.collection': collectionId })
  .depth(1)
```

## Cosmic CMS Integration

This app uses 4 content types from Cosmic: Collections, Photos, About, and Testimonials with relationships between photos and collections.

## Deployment Options

- **Vercel** (recommended for Next.js)
- **Netlify**

Set environment variables `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` in your hosting platform.
<!-- README_END -->