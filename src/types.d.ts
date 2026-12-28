import type React from 'react';

declare module 'react' {
  // The site's CSS custom properties, set inline.
  interface CSSProperties {
    [property: `--${string}`]: string;
  }
}

// The page's elements React's types do not declare (custom elements…): their attributes are written as they are.
type OtherElement = {
  [attribute: string]: unknown;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
  style?: React.CSSProperties;
  dangerouslySetInnerHTML?: { __html: string };
};

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'next-route-announcer': OtherElement;
    }
  }
}
