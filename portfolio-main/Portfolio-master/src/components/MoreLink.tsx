import Link from '@mui/material/Link';
import NextLink from 'next/link';

export default function MoreLink({
  href,
  children,
}: {
  href: string;
  children: string;
}) {
  return (
    <Link
      component={NextLink}
      href={href}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        minHeight: 44,
        justifySelf: 'start',
      }}
    >
      {children}
    </Link>
  );
}
