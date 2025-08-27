module.exports = {
  webpack: {
    configure: (config) => {
      // Настройки для исключения файлов .cjs
      const fileLoaderRule = config.module.rules.find(
        (rule) => rule.type === "asset/resource",
      );
      if (fileLoaderRule) {
        fileLoaderRule.exclude.push(/\.cjs$/);
      }
      return config;
    },
  },
};
