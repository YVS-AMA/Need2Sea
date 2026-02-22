module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
module.exports = {
    presets: ['module:metro-react-native-babel-preset'],
    plugins: [
        [
            '@tamagui/babel-plugin',
            {
                components: ['tamagui'],
                config: './tamagui.config.ts',
                logTimings: true,
            },
        ],
        ['transform-inline-environment-variables'],
      ['@babel/plugin-proposal-decorators', { legacy: true }]
    ],
}

  };
};