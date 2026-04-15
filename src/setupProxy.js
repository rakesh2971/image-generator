const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  app.use(
    '/nvidia-api',
    createProxyMiddleware({
      target: 'https://ai.api.nvidia.com',
      changeOrigin: true,
      pathRewrite: {
        '^/nvidia-api': '', // Strips the /nvidia-api prefix when forwarding
      },
      logLevel: 'debug' // Gives us logs in the terminal
    })
  );
};
