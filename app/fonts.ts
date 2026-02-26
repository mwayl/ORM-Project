// app/fonts.ts
import localFont from 'next/font/local';

export const formaDJR = localFont({
  src: [
    {
      path: './fonts/FormaDJRMicro-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/FormaDJRMicro-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: './fonts/FormaDJRMicro-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-forma-djr',
  display: 'swap',
});