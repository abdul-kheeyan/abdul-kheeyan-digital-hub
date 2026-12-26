import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

// Adapted from Skiper UI's Skiper 39 crowd canvas; artwork by OpenPeeps.
export function CrowdCanvas({ src, rows = 15, cols = 7, maxPeeps }) {
  const canvasRef = useRef(null)
  const population = maxPeeps ?? rows * cols

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')

    if (!canvas || !context) return undefined

    const image = new Image()
    const stage = { width: 0, height: 0 }
    const allPeeps = []
    const availablePeeps = []
    const crowd = []
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const easeIn = gsap.parseEase('power2.in')
    let disposed = false
    let initialized = false
    let visible = !('IntersectionObserver' in window)

    const randomRange = (min, max) => min + Math.random() * (max - min)
    const removeRandom = (items) => items.splice(Math.floor(Math.random() * items.length), 1)[0]

    function createPeeps() {
      const cellWidth = image.naturalWidth / rows
      const cellHeight = image.naturalHeight / cols
      const scale = Math.min(0.62, canvas.clientHeight / (cellHeight * 1.65))
      const mobilePopulation = window.matchMedia('(max-width: 520px)').matches
        ? Math.min(population, 12)
        : population
      const count = Math.min(rows * cols, Math.max(1, Math.floor(mobilePopulation)))
      const stride = (rows * cols) / count

      for (let index = 0; index < count; index += 1) {
        const spriteIndex = Math.floor(index * stride)
        allPeeps.push({
          image,
          rect: [
            (spriteIndex % rows) * cellWidth,
            Math.floor(spriteIndex / rows) * cellHeight,
            cellWidth,
            cellHeight,
          ],
          width: cellWidth * scale,
          height: cellHeight * scale,
          x: 0,
          y: 0,
          anchorY: 0,
          scaleX: 1,
          walk: null,
        })
      }
    }

    function render() {
      if (disposed || !stage.width || !stage.height) return

      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      context.clearRect(0, 0, stage.width, stage.height)

      crowd.forEach((peep) => {
        context.save()
        context.translate(peep.x, peep.y)
        context.scale(peep.scaleX, 1)
        context.drawImage(
          peep.image,
          ...peep.rect,
          0,
          0,
          peep.width,
          peep.height,
        )
        context.restore()
      })
    }

    function resetPeep(peep) {
      const direction = Math.random() > 0.5 ? 1 : -1
      const offsetY = peep.height * (0.25 - 0.8 * easeIn(Math.random()))
      const startY = stage.height - peep.height + offsetY
      const startX = direction === 1 ? -peep.width : stage.width + peep.width

      peep.x = startX
      peep.y = startY
      peep.anchorY = startY
      peep.scaleX = direction

      return {
        startX,
        startY,
        endX: direction === 1 ? stage.width : 0,
      }
    }

    function removePeepFromCrowd(peep) {
      const index = crowd.indexOf(peep)
      if (index !== -1) crowd.splice(index, 1)
      availablePeeps.push(peep)
    }

    function addPeepToCrowd() {
      if (!availablePeeps.length || disposed) return

      const peep = removeRandom(availablePeeps)

      if (motionPreference.matches) {
        peep.x = randomRange(0, Math.max(0, stage.width - peep.width))
        peep.y = stage.height - peep.height
        peep.anchorY = peep.y
        peep.scaleX = Math.random() > 0.5 ? 1 : -1
      } else {
        const { startY, endX } = resetPeep(peep)
        const duration = 10
        const walk = gsap.timeline()
        walk.timeScale(randomRange(0.5, 1.5))
        walk.to(peep, { duration, x: endX, ease: 'none' }, 0)
        walk.to(peep, {
          duration: 0.25,
          repeat: duration / 0.25,
          yoyo: true,
          y: startY - 10,
        }, 0)
        peep.walk = walk.eventCallback('onComplete', () => {
          removePeepFromCrowd(peep)
          addPeepToCrowd()
        })
      }

      crowd.push(peep)
      crowd.sort((first, second) => first.anchorY - second.anchorY)
      return peep
    }

    function initCrowd() {
      while (availablePeeps.length) {
        const peep = addPeepToCrowd()
        peep?.walk?.progress(Math.random())
      }
    }

    function resize() {
      if (!initialized || disposed) return

      stage.width = canvas.clientWidth
      stage.height = canvas.clientHeight
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(stage.width * pixelRatio)
      canvas.height = Math.round(stage.height * pixelRatio)

      crowd.forEach((peep) => peep.walk?.kill())
      crowd.length = 0
      availablePeeps.length = 0
      availablePeeps.push(...allPeeps)
      initCrowd()
      render()
    }

    function syncMotionPreference() {
      resize()
      const shouldAnimate = visible && !motionPreference.matches && !disposed
      crowd.forEach((peep) => peep.walk?.paused(!shouldAnimate))

      if (shouldAnimate && initialized) {
        gsap.ticker.add(render)
      } else {
        gsap.ticker.remove(render)
      }
    }

    const visibilityObserver = 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting
        if (motionPreference.matches || !initialized) return
        crowd.forEach((peep) => peep.walk?.paused(!visible))
        if (visible) gsap.ticker.add(render)
        else gsap.ticker.remove(render)
      })
      : null

    function handleImageLoad() {
      if (disposed) return
      createPeeps()
      initialized = true
      resize()
      syncMotionPreference()
    }

    function handleImageError() {
      if (!disposed) console.error('Could not load the Skiper UI crowd illustration:', src)
    }

    image.onload = handleImageLoad
    image.onerror = handleImageError
    image.src = src
    visibilityObserver?.observe(canvas)
    window.addEventListener('resize', resize)
    motionPreference.addEventListener('change', syncMotionPreference)

    return () => {
      disposed = true
      visibilityObserver?.disconnect()
      window.removeEventListener('resize', resize)
      motionPreference.removeEventListener('change', syncMotionPreference)
      gsap.ticker.remove(render)
      crowd.forEach((peep) => peep.walk?.kill())
      image.onload = null
      image.onerror = null
    }
  }, [src, rows, cols, population])

  return <canvas ref={canvasRef} className="crowd-canvas" aria-hidden="true" />
}
