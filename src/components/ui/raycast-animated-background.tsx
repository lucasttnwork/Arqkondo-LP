import { useState, useEffect } from 'react'
import UnicornScene from 'unicornstudio-react'

export const useWindowSize = () => {
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0,
  })

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    window.addEventListener('resize', handleResize)

    // Call handler right away so state gets updated with initial window size
    handleResize()

    // Remove event listener on cleanup
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return windowSize
}

export const RaycastAnimatedBackground = () => {
  const { width, height } = useWindowSize()

  return (
    <div 
      className="absolute inset-0 w-full h-full"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          filter: 'hue-rotate(180deg) saturate(0.3) brightness(1.2)',
          width: '100%',
          height: '100%',
          position: 'relative',
          transform: 'translateZ(0)',
          willChange: 'auto',
        }}
      >
        <UnicornScene
          production={true}
          projectId="cbmTT38A0CcuYxeiyj5H"
          width={width}
          height={height}
        />
      </div>
    </div>
  )
}

