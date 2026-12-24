import Box, { type BoxProps } from '@mui/material/Box';

interface PictureProps {
  /** File name in public/images, without the width suffix. */
  name: string;
  alt: string;
  width: number;
  height: number;
  widths: number[];
  sizes: string;
  priority?: boolean;
  sx?: BoxProps['sx'];
}

/** Pre-sized WebP images: a static export has no image optimiser. */
export default function Picture({
  name,
  alt,
  width,
  height,
  widths,
  sizes,
  priority = false,
  sx,
}: PictureProps) {
  const src = (w: number) => `/images/${name}-${w}.webp`;
  return (
    <Box
      component='img'
      src={src(widths[widths.length - 1] ?? width)}
      srcSet={widths.map(w => `${src(w)} ${w}w`).join(', ')}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding='async'
      {...(priority && { fetchpriority: 'high' })}
      {...(sx && { sx })}
    />
  );
}
