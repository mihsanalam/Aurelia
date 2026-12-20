import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from './Icons.jsx'
import RingScene from './RingScene.jsx'
import { heroSlides, photo } from '../data.js'

gsap.registerPlugin(ScrollTrigger)

const ring = heroSlides[0]
const ROT = { x: 0.2, y: -0.5, z: 0.32 }

export default function Hero() {
  const rootRef = useRef(null)
  const stageRef = useRef(null)
  const modelRef = useRef(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const model = modelRef.current
    gsap.ticker.lagSmoothing(0)

    const invalidate = () => {
      const current = modelRef.current
      if (current && current.userData.invalidate) current.userData.invalidate()
    }

    const resetModel = () => {
      if (!model) return
      model.rotation.set(ROT.x, ROT.y, ROT.z)
      model.scale.set(1, 1, 1)
      model.position.set(0, 0, 0)
      model.userData.invalidate?.()
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      resetModel()
      return
    }

    let onMove

    const ctx = gsap.context(() => {
      if (model) {
        gsap.set(model.rotation, { x: ROT.x + 0.55, y: ROT.y - 1.15, z: ROT.z - 0.45 })
        gsap.set(model.scale, { x: 0.72, y: 0.72, z: 0.72 })
      }

      const intro = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.15, onUpdate: invalidate })

      intro
        .from('.hero-title .line-inner', { yPercent: 115, duration: 1.15, stagger: 0.12 }, 0)
        .from('.hero-sub', { y: 24, autoAlpha: 0, duration: 0.9 }, 0.4)
        .from('.hero-actions > *', { y: 20, autoAlpha: 0, duration: 0.8, stagger: 0.08 }, 0.55)
        .from('.hero-bg', { scale: 1.1, duration: 2.2, ease: 'power2.out' }, 0)
        .from('.hero-stage', { autoAlpha: 0, y: 46, duration: 1.1 }, 0.28)
        .from('.hero-visual-foot', { y: 22, autoAlpha: 0, duration: 0.9 }, 0.95)

      if (model) {
        intro.to(model.rotation, { x: ROT.x, y: ROT.y, z: ROT.z, duration: 1.9 }, 0.2)
        intro.to(model.scale, { x: 1, y: 1, z: 1, duration: 1.7 }, 0.2)
      }

      const stage = stageRef.current
      if (stage && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        const x = gsap.quickTo(stage, 'x', { duration: 1.1, ease: 'power3.out' })
        const y = gsap.quickTo(stage, 'y', { duration: 1.1, ease: 'power3.out' })
        onMove = (event) => {
          const rect = root.getBoundingClientRect()
          const nx = (event.clientX - rect.left) / rect.width - 0.5
          const ny = (event.clientY - rect.top) / rect.height - 0.5
          x(nx * 12)
          y(ny * 12)
        }
        root.addEventListener('mousemove', onMove)
      }

      const mm = gsap.matchMedia()

      mm.add('(min-width: 961px)', () => {
        const tl = gsap.timeline({
          onUpdate: invalidate,
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: '+=120%',
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })

        tl.to('.hero-bg', { scale: 1.16, ease: 'none', duration: 1 }, 0)
          .to('.hero-copy', { yPercent: -4, ease: 'none', duration: 1 }, 0)
          .to('.hero-visual-foot', { y: -8, ease: 'none', duration: 1 }, 0)

        if (model) {
          tl.to(
            model.rotation,
            { y: ROT.y + Math.PI * 2.05, x: ROT.x + 0.3, z: ROT.z - 0.2, ease: 'none', duration: 0.88 },
            0.04
          )
            .to(model.scale, { x: 1.12, y: 1.12, z: 1.12, ease: 'power1.out', duration: 0.44 }, 0)
            .to(model.position, { y: -0.14, ease: 'power1.inOut', duration: 0.5 }, 0)
            .to(
              model.scale,
              { x: 0.62, y: 0.62, z: 0.62, ease: 'power2.in', duration: 0.4 },
              0.56
            )
            .to(model.position, { y: -0.85, ease: 'power2.in', duration: 0.4 }, 0.56)
            .to(
              model.rotation,
              { x: ROT.x + 0.85, z: ROT.z + 0.6, ease: 'power2.in', duration: 0.38 },
              0.58
            )
        }
      })

      mm.add('(max-width: 960px)', () => {
        const tl = gsap.timeline({
          onUpdate: invalidate,
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        })

        tl.to('.hero-bg', { scale: 1.08, ease: 'none', duration: 1 }, 0)

        if (model) {
          tl.to(
            model.rotation,
            { y: ROT.y + Math.PI * 1.15, x: ROT.x + 0.2, ease: 'none', duration: 1 },
            0
          ).to(model.scale, { x: 0.84, y: 0.84, z: 0.84, ease: 'none', duration: 1 }, 0)
        }
      })

      const collections = document.querySelector('.collections')
      if (collections) {
        gsap.fromTo(
          collections,
          { clipPath: 'inset(7% 3% 0% 3% round 28px 28px 0px 0px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)',
            ease: 'none',
            immediateRender: false,
            scrollTrigger: {
              trigger: collections,
              start: 'top bottom',
              end: 'top 30%',
              scrub: 0.5,
            },
          }
        )
      }

      return () => {
        mm.revert()
        if (onMove) root.removeEventListener('mousemove', onMove)
      }
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section className="hero" id="top" ref={rootRef}>
      <div
        className="hero-bg"
        aria-hidden="true"
        style={{ backgroundImage: `url(${photo('bracelet', 2000)})` }}
      />

      <div className="container hero-inner">
        <div className="hero-copy">
          <h1 className="hero-title">
            <span className="line">
              <span className="line-inner">A lifetime,</span>
            </span>
            <span className="line">
              <span className="line-inner hero-accent">in gold.</span>
            </span>
          </h1>

          <p className="hero-sub">
            Engagement rings, wedding bands and gifts, hand-set in Paris from recycled 18k gold.
            Made for the days you will want to remember.
          </p>

          <div className="hero-actions">
            <a className="btn btn-brass" href="#pieces">
              Shop rings and bands
            </a>
            <a className="btn btn-outline" href="#appointments">
              Book an appointment
              <ArrowRight size={16} />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <RingScene modelRef={modelRef} fallbackImage={ring.image} />

          <div className="hero-visual-foot">
            <div className="hero-caption" aria-live="polite">
              <span className="hero-caption-name">{ring.name}</span>
              <span className="hero-caption-price">{ring.price}</span>
              <span className="hero-caption-meta">{ring.meta}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
