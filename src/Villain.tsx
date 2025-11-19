import { useRef, useState, useEffect } from 'react'

interface Villain {
  name: string
  title: string
  image: string
  video?: string
}

export default function Villain () {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [showAll, setShowAll] = useState(false)
  const [showVideo, setShowVideo] = useState(false)
  const [currentVideo, setCurrentVideo] = useState('')
  const [isSecondRow, setIsSecondRow] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const handleMouseEnter = (videoPath: string, index: number) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current)
    }
    setShowVideo(true)
    setCurrentVideo(videoPath)
    setIsSecondRow(false)
    setHoveredIndex(index)
  }

  const handleSecondRowMouseEnter = (videoPath: string, index: number) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current)
    }
    setShowVideo(true)
    setCurrentVideo(videoPath)
    setIsSecondRow(true)
    setHoveredIndex(index + 100)
  }

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setShowVideo(false)
      setCurrentVideo('')
      setIsSecondRow(false)
      setHoveredIndex(null)
    }, 100)
  }

  useEffect(() => {
    if (videoRef.current && currentVideo) {
      videoRef.current.load()
      videoRef.current.play()
    }
  }, [currentVideo])

  useEffect(() => {
    const handleScroll = () => {
      if (!headingRef.current) return
      const rect = headingRef.current.getBoundingClientRect()
      const headingTop = rect.top - 400
      const windowHeight = window.innerHeight
      const progress = Math.max(
        0,
        Math.min(1, (windowHeight - headingTop) / windowHeight)
      )
      setScrollProgress(progress)
    }
    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // First row villains after Jalasur
  const firstRowVillains: Villain[] = [
    {
      name: 'Jalasur',
      title: 'Keeper of the Abyss',
      image: '/villainew.png',
      video: '/Blue flames.mp4'
    },
    {
      name: 'Pralaysur',
      title: 'Earth’s Wrath',
      image: '/villainew.png',
      video: '/White flames.mp4'
    },
    {
      name: 'Jwalasur',
      title: 'The Fire Tyrant',
      image: '/villainew.png',
      video: '/green (Stitched Clip).mp4'
    }
  ]

  // Second row (showAll)
  const secondRowVillains: Villain[] = [
    {
      name: 'Vayusur',
      title: 'The Tempest',
      image: '/villainew.png',
      video: '/pink.mp4'
    },
    {
      name: 'Vatasur',
      title: 'Spirit of Aether',
      image: '/villainew.png',
      video: '/red.mp4'
    },
    {
      name: 'Yakshini',
      title: 'The Sister of Chaos',
      image: '/villainew.png',
      video: '/purple.mp4'
    },
    {
      name: 'Andhkasur',
      title: 'The Asura King',
      image: '/villainew.png',
      video: '/brown.mp4'
    }
  ]

  return (
    <section
      style={{
        fontFamily: `"Helvetica Neue", Helvetica, Arial, sans-serif`
      }}
      className={`w-full bg-black text-white -mt-28 md:-mt-44 2xl:-mt-96 z-30 pt-24 md:pt-64 relative ${
        showAll
          ? 'min-h-[220vh] md:min-h-[260vh]'
          : 'min-h-[80vh] md:min-h-[90vh]'
      } overflow-hidden`}
    >
      {/* Animated Left Grass */}
      <img
        src='/animatedleftgrass.svg'
        alt=''
        className='top-[8%] md:top-[8%] left-0 md:left-32'
        aria-hidden
        style={{
          position: 'absolute',
          transform: `translateY(-50%) translateX(${-scrollProgress * 100}%)`,
          transition: 'transform 0.6s ease-out',
          height: '60vh',
          zIndex: 50,
          pointerEvents: 'none'
        }}
      />

      {/* Animated Right Grass */}
      <img
        src='/animatedrightgrass.svg'
        alt=''
        className='top-[8%] md:top-[8%] right-0 md:right-32'
        aria-hidden
        style={{
          position: 'absolute',
          transform: `translateY(-50%) translateX(${scrollProgress * 100}%)`,
          transition: 'transform 0.6s ease-out',
          height: '60vh',
          zIndex: 50,
          pointerEvents: 'none'
        }}
      />

      {/* Decorative background title */}
      <h1
        ref={headingRef}
        className='absolute top-[10px] left-1/2 -translate-x-1/2 w-full text-center text-[45px] md:text-[120px] lg:text-[150px] xl:text-[200px] text-[#FFFFFF] font-[Instrument Sans] font-semibold tracking-wide select-none pb-6 sm:pb-0'
        style={{ lineHeight: 1 }}
      >
        The Cursed
      </h1>

      <div className='max-w-7xl mx-auto px-4 md:px-8'>
        {/* Header Row */}
        <div className='flex items-center justify-between flex-wrap gap-2 translate-x-[10px] -translate-y-[10px]'>
          <h3 className='text-lg md:text-3xl font-bold text-white'>
            Currently Trending Games
          </h3>
          <button
            aria-label={showAll ? 'Show less' : 'See all'}
            className='relative w-32 h-10 flex items-center justify-center bg-transparent border-0'
            onClick={() => setShowAll(prev => !prev)}
          >
            <img
              src='/seeall.svg'
              alt='See all'
              className='w-[250px] h-[250px] object-contain'
            />
            <span className='absolute text-black font-semibold text-xs md:text-base'>
              {showAll ? 'SHOW LESS' : 'SEE ALL'}
            </span>
          </button>
        </div>

        {/* Villains Grid */}
        <div className='mt-6 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-4 gap-6 sm:gap-8 relative translate-x-[10px] translate-y-[1px] '>
          {/* 1️⃣ Jalasur (UNCHANGED - NOT BLURRED) */}
          <div
            className='relative flex flex-col items-center justify-end bg-transparent '
            onMouseEnter={() => handleMouseEnter('/firenewvillain.mp4', -1)}
            onMouseLeave={handleMouseLeave}
          >
            {/* Left SVG Decoration */}
            <div className='absolute left-0 w-[80px] md:w-[160px] select-none pointer-events-none  z-20  translate-x-[30px] translate-y-[-50px] md:translate-y-[10px] mt-32'>
              <img
                src='/villainimage.svg'
                alt='Villain left'
                aria-hidden='true'
                className='w-full object-contain'
              />
            </div>

            {/* Background + Name */}
            <div className='hidden md:block absolute right-1/2 w-[220px] mx-auto select-none pointer-events-none translate-x-[90px] translate-y-[50px] '>
              <img
                src='/villain background.png'
                alt='Villain background'
                aria-hidden='true'
                className='w-full object-contain'
              />
              <div className='mt-4 text-center'>
                <span className='inline-block font-bold text-base sm:text-lg md:text-xl text-white md:translate-x-[20px]'>
                  Mayasur
                </span>
                <br />
                <span className='inline-block text-gray-400 text-xs sm:text-sm md:text-base md:translate-x-[20px]'>
                  The Deceiver
                </span>
              </div>
            </div>

            {/* Mobile version */}
            <div className='block md:hidden flex-col items-center'>
              <img
                src='/villain background.png'
                alt='Villain background'
                className='w-[80%] object-contain'
              />
              <span className='font-bold text-base sm:text-lg text-white mt-4'>
                Jalasur
              </span>
              <span className='text-gray-400 text-xs sm:text-sm'>
                Keeper of the Abyss
              </span>
            </div>
          </div>

          {/* 2️⃣ Mayasur, Pralaysur, Jwalasur (WITH BLURRED ANIMATION) */}
          {firstRowVillains.map((villain, i) => (
            <div
              key={i}
              className='group flex flex-col items-center relative bg-black/30 rounded-xl shadow-lg overflow-visible'
              onMouseEnter={() =>
                handleMouseEnter(villain.video || '/default-video.mp4', i)
              }
              onMouseLeave={handleMouseLeave}
            >
              <div
                className='relative w-full flex justify-center items-center '
                style={{ minHeight: '120px' }}
              >
                {/* Villain Image */}
                <div
                  className={`relative w-[90%] mt-20 p-[3px] rounded-xl ${
                    hoveredIndex === i
                      ? `glow-${
                          villain.video?.includes('Blue')
                            ? 'blue'
                            : villain.video?.includes('White')
                            ? 'white'
                            : 'green'
                        }`
                      : 'animate-fire-border'
                  }`}
                >
                  <img
                    src={villain.image}
                    alt={villain.name || 'Villain'}
                    className='w-full rounded-xl object-contain cursor-pointer bg-black'
                  />
                </div>

                {/* Lock overlay (shifted slightly down) */}
                <div className='absolute inset-0 flex items-center justify-center'>
                  <img
                    src='/lock.svg'
                    alt='center lock'
                    className='hover:animate-shake w-[40%] pointer-events-auto z-20 md:translate-x-0 sm:translate-x-0 translate-x-0 translate-y-10 md:translate-y-12'
                  />
                </div>

                {/* Hover notification image (moved down slightly) */}
                <img
                  src='/notification.png'
                  alt='Notification'
                  className='absolute top-[10px] md:top-[6px] w-[120px] md:w-[220px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30'
                />
              </div>

              {/* Villain Name - WITH BLURRED ANIMATION */}
              <span className='font-bold text-base sm:text-lg md:text-xl text-white mt-6 text-center z-30 animate-pulse-blur'>
                {villain.name}
              </span>
              <span className='text-gray-400 text-xs sm:text-sm md:text-base text-center z-30 animate-pulse-blur'>
                {villain.title}
              </span>
            </div>
          ))}
        </div>

        {/* Second row of villains if showAll */}
        {showAll && (
          <div className='mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 sm:gap-10 translate-x-[10px] translate-y-[30px]'>
            {secondRowVillains.map((villain, i) => (
              <div
                key={i}
                className='group flex flex-col items-center relative bg-black/30 rounded-xl shadow-lg overflow-visible'
                onMouseEnter={() =>
                  handleSecondRowMouseEnter(
                    villain.video || '/default-video.mp4',
                    i
                  )
                }
                onMouseLeave={handleMouseLeave}
              >
                <div
                  className='relative w-full flex justify-center'
                  style={{ minHeight: '10px' }}
                >
                  <div
                    className={`relative w-[90%] mt-20 p-[3px] rounded-xl ${
                      hoveredIndex === i + 100
                        ? `glow-${
                            villain.video?.includes('pink')
                              ? 'pink'
                              : villain.video?.includes('red')
                              ? 'red'
                              : villain.video?.includes('purple')
                              ? 'purple'
                              : 'brown'
                          }`
                        : 'animate-fire-border'
                    }`}
                  >
                    <img
                      src='/villainew.png'
                      alt={villain.name}
                      className='w-full rounded-xl object-contain cursor-pointer bg-black'
                    />
                  </div>
                  {/* Lock overlay (shifted slightly down) */}
                  <div className='absolute inset-0 flex items-center justify-center translate-y-10'>
                    <img
                      src='/lock.svg'
                      alt='center lock'
                      className='hover:animate-shake w-[40%] pointer-events-auto z-20'
                    />
                  </div>
                  <img
                    src='/notification.png'
                    alt='Notification'
                    className='absolute top-[10px] md:top-[6px] w-[120px] md:w-[220px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30'
                  />
                </div>
                {/* Villain Name - WITH BLURRED ANIMATION */}
                <span className='font-bold text-base sm:text-lg md:text-xl text-white mt-6 text-center animate-pulse-blur'>
                  {villain.name}
                </span>
                <span className='text-gray-400 text-xs sm:text-sm md:text-base text-center animate-pulse-blur'>
                  {villain.title}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom grass decoration */}
      <img
        src='/villinGrass2.png'
        alt='Villain grass'
        className='relative left-1/2 -translate-x-1/2 w-[130vw] md:-mb-24 max-w-none object-cover mt-12'
      />

      {/* Background Video Overlay */}
      {showVideo && (
        <div
          className={`absolute inset-0 -z-10 transition-opacity duration-300 ease-in-out p-4 rounded-xl ${
            currentVideo.includes('firenewvillain')
              ? 'video-glow-orange'
              : currentVideo.includes('Blue')
              ? 'video-glow-blue'
              : currentVideo.includes('White')
              ? 'video-glow-white'
              : currentVideo.includes('green')
              ? 'video-glow-green'
              : currentVideo.includes('pink')
              ? 'video-glow-pink'
              : currentVideo.includes('red')
              ? 'video-glow-red'
              : currentVideo.includes('purple')
              ? 'video-glow-purple'
              : currentVideo.includes('brown')
              ? 'video-glow-brown'
              : ''
          }`}
        >
          <video
            ref={videoRef}
            key={currentVideo}
            autoPlay
            loop
            muted
            playsInline
            className={`w-full h-full object-cover transform rounded-xl ${
              isSecondRow ? 'translate-y-0 md:translate-y-96' : 'translate-y-0'
            }`}
          >
            <source src={`${currentVideo}?t=${Date.now()}`} type='video/mp4' />
          </video>
        </div>
      )}

      {/* Add custom CSS for animations */}
      <style>{`
  @keyframes pulse-blur {
    0%, 100% {
      filter: blur(3px);
      opacity: 0.7;
    }
    50% {
      filter: blur(6px);
      opacity: 0.4;
    }
  }
  .animate-pulse-blur {
    animation: pulse-blur 2s ease-in-out infinite;
  }
  
  @keyframes fire-flow {
    0% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
    100% {
      background-position: 0% 50%;
    }
  }
  .animate-fire-border {
    background: linear-gradient(90deg, #ff4500, #ff8c00, #ffd700, #ff6347, #ff4500, #ff8c00);
    background-size: 200% 200%;
    animation: fire-flow 3s linear infinite;
  }
  
  @keyframes electric-flow {
    0% { background-position: 0% 0%; }
    100% { background-position: 200% 200%; }
  }
  
  .glow-blue { 
    background: linear-gradient(90deg, transparent 0%, transparent 40%, #00f3ff 50%, #00f3ff 60%, transparent 70%, transparent 100%);
    background-size: 200% 200%;
    animation: electric-flow 1.5s linear infinite;
    box-shadow: 0 0 15px #00f3ff, inset 0 0 15px #00f3ff;
  }
  .glow-white { 
    background: linear-gradient(90deg, transparent 0%, transparent 40%, #ffffff 50%, #ffffff 60%, transparent 70%, transparent 100%);
    background-size: 200% 200%;
    animation: electric-flow 1.5s linear infinite;
    box-shadow: 0 0 15px #ffffff, inset 0 0 15px #ffffff;
  }
  .glow-green { 
    background: linear-gradient(90deg, transparent 0%, transparent 40%, #00ff00 50%, #00ff00 60%, transparent 70%, transparent 100%);
    background-size: 200% 200%;
    animation: electric-flow 1.5s linear infinite;
    box-shadow: 0 0 15px #00ff00, inset 0 0 15px #00ff00;
  }
  .glow-pink { 
    background: linear-gradient(90deg, transparent 0%, transparent 40%, #ff1493 50%, #ff1493 60%, transparent 70%, transparent 100%);
    background-size: 200% 200%;
    animation: electric-flow 1.5s linear infinite;
    box-shadow: 0 0 15px #ff1493, inset 0 0 15px #ff1493;
  }
  .glow-red { 
    background: linear-gradient(90deg, transparent 0%, transparent 40%, #ff0000 50%, #ff0000 60%, transparent 70%, transparent 100%);
    background-size: 200% 200%;
    animation: electric-flow 1.5s linear infinite;
    box-shadow: 0 0 15px #ff0000, inset 0 0 15px #ff0000;
  }
  .glow-purple { 
    background: linear-gradient(90deg, transparent 0%, transparent 40%, #9400d3 50%, #9400d3 60%, transparent 70%, transparent 100%);
    background-size: 200% 200%;
    animation: electric-flow 1.5s linear infinite;
    box-shadow: 0 0 15px #9400d3, inset 0 0 15px #9400d3;
  }
  .glow-brown { 
    background: linear-gradient(90deg, transparent 0%, transparent 40%, #8b4513 50%, #8b4513 60%, transparent 70%, transparent 100%);
    background-size: 200% 200%;
    animation: electric-flow 1.5s linear infinite;
    box-shadow: 0 0 15px #8b4513, inset 0 0 15px #8b4513;
  }
  
  .video-glow-orange { 
    box-shadow: 0 0 20px #ff6600, 0 0 40px #ff6600, 0 0 60px #ff6600;
    animation: electric-flow 1.5s linear infinite;
  }
  .video-glow-blue { 
    box-shadow: 0 0 20px #00f3ff, 0 0 40px #00f3ff, 0 0 60px #00f3ff;
    animation: electric-flow 1.5s linear infinite;
  }
  .video-glow-white { 
    box-shadow: 0 0 20px #ffffff, 0 0 40px #ffffff, 0 0 60px #ffffff;
    animation: electric-flow 1.5s linear infinite;
  }
  .video-glow-green { 
    box-shadow: 0 0 20px #00ff00, 0 0 40px #00ff00, 0 0 60px #00ff00;
    animation: electric-flow 1.5s linear infinite;
  }
  .video-glow-pink { 
    box-shadow: 0 0 20px #ff1493, 0 0 40px #ff1493, 0 0 60px #ff1493;
    animation: electric-flow 1.5s linear infinite;
  }
  .video-glow-red { 
    box-shadow: 0 0 20px #ff0000, 0 0 40px #ff0000, 0 0 60px #ff0000;
    animation: electric-flow 1.5s linear infinite;
  }
  .video-glow-purple { 
    box-shadow: 0 0 20px #9400d3, 0 0 40px #9400d3, 0 0 60px #9400d3;
    animation: electric-flow 1.5s linear infinite;
  }
  .video-glow-brown { 
    box-shadow: 0 0 20px #8b4513, 0 0 40px #8b4513, 0 0 60px #8b4513;
    animation: electric-flow 1.5s linear infinite;
  }
`}</style>
    </section>
  )
}
