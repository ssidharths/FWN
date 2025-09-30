/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    // The @dyad-sh/nextjs-webpack-component-tagger plugin is being removed
    // as it conflicts with react-three-fiber's custom rendering pipeline.
    // This plugin is primarily for Dyad's development tooling and is not
    // essential for the application's functionality.
    return config;
  },
  // Removed @supabase/auth-ui-react and @supabase/auth-ui-shared from transpilePackages
  transpilePackages: ['react-map-gl', 'mapbox-gl'],
};

export default nextConfig;