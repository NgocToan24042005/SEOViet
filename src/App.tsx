import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { setLenis, scrollToHash } from '@/lib/scroll'
import { Header } from '@/components/site/Header'
import { Hero } from '@/components/site/Hero'
import { Proofs } from '@/components/site/Proofs'
import { ReviewToolkit } from '@/components/site/ReviewToolkit'
import { Toaster } from 'sonner'
import {
  Commitment,
  Contact,
  Faq,
  IndustriesMarquee,
  FloatingContact,
  Footer,
  Pricing,
  Process,
  Reasons,
  Services,
} from '@/components/site/Sections'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function App() {
  const [plan, setPlan] = useState('')

  // Lenis: cuộn mượt, đồng bộ với GSAP
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis()
    setLenis(lenis)
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      setLenis(null)
    }
  }, [])

  // Hiệu ứng hiện dần khi cuộn tới
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.set('.reveal', { y: 32, opacity: 0 })
      ScrollTrigger.batch('.reveal', {
        start: 'top 88%',
        once: true,
        onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: 'power3.out' }),
      })
    })
  })

  const pickPlan = (p: string) => {
    setPlan(p)
    scrollToHash('#lien-he')
  }

  return (
    <>
      <Header />
      <main>
        <Hero />
        <IndustriesMarquee />
        <Reasons />
        <Services />
        <Proofs />
        <Pricing onPick={pickPlan} />
        <Process />
        <Commitment />
        <ReviewToolkit />
        <Faq />
        <Contact plan={plan} setPlan={setPlan} />
      </main>
      <Footer />
      <FloatingContact />
      <Toaster position="top-center" offset={84} richColors />
    </>
  )
}
