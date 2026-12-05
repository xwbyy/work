import { Config } from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
// Enables reliable headless WebGL / Three.js rendering even without hardware GPU
Config.setChromiumOpenGlRenderer('swangle');
