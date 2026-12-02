// NOTE: /authorize endpoint is processed in this app, so there's no routing
const OIDC_ROUTES = ["/token", "/userinfo", "/introspect", "/jwks.json"];

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  webpack: (config, { dev, isServer }) => {
    if (isServer) {
      config.externals.push({
        "utf-8-validate": "utf-8-validate",
        bufferutil: "bufferutil",
        "dd-trace": "dd-trace",
      });
      if (!dev) {
        // NOTE: enables server-side source maps for debugging
        config.devtool = "source-map";
      }
    }
    return config;
  },
  reactStrictMode: true,
  serverExternalPackages: ["next-logger", "pino", "winston"],

  async rewrites() {
    return [
      ...OIDC_ROUTES.map((route) => ({
        source: route,
        destination: "/oidc-route",
      })),
    ];
  },
  async redirects() {
    return [
      {
        source: "/",
        permanent: false,
        destination: "https://docs.world.org", // move to World ID docs
      },
    ];
  },
};

module.exports = nextConfig;
