import React, { useState } from 'react'

interface MediaFrameProps {
  image: string
  video?: string
  alt: string
  className?: string
  imgClassName?: string
  ambient?: 'slow' | 'subtle' | 'none'
  priority?: boolean
}

/**
 * Renders a seamless looping Flow video when available at `video` (auto-detected cleanly),
 * and smoothly falls back to the high-resolution architectural image with subtle Ken Burns
 * motion if the video clip hasn't been added yet.
 */
export const MediaFrame: React.FC<MediaFrameProps> = ({
  image,
  video,
  alt,
  className = '',
  imgClassName = '',
  ambient = 'slow',
  priority = false,
}) => {
  const [videoReady, setVideoReady] = useState(false)
  const [videoFailed, setVideoFailed] = useState(false)

  const ambientClass =
    ambient === 'slow'
      ? 'animate-ken-burns'
      : ambient === 'subtle'
      ? 'animate-ken-burns-subtle'
      : ''

  return (
    <div className={`relative overflow-hidden bg-[#EAEAEA] ${className}`}>
      <img
        src={image}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={`w-full h-full object-cover transition-opacity duration-700 ${
          videoReady && !videoFailed ? 'opacity-0' : 'opacity-100'
        } ${ambientClass} ${imgClassName}`}
      />
      {video && !videoFailed && (
        <video
          src={video}
          poster={image}
          autoPlay
          loop
          muted
          playsInline
          preload={priority ? 'auto' : 'metadata'}
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoFailed(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}
    </div>
  )
}
