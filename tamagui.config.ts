import { config } from '@tamagui/config/v3';
import { createTamagui } from 'tamagui';
import { createTokens } from '@tamagui/core';

const tokens = createTokens({
    ...config.tokens,
    color: {
        ...config.tokens.color,
        primary: '#09637E',
        secondary: '#088395',
        accent: '#7AB2B2',
        background: '#EBF4F6',
        primaryDark: '#074A5E',
        primaryLight: '#0A7694',
        white: '#FFFFFF',
        gray: '#95A5A6',
    },
});


const tamaguiConfig = createTamagui({
    ...config,
    tokens,
    themes: {
        light: {
            background: '#EBF4F6',
            color: '#09637E',
            primary: '#09637E',
            secondary: '#088395',
            accent: '#7AB2B2',
            backgroundHover: '#D8E8EA',
            backgroundPress: '#C5DBDE',
            backgroundFocus: '#D8E8EA',
            borderColor: '#7AB2B2',
            borderColorHover: '#088395',
            borderColorFocus: '#09637E',
            placeholderColor: '#95A5A6',
        },
    },
    animations: config.animations,
    fonts: config.fonts,
    media: config.media,
    shorthands: config.shorthands,
});

export type AppConfig = typeof tamaguiConfig;

declare module '@tamagui/core' {
    interface TamaguiCustomConfig extends AppConfig {}
}

export default tamaguiConfig;