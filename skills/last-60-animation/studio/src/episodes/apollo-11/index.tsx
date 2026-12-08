import { defineEpisode, Timeline } from '../../engine';
import timeline from './timeline.json';
import { shots } from './shots';

// Original seed episode: a compressed, labelled reconstruction of Apollo 11's final descent.
export const apollo11 = defineEpisode('Apollo11', {
  timeline: timeline as Timeline,
  shots,
  bg: '#02050A',
});
