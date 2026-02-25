module.exports = function (api) {
    api.cache(true);

    const plugins = [];

    // Tamagui plugin (if TAMAGUI_TARGET is set)
    if (process.env.TAMAGUI_TARGET) {
        plugins.push('@tamagui/babel-plugin');
    }

    // Reanimated MUST be last
    plugins.push('react-native-reanimated/plugin');

    return {
        presets: ['babel-preset-expo'],
        plugins,
    };
};