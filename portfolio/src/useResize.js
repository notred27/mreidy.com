import{ useLayoutEffect, useState } from 'react';

function useResize() {
  const [windowDim, setWindowDim] = useState([0, 0]);

  useLayoutEffect(() => {
    function updateSize() {
        setWindowDim([window.innerWidth, window.innerHeight]);
    }
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);
  return windowDim;
}

export default useResize;