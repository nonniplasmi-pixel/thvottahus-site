
"use client";
import { useState, useMemo } from 'react'
import { Truck, Shield, BadgeCheck, ArrowRight, Check, Phone, Mail, MapPin } from 'lucide-react'
import { Button } from '@/components/Button'
import { Logo } from '@/components/Logo'

const BRAND = { name: 'Þvottahús', tagline: 'Áskrift að hreinu lífi', phone: '+354 555 1234', email: 'hallo@thvottahus.is', address: 'Suðurlandsbraut 10, Reykjavík' }

type Plan = { id: string; name: string; price: number; desc: string; popular: boolean }
const PLANS: Plan[] = [
  { id: 'lite', name: 'Lite', price: 12900, desc: '1 poki á viku · ~6–8 kg', popular: false },
  { id: 'standard', name: 'Standard', price: 19900, desc: '2 pokar á viku · ~12–16 kg', popular: true },
  { id: 'premium', name: 'Premium', price: 34900, desc: '3 pokar á viku · ~18–24 kg', popular: false },
]

export default function Page() {
  const [selected, setSelected] = useState<Plan['id']>('standard')
  const price = useMemo(()=> PLANS.find(p=>p.id===selected)!.price, [selected])

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <header className="flex items-center justify-between py-3 border-b border-slate-200">
        <Logo />
        <nav className="hidden md:flex items-center gap-6 text-sm text-ink-500">
          <a href="#plans" className="hover:text-ink-700">Verð</a>
          <a href="#how" className="hover:text-ink-700">Svona virkar</a>
          <a href="#faq" className="hover:text-ink-700">FAQ</a>
          <a href="/contact" className="hover:text-ink-700">Hafa samband</a>
        </nav>
      </header>

      <section className="hero-gradient rounded-2xl mt-10 p-8 md:p-12 border border-slate-200 shadow-soft">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Þvottur sem þjónusta.
              <span className="block text-ink-500">Sótt, þvegið og skilað – á áskrift.</span>
            </h1>
            <p className="mt-5 text-ink-500 max-w-prose">
              Engin vigtun. <strong>Allt sem kemst í pokann</strong> er innan pakkans. Þú velur plan, við sækjum og skila hreinu – alltaf á sama degi.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-ink-500">
              <div className="flex items-center gap-2"><Truck className="w-4 h-4"/> Sótt & skilað</div>
              <div className="flex items-center gap-2"><Shield className="w-4 h-4"/> Gæðatryggt</div>
              <div className="flex items-center gap-2"><BadgeCheck className="w-4 h-4"/> Engin binding fyrsta mán.</div>
            </div>
          </div>
          <div className="border rounded-2xl p-5 bg-white/70 backdrop-blur">
            <div className="text-lg font-semibold mb-2">Veldu plan</div>
            <div className="grid grid-cols-3 gap-2 mb-4">
              {PLANS.map(p=> (
                <button key={p.id} onClick={()=>setSelected(p.id)}
                  className={`rounded-2xl border p-3 text-left hover:border-brand-700 transition ${(selected===p.id)? 'border-brand-700 bg-brand-50' : ''}`}>
                  <div className="font-semibold">{p.name}</div>
                  <div className="text-sm text-ink-500">{p.price.toLocaleString('is-IS')} kr/mán</div>
                </button>
              ))}
            </div>
            <div className="rounded-2xl bg-slate-50 border p-3 flex items-center justify-between">
              <div>
                <div className="text-sm text-ink-500">Mánuðargjald</div>
                <div className="text-2xl font-bold">{price.toLocaleString('is-IS')} kr</div>
              </div>
              <a href="/contact"><Button className="rounded-2xl">Hafa samband <ArrowRight className="ml-2 w-4 h-4"/></Button></a>
            </div>
            <p className="text-xs text-ink-500 mt-2">Aukapoki: 3.000 kr. Engin vigtun – allt sem kemst í pokann.</p>
          </div>
        </div>
      </section>

      <section id="plans" className="py-12">
        <h2 className="text-3xl font-bold mb-6">Verð & pakkar</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {PLANS.map(p=> (
            <div key={p.id} className={`border rounded-2xl p-5 ${p.popular ? 'border-brand-700 shadow-soft' : ''}`}>
              <div className="flex items-center justify-between mb-1">
                <div className="font-semibold">{p.name}</div>
                {p.popular && <span className="text-xs px-2 py-1 rounded-full bg-brand-700 text-white">Vinsælast</span>}
              </div>
              <div className="text-ink-500 text-sm mb-3">{p.desc}</div>
              <div className="text-3xl font-bold mb-4">{p.price.toLocaleString('is-IS')} kr <span className="text-base text-ink-500 font-normal">/ mán</span></div>
              <ul className="space-y-2 text-sm mb-4 text-ink-700">
                <li className="flex items-start gap-2"><Check className="w-4 h-4 mt-0.5"/>Sótt & skilað 1× vikulega</li>
                <li className="flex items-start gap-2"><Check className="w-4 h-4 mt-0.5"/>Allt sem kemst í pokann</li>
                <li className="flex items-start gap-2"><Check className="w-4 h-4 mt-0.5"/>SMS þegar bílstjóri er á leiðinni</li>
              </ul>
              <a href="/contact"><Button className="w-full rounded-2xl">Velja {p.name}</Button></a>
            </div>
          ))}
        </div>
      </section>

      <section id="how" className="py-12">
        <h2 className="text-3xl font-bold mb-6">Svona virkar þetta</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[{title:'Við sækjum', text:'Við sækjum pokana á þínu svæði á föstum degi.'}, {title:'Þvottur & pökkun', text:'Við þvoum, þurrkum og brjótum fagmannlega.'}, {title:'Við skílum', text:'Skilað heim daginn eftir á sama tíma.'}].map((s, i)=> (
            <div key={i} className="border rounded-2xl p-5">
              <div className="font-semibold mb-2">{s.title}</div>
              <div className="text-sm text-ink-700">{s.text}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="faq" className="py-12">
        <h2 className="text-3xl font-bold mb-6">Algengar spurningar</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="border rounded-2xl p-5"><div className="font-semibold mb-1">Er vigtun?</div><div className="text-sm text-ink-700">Nei. Allt sem kemst í pokann er innan pakkans.</div></div>
          <div className="border rounded-2xl p-5"><div className="font-semibold mb-1">Hvenær er skilað?</div><div className="text-sm text-ink-700">Daginn eftir söfnun, á bilinu 17:00–21:00.</div></div>
        </div>
      </section>

      <footer className="border-t pt-8 mt-8">
        <div className="grid md:grid-cols-4 gap-6 text-sm pb-8">
          <div>
            <div className="flex items-center gap-2 mb-2"><Logo withWordmark /><span className="sr-only">{BRAND.name}</span></div>
            <p className="text-ink-500">{BRAND.tagline}</p>
          </div>
          <div>
            <div className="font-semibold mb-2">Hafðu samband</div>
            <ul className="space-y-2 text-ink-700">
              <li className="flex items-center gap-2"><Phone className="w-4 h-4"/>{BRAND.phone}</li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4"/>{BRAND.email}</li>
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4"/>{BRAND.address}</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-2">Upplýsingar</div>
            <ul className="space-y-2">
              <li><a href="#plans" className="hover:underline">Verð & pakkar</a></li>
              <li><a href="#how" className="hover:underline">Svona virkar</a></li>
              <li><a href="#faq" className="hover:underline">Spurt & svarað</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-2">Skilmálar</div>
            <p className="text-ink-700">Engin binding fyrsta mánuð, síðan má segja upp hvenær sem er með mánaðar fyrirvara.</p>
          </div>
        </div>
        <div className="text-xs text-ink-500 text-center pb-8">© {new Date().getFullYear()} Þvottahús. Öll réttindi áskilin.</div>
      </footer>
    </main>
  )
}
