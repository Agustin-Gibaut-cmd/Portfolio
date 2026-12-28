import React, { useEffect, useState } from 'react'
import { LoaderContainerStyles } from './LoaderStyles'

const Loader = ({ onComplete }) => {
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setIsLeaving(true), 1700);
    const doneTimer = setTimeout(() => onComplete?.(), 2250);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <>
      <style>{`
        @keyframes spinClockwise {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes spinCounter {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }

        .loader-orbit-wrap {
          position: relative;
          width: 72px;
          height: 72px;
        }

        .loader-ring-outer {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          border: 2px solid transparent;
          border-top-color: #f1f5f9;
          border-right-color: #f1f5f9;
          animation: spinClockwise 1.1s linear infinite;
        }

        .loader-ring-inner {
          position: absolute;
          inset: 14px;
          border-radius: 50%;
          border: 2px solid transparent;
          border-bottom-color: #94a3b8;
          border-left-color: #94a3b8;
          animation: spinCounter 0.85s linear infinite;
        }
      `}</style>

      <LoaderContainerStyles
        $isLeaving={isLeaving}
        role="status"
        aria-label="Cargando"
        style={{ backgroundColor: '#101318' }}
      >
        <div className="loader-orbit-wrap">
          <div className="loader-ring-outer" />
          <div className="loader-ring-inner" />
        </div>
      </LoaderContainerStyles>
    </>
  )
}

export default Loader