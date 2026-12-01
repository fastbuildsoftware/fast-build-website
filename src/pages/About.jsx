import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Users, ClipboardCheck, Ruler, LineChart } from 'lucide-react';
import AnimatedSection from '../components/shared/AnimatedSection';
import SectionLabel from '../components/shared/SectionLabel';

import { images } from '@/lib/images';

const timeline = [
  {
    num: '01',
    title: 'Planning',
    description: "We get involved early so your plans are designed efficiently and don't push up construction costs for no good reason. We help you make the right decisions before the first shovel hits the ground.",
  },
  {
    num: '02',
    title: 'Permits',
    description: 'We handle the permitting process for you, so your project is approved and ready to move forward without the guesswork.',
  },
  {
    num: '03',
    title: 'Construction',
    description: "We build your project from the ground up, priced around your needs and the level of finish you want. We're with you at every step, answering your questions along the way.",
  },
  {
    num: '04',
    title: 'Certificate of Occupancy',
    description: "We see it through to the Certificate of Occupancy, all the way to a home that's ready to move into.",
  },
];

const values = [
  { icon: ClipboardCheck, title: 'Start to Finish', desc: 'Planning, permits, construction, and the Certificate of Occupancy. We handle your whole project, all the way to move-in.' },
  { icon: Users, title: 'Guidance at Every Step', desc: 'We guide you, answer your questions, and help you make the right decisions throughout your project.' },
  { icon: Ruler, title: 'Smart Early Planning', desc: "We get involved early so your plans are designed efficiently and don't drive up construction costs unnecessarily." },
  { icon: LineChart, title: 'Investment Support', desc: 'We research properties, help you analyze an investment, and price your project around your needs and finish level.' },
];

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <SectionLabel label="About Fast Build" />
            <h1 className="text-5xl lg:text-7xl font-display font-extrabold tracking-tight mb-6">
              Not a typical <span className="text-primary">construction company</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
              We handle your project from start to finish: planning, permits, construction, and the Certificate of Occupancy, all the way to a home that's ready to move into.
            </p>
          </motion.div>
        </div>
      </section>

      {/* About Image + Story */}
      <section className="pb-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="relative overflow-hidden aspect-[16/10]">
                <img src={images.completed} alt="Completed Fast Build home ready to move into" className="w-full h-full object-cover" />
                <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm px-5 py-3">
                  <p className="text-xs font-mono text-muted-foreground tracking-wider">SERVING NY & BEYOND</p>
                </div>
              </div>
              <div>
                <SectionLabel label="Our Founder" />
                <h2 className="text-3xl lg:text-4xl font-display font-bold tracking-tight mb-6">
                  Founded by <span className="text-primary">Abraham Mizrahi</span>
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Fast Build was founded by Abraham Mizrahi, a high-energy builder who has worked in electrical and construction since he was 13. Decades on the job have given him a deep, instinctive understanding of how buildings come together.
                  </p>
                  <p>
                    Beyond construction, Abraham owns real estate across many markets and is known for helping people well beyond his business, and he brings that same care to every client.
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Support before construction */}
      <section className="pb-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
              <div>
                <SectionLabel label="How We Work" />
                <h2 className="text-3xl lg:text-4xl font-display font-bold tracking-tight">
                  Our support starts <span className="text-primary">before the first shovel</span> hits the ground
                </h2>
              </div>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  We research properties, help you analyze an investment, and price your project around your needs and the level of finish you want, because no two clients are alike.
                </p>
                <p>
                  We build everything from single-family homes to multimillion-dollar residences, and from small renovations to large multifamily developments.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-secondary/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <SectionLabel label="Our Values" />
            <h2 className="text-3xl lg:text-4xl font-display font-bold tracking-tight mb-16">
              Why clients choose us
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <AnimatedSection key={v.title} delay={i * 0.1}>
                <div className="bg-card p-8 border border-border h-full">
                  <div className="p-2.5 bg-primary/5 border border-primary/10 w-fit mb-5">
                    <v.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{v.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Build Timeline */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <SectionLabel label="The Build Process" />
            <h2 className="text-3xl lg:text-4xl font-display font-bold tracking-tight mb-20">
              From first plans to <span className="text-primary">move-in ready</span>
            </h2>
          </AnimatedSection>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-px bg-border hidden sm:block" />

            <div className="space-y-16">
              {timeline.map((step, i) => (
                <AnimatedSection key={step.num} delay={i * 0.1}>
                  <div className={`relative grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 ${
                    i % 2 === 0 ? '' : 'lg:direction-rtl'
                  }`}>
                    {/* Dot on line */}
                    <div className="absolute left-8 lg:left-1/2 top-0 w-3 h-3 bg-primary -translate-x-1/2 hidden sm:block" />

                    <div className={i % 2 === 0 ? 'lg:text-right lg:pr-16' : 'lg:order-2 lg:pl-16'}>
                      <span className="text-6xl font-display font-extrabold text-primary/10 block mb-2">
                        {step.num}
                      </span>
                      <h3 className="text-2xl font-display font-bold mb-3">{step.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                    </div>
                    <div className={i % 2 === 0 ? 'lg:pl-16' : 'lg:order-1 lg:pr-16'} />
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service area */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src={images.foundation} alt="Fast Build project site" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-foreground/85" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-6">
                <MapPin className="w-5 h-5 text-primary" />
                <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase font-mono">
                  SERVICE AREA
                </span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-display font-bold text-white tracking-tight mb-6">
                Proudly serving New York & beyond
              </h2>
              <p className="text-white/60 leading-relaxed mb-4">
                Fast Build works with clients across New York State and surrounding regions. We bring the same guidance and personal attention to every project, from single-family homes to multimillion-dollar residences.
              </p>
              <p className="text-white/60 leading-relaxed mb-10">
                From small renovations to large multifamily developments, we're with you at every step.
              </p>
              <address className="not-italic font-mono text-sm text-white/40 space-y-1">
                <p>35 Lake Street</p>
                <p>Liberty, NY 12754</p>
                <p>(845) 774-5616</p>
              </address>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl lg:text-5xl font-display font-bold tracking-tight mb-6">
              Experience you can <span className="text-primary">trust</span>
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-10">
              Guidance you can count on, and results built to last. Get in touch today to start planning your project.
            </p>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 bg-primary text-primary-foreground px-10 py-4 text-sm font-semibold tracking-wide hover:bg-primary/90 transition-all"
            >
              CONTACT US
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}