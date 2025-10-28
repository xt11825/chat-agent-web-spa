import { useState, useCallback, useRef, useEffect } from 'react';

import { useResize } from './useResize';

const screens = {
  xs: '360px',
  sm: '600px',
  md: '768px',
  lg: '1024px',
  lg2: '1100px',
  xl: '1280px',
  '2xl': '1360px',
  '3xl': '1440px',
  '4xl': '1660px',
  '5xl': '1920px',
};

type Screens = keyof typeof screens;

const handleUpdate = (breakpoint: Screens) => {
  const matchMediaResponse = window.matchMedia(
    `(min-width: ${screens[breakpoint]})`,
  );

  return matchMediaResponse.matches;
};

export const useBreakpoint = (breakpoint: Screens, ssr: boolean = true) => {
  const [isMatch, setIsMatch] = useState<boolean>(
    ssr
      ? typeof window !== 'undefined'
        ? handleUpdate(breakpoint)
        : false
      : false,
  );

  const checkSize = useCallback(() => {
    const value = screens[breakpoint];
    if (!value) {
      console.warn(`[useBreakpoint] Breakpoint "${breakpoint}" not found`);
      return;
    }

    setIsMatch(window.matchMedia(`(min-width: ${value})`).matches);
  }, [breakpoint]);

  const checkSizeRef = useRef(checkSize);
  checkSizeRef.current = checkSize;

  useEffect(() => {
    checkSizeRef.current();
  }, []);

  useResize(checkSizeRef.current);

  return isMatch;
};
