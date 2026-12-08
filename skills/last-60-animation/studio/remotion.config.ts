import { Config } from '@remotion/cli/config';

// JPEG intermediates keep 1080x1920 cloud renders within modest runner memory while retaining high visual quality.
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
Config.setOverwriteOutput(true);
Config.setEntryPoint('src/index.ts');
