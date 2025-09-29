 import { defineHosting } from '@aws-amplify/backend';

export const hosting = defineHosting({
  // The entry point for our React app is the 'dist' folder,
  // which is the default for Vite builds.
  // You can explicitly set it like this:
  entrypoint: 'dist',

  // Custom rules allow you to set up redirects and rewrites.
  // This is crucial for Single Page Applications (SPAs) that use client-side routing.
  customRules: [
    {
      // This rule ensures that any request that doesn't match an existing file
      // (like an image, css file, etc.) is redirected to index.html.
      // This allows React Router to handle the route.
      source: '</^[^.]+$|\.(?!(css|gif|ico|jpg|js|png|txt|svg|woff|woff2|ttf|map|json)$)([^.]+$)/>',
      target: '/index.html',
      status: '200-rewrite', // A 200 status code with a rewrite
    },
  ],
});