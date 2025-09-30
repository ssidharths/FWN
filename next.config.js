/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    // The @dyad-sh/nextjs-webpack-component-tagger plugin is being removed
    // as it conflicts with react-three-fiber's custom rendering pipeline.
    // This plugin is primarily for Dyad's development tooling and is not
    // essential for the application's functionality.
    return config;
  },
  // Add this to ensure react-map-gl and mapbox-gl are treated as client-side modules
  transpilePackages: ['react-map-gl', 'mapbox-gl', '@supabase/auth-ui-react', '@supabase/auth-ui-shared'],
};

export default nextConfig;