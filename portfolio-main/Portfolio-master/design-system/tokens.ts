/**
 * Design tokens. The palette is sampled from the portrait: `sky` is the exact
 * colour at the top of the photo, so the hero photo and the page read as one
 * scene. Change `sky` only together with the photo.
 */
export const tokens = {
  colors: {
    sky: '#e8f1f8',
    haze: '#d3d8ea',
    foliage: '#434857',
    ink: '#171b26',
    ultramarine: '#2436c7',
    ultramarineDark: '#18258f',
    honey: '#f5b82e',
    white: '#ffffff',
  },
  /** Width axis values of the Archivo variable font. */
  width: { normal: '100%', wide: '118%' },
  radius: { control: 6, media: 10 },
  layout: { maxWidth: 1160, measure: '62ch' },
} as const;
