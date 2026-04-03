import { Phone, Shield, Mic, ChevronDown, ArrowRight, Check } from 'lucide-react'

const INTAKE_CALL_URL = 'https://book.vimcal.com/p/rohanmdalvi/good-company'

function Nav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#FDFCF9]/95 backdrop-blur-md border-b border-[#E8E2D9]">
      <div className="max-w-6xl mx-auto px-8 h-18 flex items-center justify-between" style={{ height: '72px' }}>
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-full bg-[#2C4A3E] flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-[#E8D5B0]" />
          </div>
          <span className="font-semibold text-[#1C2B26] tracking-tight">Good Company</span>
        </div>
        <nav className="hidden md:flex items-center gap-10 text-sm text-[#6B7B74]">
          <a href="#features" className="hover:text-[#1C2B26] transition-colors">What we offer</a>
          <a href="#how-it-works" className="hover:text-[#1C2B26] transition-colors">How it works</a>
          <a href="#pricing" className="hover:text-[#1C2B26] transition-colors">Pricing</a>
          <a href="#faq" className="hover:text-[#1C2B26] transition-colors">FAQ</a>
        </nav>
        <a
          href={INTAKE_CALL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#2C4A3E] hover:bg-[#1C3530] text-[#E8D5B0] text-sm font-medium px-5 py-2.5 rounded-full transition-colors"
        >
          Schedule a call
        </a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="pt-48 pb-28 px-8">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 text-[#2C4A3E] text-xs font-medium tracking-widest uppercase mb-8 border border-[#2C4A3E]/20 px-3 py-1.5 rounded-full bg-[#2C4A3E]/5">
            Voice AI for older adults
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-[#1C2B26] leading-[1.1] tracking-tight mb-7">
            Someone to<br />
            talk to,{' '}
            <em className="not-italic text-[#8B6E4E]">always.</em>
          </h1>
          <p className="text-[#4A5C55] text-xl leading-relaxed mb-10 max-w-md">
            Good Company gives your loved one a warm, patient AI companion who calls regularly and genuinely listens — designed specifically for older adults.
          </p>
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <a
              href={INTAKE_CALL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 bg-[#2C4A3E] hover:bg-[#1C3530] text-[#E8D5B0] font-medium px-7 py-4 rounded-full transition-all text-sm shadow-lg shadow-[#2C4A3E]/20 hover:shadow-xl hover:shadow-[#2C4A3E]/25 hover:-translate-y-0.5"
            >
              Schedule your intake call
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#how-it-works"
              className="text-[#6B7B74] hover:text-[#1C2B26] text-sm font-medium flex items-center gap-1.5 transition-colors py-4"
            >
              See how it works
              <ChevronDown className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Decorative card */}
        <div className="hidden md:block">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[#2C4A3E]/10 to-[#8B6E4E]/10 rounded-3xl transform rotate-3" />
            <div className="relative bg-[#FDFCF9] border border-[#E8E2D9] rounded-3xl p-10 shadow-xl">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2C4A3E] to-[#4A7A6A] flex items-center justify-center text-[#E8D5B0] font-semibold text-lg">
                  M
                </div>
                <div>
                  <div className="font-semibold text-[#1C2B26] text-sm">Margaret</div>
                  <div className="text-[#6B7B74] text-xs">Good Company companion</div>
                </div>
                <div className="ml-auto flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs text-[#6B7B74]">In call</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="bg-[#2C4A3E] text-[#E8D5B0] rounded-2xl rounded-tl-sm px-4 py-3 text-sm leading-relaxed max-w-xs">
                  "Good morning! It's Margaret. How did you sleep last night? I was thinking about what you said about your garden..."
                </div>
                <div className="bg-[#F0EDE8] text-[#1C2B26] rounded-2xl rounded-tr-sm px-4 py-3 text-sm leading-relaxed max-w-xs ml-auto">
                  "Oh, much better, dear. The roses are starting to bloom..."
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-[#E8E2D9] flex items-center justify-between text-xs text-[#6B7B74]">
                <span>Every Tuesday & Thursday</span>
                <span>10:00 AM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Features() {
  const features = [
    {
      icon: Shield,
      label: 'Private',
      title: 'Private by design',
      description:
        'Every conversation is completely confidential. If something important comes up — a health concern, a fall risk — we can surface that to the right people, but only with your explicit permission.',
    },
    {
      icon: Phone,
      label: 'Phone-based',
      title: 'Just a phone call',
      description:
        'No apps. No screens. No passwords. Your loved one receives a regular call from their companion — or they can pick up the phone and call their companion anytime they want.',
    },
    {
      icon: Mic,
      label: 'Compassionate',
      title: 'Built for older adults',
      description:
        'Our companions speak slowly, listen patiently, and never rush. Warm, curious, and designed for unhurried conversations about family, memories, and everyday life.',
    },
  ]

  return (
    <section id="features" className="py-28 px-8 bg-[#F5F1EB]">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-xl mb-16">
          <p className="text-[#8B6E4E] text-sm font-medium tracking-widest uppercase mb-4">What we offer</p>
          <h2 className="text-4xl font-bold text-[#1C2B26] tracking-tight leading-tight">
            Companionship that fits<br />into any life.
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, label, title, description }) => (
            <div key={title} className="bg-[#FDFCF9] rounded-2xl p-8 border border-[#E8E2D9]">
              <div className="w-10 h-10 rounded-xl bg-[#2C4A3E]/10 flex items-center justify-center mb-6">
                <Icon className="w-5 h-5 text-[#2C4A3E]" />
              </div>
              <p className="text-[#8B6E4E] text-xs font-semibold tracking-widest uppercase mb-2">{label}</p>
              <h3 className="font-semibold text-[#1C2B26] mb-3 text-lg">{title}</h3>
              <p className="text-[#4A5C55] text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Process() {
  const steps = [
    {
      number: '01',
      title: 'Intake call with the family',
      description:
        "We start with a 30-minute call with you. We learn about your loved one — their personality, hobbies, what they enjoy talking about, and any special considerations we should know.",
    },
    {
      number: '02',
      title: 'We design your companion',
      description:
        "We build a companion specifically for your loved one — their name, voice, accent, personality, and backstory. Someone who feels warm and familiar from the very first call.",
    },
    {
      number: '03',
      title: 'Set the schedule',
      description:
        "You choose when your loved one gets called — which days, what time. Adjust whenever you like. We recommend starting with two or three times a week.",
    },
    {
      number: '04',
      title: 'Demo the companion',
      description:
        "Before we go live, you speak to the companion yourself. We refine the voice and personality until it feels exactly right.",
    },
    {
      number: '05',
      title: 'Go live',
      description:
        "Your loved one starts receiving calls. You can log in anytime to see call history, adjust the schedule, or make changes.",
    },
  ]

  return (
    <section id="how-it-works" className="py-28 px-8">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-start">
        <div className="md:sticky md:top-32">
          <p className="text-[#8B6E4E] text-sm font-medium tracking-widest uppercase mb-4">How it works</p>
          <h2 className="text-4xl font-bold text-[#1C2B26] tracking-tight leading-tight mb-6">
            We handle everything.<br />You just tell us<br />about your loved one.
          </h2>
          <p className="text-[#4A5C55] leading-relaxed mb-10">
            From the first call to the ongoing relationship, we take care of every detail so you don't have to.
          </p>
          <a
            href={INTAKE_CALL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-[#2C4A3E] hover:bg-[#1C3530] text-[#E8D5B0] font-medium px-7 py-4 rounded-full transition-all text-sm shadow-lg shadow-[#2C4A3E]/20 hover:-translate-y-0.5"
          >
            Schedule your intake call
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
        <div className="space-y-0">
          {steps.map((step, i) => (
            <div key={step.number} className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-[#2C4A3E] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#2C4A3E]/20">
                  <span className="text-xs font-bold text-[#E8D5B0]">{step.number}</span>
                </div>
                {i < steps.length - 1 && (
                  <div className="w-px flex-1 bg-[#E8E2D9] my-3" style={{ minHeight: '32px' }} />
                )}
              </div>
              <div className="pb-10 pt-1.5">
                <h3 className="font-semibold text-[#1C2B26] mb-2 text-base">{step.title}</h3>
                <p className="text-[#4A5C55] text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Pricing() {
  const included = [
    'Dedicated AI companion, customized for your loved one',
    'Unlimited call duration',
    'Recurring scheduled calls',
    'Your loved one can call their companion anytime',
    'Full call history',
    'Adjust the schedule anytime',
    'Family caregiver portal',
  ]

  return (
    <section id="pricing" className="py-28 px-8 bg-[#2C4A3E]">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-[#A8C4B8] text-sm font-medium tracking-widest uppercase mb-4">Pricing</p>
          <h2 className="text-4xl font-bold text-[#F0EDE8] tracking-tight leading-tight mb-6">
            Simple, honest pricing.<br />No surprises.
          </h2>
          <p className="text-[#A8C4B8] leading-relaxed text-lg">
            One companion, one flat monthly fee. Everything included.
          </p>
        </div>
        <div>
          <div className="bg-[#FDFCF9] rounded-3xl p-10">
            <div className="flex items-end gap-2 mb-2">
              <span className="text-5xl font-bold text-[#1C2B26] tracking-tight">$10</span>
              <span className="text-[#6B7B74] mb-2">/month</span>
            </div>
            <p className="text-[#4A5C55] text-sm mb-8">per companion</p>
            <div className="space-y-3 mb-10">
              {included.map(item => (
                <div key={item} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#2C4A3E]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-[#2C4A3E]" />
                  </div>
                  <span className="text-[#4A5C55] text-sm">{item}</span>
                </div>
              ))}
            </div>
            <a
              href={INTAKE_CALL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#2C4A3E] hover:bg-[#1C3530] text-[#E8D5B0] font-medium px-6 py-4 rounded-full transition-all text-sm w-full shadow-lg shadow-[#2C4A3E]/20 hover:-translate-y-0.5"
            >
              Get started — schedule a call
              <ArrowRight className="w-4 h-4" />
            </a>
            <p className="text-center text-xs text-[#6B7B74] mt-4">Free intake call. No commitment required.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function FAQ() {
  const faqs = [
    {
      q: 'How long can my loved one talk to their companion?',
      a: "As long as they'd like. There is no time limit on conversations. The companion will stay on the call until your loved one is ready to say goodbye.",
    },
    {
      q: 'What happens to my personal data?',
      a: "All call information stays strictly private. We do not sell or share data with third parties. If health-related concerns come up — a fall risk, a medication issue — we can share that with relevant caregivers or family members, but only with your explicit permission.",
    },
    {
      q: 'Does the companion remember things across conversations?',
      a: "Yes. Your companion builds on previous conversations over time — remembering names, stories, preferences, and important details. Each call feels like a continuation, not a fresh start.",
    },
    {
      q: 'How does my loved one access their companion?',
      a: "They receive a call at the scheduled time — no action needed. They can also call their companion's dedicated phone number anytime to start a conversation whenever they feel like talking.",
    },
    {
      q: 'Why would my loved one want to talk to an AI companion?',
      a: "Loneliness is one of the biggest health risks for older adults. Many people want someone to talk to but don't want to feel like a burden to family. A Good Company companion is always available, infinitely patient, and genuinely interested — without any of that pressure.",
    },
  ]

  return (
    <section id="faq" className="py-28 px-8 bg-[#F5F1EB]">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-16">
        <div className="md:sticky md:top-32 self-start">
          <p className="text-[#8B6E4E] text-sm font-medium tracking-widest uppercase mb-4">FAQ</p>
          <h2 className="text-4xl font-bold text-[#1C2B26] tracking-tight leading-tight">
            Questions &<br />answers.
          </h2>
        </div>
        <div className="md:col-span-2 space-y-3">
          {faqs.map(({ q, a }) => (
            <details key={q} className="group bg-[#FDFCF9] border border-[#E8E2D9] rounded-2xl px-7 py-6">
              <summary className="flex items-center justify-between cursor-pointer text-[#1C2B26] font-medium text-sm list-none gap-6 leading-snug">
                {q}
                <ChevronDown className="w-4 h-4 text-[#6B7B74] flex-shrink-0 transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className="mt-4 text-[#4A5C55] text-sm leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section className="py-28 px-8">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-[#1C2B26] tracking-tight leading-tight mb-6">
          Give your loved one<br />
          <span className="text-[#8B6E4E]">good company.</span>
        </h2>
        <p className="text-[#4A5C55] text-xl mb-12 leading-relaxed max-w-xl mx-auto">
          Schedule a free 30-minute intake call. We'll learn about your loved one and design their companion together.
        </p>
        <a
          href={INTAKE_CALL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 bg-[#2C4A3E] hover:bg-[#1C3530] text-[#E8D5B0] font-medium px-8 py-4 rounded-full transition-all text-sm shadow-xl shadow-[#2C4A3E]/25 hover:shadow-2xl hover:-translate-y-0.5"
        >
          Schedule your intake call
          <ArrowRight className="w-4 h-4" />
        </a>
        <p className="text-xs text-[#6B7B74] mt-5">Free intake call. No commitment required.</p>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-[#E8E2D9] bg-[#FDFCF9] py-10 px-8">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-full bg-[#2C4A3E] flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-[#E8D5B0]" />
          </div>
          <span className="font-semibold text-[#1C2B26] text-sm">Good Company</span>
        </div>
        <p className="text-xs text-[#6B7B74]">© {new Date().getFullYear()} Good Company. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FDFCF9]" style={{ fontFamily: 'var(--font-geist-sans)' }}>
      <Nav />
      <Hero />
      <Features />
      <Process />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  )
}
