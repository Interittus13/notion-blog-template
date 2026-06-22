'use client'

import React, { Fragment, useState, useRef, useEffect, useCallback } from 'react'
import Image from 'next/image'
import ImageGuard from './ImageGuard'
import { Dialog, Transition } from '@headlessui/react'

interface ImageLightboxProps {
  isOpen: boolean
  onClose: () => void
  src: string
  alt: string
}

export default function ImageLightbox({ isOpen, onClose, src, alt }: ImageLightboxProps) {
  // State for scale, translation, and dismissal
  const [scale, setScale] = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [opacity, setOpacity] = useState(1)

  // Refs for gesture tracking
  const containerRef = useRef<HTMLDivElement>(null)
  const isInteracting = useRef(false)
  const startDistance = useRef(0)
  const startScale = useRef(1)
  const lastPos = useRef({ x: 0, y: 0 })
  const lastTapTime = useRef(0)
  const isSwipingToDismiss = useRef(false)

  // Reset state on close
  useEffect(() => {
    if (!isOpen) {
      setScale(1)
      setOffset({ x: 0, y: 0 })
      setOpacity(1)
      isSwipingToDismiss.current = false
    }
  }, [isOpen])

  const handleStart = (e: React.MouseEvent | React.TouchEvent) => {
    isInteracting.current = true
    const touches = 'touches' in e ? e.touches : null
    
    if (touches && touches.length === 2) {
      // Pinch start
      const dist = Math.hypot(
        touches[0].clientX - touches[1].clientX,
        touches[0].clientY - touches[1].clientY
      )
      startDistance.current = dist
      startScale.current = scale
    } else {
      // Single touch / Mouse start
      const clientX = touches ? touches[0].clientX : (e as React.MouseEvent).clientX
      const clientY = touches ? touches[0].clientY : (e as React.MouseEvent).clientY
      lastPos.current = { x: clientX, y: clientY }
      
      // Check for double tap
      const now = Date.now()
      if (now - lastTapTime.current < 300 && scale === 1) {
        setScale(3)
        lastTapTime.current = 0 // Reset
      } else if (now - lastTapTime.current < 300 && scale > 1) {
        setScale(1)
        setOffset({ x: 0, y: 0 })
        lastTapTime.current = 0
      } else {
        lastTapTime.current = now
      }
    }
  }

  const handleMove = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (!isInteracting.current) return
    const touches = 'touches' in e ? e.touches : null

    if (touches && touches.length === 2) {
      // Pinch Move
      const dist = Math.hypot(
        touches[0].clientX - touches[1].clientX,
        touches[0].clientY - touches[1].clientY
      )
      const ratio = dist / startDistance.current
      const newScale = Math.max(1, Math.min(startScale.current * ratio, 5))
      setScale(newScale)
      if (newScale === 1) setOffset({ x: 0, y: 0 })
    } else {
      // Pan / Swipe move
      const clientX = touches ? touches[0].clientX : (e as React.MouseEvent).clientX
      const clientY = touches ? touches[0].clientY : (e as React.MouseEvent).clientY
      
      const deltaX = clientX - lastPos.current.x
      const deltaY = clientY - lastPos.current.y
      
      if (scale === 1) {
        // Swipe to dismiss logic
        if (Math.abs(deltaY) > 10 || isSwipingToDismiss.current) {
          isSwipingToDismiss.current = true
          const newOffsetY = offset.y + deltaY
          setOffset(prev => ({ ...prev, y: newOffsetY }))
          
          // Calculate opacity based on distance
          const distance = Math.abs(newOffsetY)
          const newOpacity = Math.max(0, 1 - distance / 400)
          setOpacity(newOpacity)
        }
      } else {
        // Normal Panning
        setOffset(prev => ({
          x: prev.x + deltaX,
          y: prev.y + deltaY
        }))
      }
      
      lastPos.current = { x: clientX, y: clientY }
    }
  }, [scale, offset.y])

  const handleEnd = () => {
    isInteracting.current = false
    
    if (isSwipingToDismiss.current) {
      if (Math.abs(offset.y) > 150) {
        onClose()
      } else {
        // Snap back
        setOffset({ x: 0, y: 0 })
        setOpacity(1)
      }
      isSwipingToDismiss.current = false
    }
  }

  return (
    <Transition.Root show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-[100]" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div 
            className="fixed inset-0 bg-zinc-950 transition-opacity" 
            style={{ opacity: opacity * 0.98 }}
          />
        </Transition.Child>

        <div className="fixed inset-0 z-10 overflow-hidden">
          <div 
            className="flex min-h-full items-center justify-center p-0 text-center touch-none select-none"
            onMouseDown={handleStart}
            onMouseMove={handleMove}
            onMouseUp={handleEnd}
            onMouseLeave={handleEnd}
            onTouchStart={handleStart}
            onTouchMove={handleMove}
            onTouchEnd={handleEnd}
          >
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="relative flex items-center justify-center transform bg-transparent transition-all w-full h-full">
                {/* Close Button - Only when not zoomed/swiping */}
                {scale === 1 && offset.y === 0 && (
                  <div className="absolute top-6 right-6 z-[110]">
                    <button
                      type="button"
                      className="rounded-full bg-white/10 p-3 text-white hover:bg-white/20 transition-all active:scale-95 focus:outline-none backdrop-blur-md"
                      onClick={(e) => {
                        e.stopPropagation()
                        onClose()
                      }}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="h-6 w-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                )}
                
                <div 
                  className="relative flex items-center justify-center"
                  style={{
                    transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
                    transition: isInteracting.current ? 'none' : 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease',
                    opacity: opacity
                  }}
                >
                  <ImageGuard 
                    showInteractionLayer={false} 
                    showWatermark={false}
                    className="w-auto h-auto rounded-sm shadow-2xl"
                  >
                    <Image
                      src={src}
                      alt={alt}
                      width={1920}
                      height={1080}
                      className="w-auto h-auto max-w-[95vw] max-h-[95vh] object-contain pointer-events-none"
                      unoptimized 
                      priority
                    />
                  </ImageGuard>
                </div>

                {/* Help hint for mobile - only in base state */}
                {scale === 1 && offset.y === 0 && (
                  <div className="absolute bottom-6 left-0 right-0 text-center pointer-events-none">
                    <p className="text-[0.6rem] font-black uppercase tracking-[0.3em] text-white/10">
                      Pinch to zoom • Swipe up/down to close
                    </p>
                  </div>
                )}
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition.Root>
  )
}
