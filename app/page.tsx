import {
  BadgeCheck,
  CalendarCheck,
  Check,
  ClipboardList,
  Home,
  Leaf,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  SprayCan,
  Star,
  Store,
  WalletCards
} from "lucide-react";
import { FloatingActions } from "@/components/FloatingActions";
import { HeroImage } from "@/components/HeroImage";
import { LeadPopup } from "@/components/LeadPopup";
import { MotionArticle, MotionDiv, MotionSection } from "@/components/Motion";
import { Navigation } from "@/components/Navigation";
import { QuoteForm } from "@/components/QuoteForm";
import { SectionHeader } from "@/components/SectionHeader";
import { BrandMark } from "@/components/BrandMark";

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
} as const;

const trustBadges = [
  "Fully Insured",
  "Trusted Brisbane Cleaners",
  "Eco-Friendly Products",
  "Satisfaction Guaranteed"
];

const whyCards = [
  {
    icon: ShieldCheck,
    title: "Experienced Professionals",
    text: "Our team comprises trained and vetted cleaners committed to excellence."
  },
  {
    icon: ClipboardList,
    title: "Customized Cleaning Plans",
    text: "We offer flexible packages tailored to your schedule and requirements."
  },
  {
    icon: Leaf,
    title: "Eco-Friendly Products",
    text: "We prioritize the health of your family and the environment by using sustainable cleaning solutions."
  },
  {
    icon: WalletCards,
    title: "Transparent Pricing",
    text: "No hidden fees, just honest, upfront quotes."
  }
];

const services = [
  {
    icon: Home,
    title: "Residential Cleaning",
    text: "Keep your home spotless and comfortable with our professional residential cleaning services.",
    items: ["Regular Housekeeping", "Deep Cleaning", "Move-In Cleaning", "Move-Out Cleaning"]
  },
  {
    icon: Store,
    title: "Commercial Cleaning",
    text: "Maintain a clean and professional environment for your staff and customers.",
    items: ["Office Cleaning", "Retail Store Cleaning", "Workspace Sanitization", "Scheduled Maintenance Cleaning"]
  }
];

const steps = [
  ["Request a Quote", ClipboardList],
  ["Schedule Your Cleaning", CalendarCheck],
  ["Our Team Cleans", SprayCan],
  ["Enjoy Your Sparkling Space", Sparkles]
];

const schema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "CleaningService"],
  name: "Steph's Glowing Cleans",
  email: "stephsglowingcleans@gmail.com",
  areaServed: "Brisbane, Australia",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Brisbane",
    addressRegion: "QLD",
    addressCountry: "AU"
  },
  serviceType: ["Residential Cleaning", "Commercial Cleaning", "House Cleaning", "Office Cleaning"],
  url: "https://stephsglowingcleans.com.au"
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Navigation />
      <LeadPopup />
      <FloatingActions />

      <main id="home" className="overflow-hidden">
        <section className="relative min-h-screen pt-28">
          <div className="section-shell grid items-center gap-12 pb-16 md:grid-cols-[1fr_0.88fr] md:pb-24">
            <MotionDiv {...fadeUp} className="relative z-10">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-blossom-500 shadow-soft">
                <Sparkles className="h-4 w-4" />
                Brisbane&apos;s Trusted Cleaning Experts
              </span>
              <h1 className="mt-6 max-w-3xl font-display text-5xl font-bold leading-[1.04] text-ink md:text-7xl">
                Welcome To Steph&apos;s Glowing Cleans
              </h1>
              <p className="mt-5 text-xl font-bold text-blossom-500">
                Your Trusted Cleaning Partner
              </p>
              <p className="mt-5 max-w-2xl text-base leading-8 text-ink/72 md:text-lg">
                At Steph&apos;s Glowing Cleans, we specialize in delivering top-notch residential and commercial cleaning services across Brisbane. Our dedicated team ensures every space we touch shines with perfection.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#quote" className="inline-flex min-h-12 items-center justify-center rounded-full bg-blossom-400 px-7 py-3 text-sm font-bold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-blossom-500">
                  Get A Free Quote
                </a>
                <a href="tel:+61000000000" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold text-ink shadow-soft transition hover:-translate-y-0.5">
                  <Phone className="h-4 w-4" />
                  Call Now
                </a>
              </div>
            </MotionDiv>

            <MotionDiv
              className="relative"
              initial={{ opacity: 0, x: 36 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="absolute -left-8 top-8 z-10 rounded-3xl bg-white/82 p-4 shadow-glow backdrop-blur-md">
                <SprayCan className="h-7 w-7 text-blossom-500" />
              </div>
              <div className="absolute -right-5 bottom-12 z-10 rounded-3xl bg-white/82 p-4 shadow-glow backdrop-blur-md">
                <Sparkles className="h-7 w-7 text-blossom-500" />
              </div>
              <div className="overflow-hidden rounded-[2rem] bg-white shadow-glow">
                <HeroImage />
              </div>
            </MotionDiv>
          </div>
          <div className="section-shell grid gap-3 pb-16 sm:grid-cols-2 lg:grid-cols-4">
            {trustBadges.map((badge) => (
              <div key={badge} className="glass flex items-center gap-3 rounded-2xl px-5 py-4">
                <Check className="h-5 w-5 text-success" />
                <span className="text-sm font-bold text-ink">{badge}</span>
              </div>
            ))}
          </div>
        </section>

        <MotionSection id="why" {...fadeUp} className="section-shell py-20">
          <SectionHeader title="Why Choose Us?" />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {whyCards.map(({ icon: Icon, title, text }) => (
              <MotionArticle key={title} whileHover={{ y: -8 }} className="glass rounded-[1.5rem] p-6">
                <Icon className="mb-5 h-9 w-9 text-blossom-500" />
                <h3 className="text-lg font-bold text-ink">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink/68">{text}</p>
              </MotionArticle>
            ))}
          </div>
        </MotionSection>

        <MotionSection id="services" {...fadeUp} className="bg-white/70 py-20">
          <div className="section-shell">
            <SectionHeader title="Our Cleaning Services" />
            <div className="grid gap-6 md:grid-cols-2">
              {services.map(({ icon: Icon, title, text, items }) => (
                <MotionArticle key={title} whileHover={{ y: -8 }} className="rounded-[2rem] border border-blossom-100 bg-white p-7 shadow-soft">
                  <Icon className="mb-5 h-10 w-10 text-blossom-500" />
                  <h3 className="font-display text-3xl font-bold text-ink">{title}</h3>
                  <p className="mt-3 leading-7 text-ink/70">{text}</p>
                  <ul className="mt-6 grid gap-3">
                    {items.map((item) => (
                      <li key={item} className="flex items-center gap-3 text-sm font-semibold text-ink/75">
                        <BadgeCheck className="h-5 w-5 text-success" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a href="#quote" className="mt-7 inline-flex rounded-full bg-blossom-100 px-5 py-3 text-sm font-bold text-blossom-500 transition hover:bg-blossom-400 hover:text-white">
                    Learn More
                  </a>
                </MotionArticle>
              ))}
            </div>
          </div>
        </MotionSection>

        <MotionSection {...fadeUp} className="section-shell py-20">
          <SectionHeader title="How It Works" />
          <div className="grid gap-5 md:grid-cols-4">
            {steps.map(([label, Icon], index) => (
              <div key={label as string} className="relative rounded-[1.5rem] bg-white p-6 shadow-soft">
                <span className="mb-5 grid h-12 w-12 place-items-center rounded-full bg-blossom-400 text-sm font-bold text-white">
                  {index + 1}
                </span>
                <Icon className="mb-4 h-8 w-8 text-blossom-500" />
                <h3 className="text-lg font-bold text-ink">{label as string}</h3>
              </div>
            ))}
          </div>
        </MotionSection>

        <MotionSection id="testimonials" {...fadeUp} className="bg-blossom-50 py-20">
          <div className="section-shell">
            <SectionHeader title="What Our Clients Say">
              We are invested in making sure that you&apos;re happy with all the services that we provide, and so far it seems like we&apos;re doing a great job.
            </SectionHeader>
            <div className="glass mx-auto max-w-2xl rounded-[2rem] p-8 text-center">
              <div className="mb-5 flex justify-center gap-1 text-blossom-400">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <p className="font-display text-2xl font-semibold leading-9 text-ink">
                &quot;Well managed service, great communication and thorough cleans.&quot;
              </p>
              <p className="mt-5 font-bold text-ink">Naomi H - Ashgrove</p>
              <p className="mt-1 text-sm text-ink/60">October 31st, 2023</p>
            </div>
          </div>
        </MotionSection>

        <MotionSection id="quote" {...fadeUp} className="section-shell py-20">
          <SectionHeader eyebrow="Only takes 2 minutes" title="Schedule Your Clean">
            Provide your details so we can support you with a clean home.
          </SectionHeader>
          <QuoteForm />
        </MotionSection>

        <MotionSection id="contact" {...fadeUp} className="bg-white py-20">
          <div className="section-shell grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-center">
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-blossom-500">Contact</p>
              <h2 className="font-display text-4xl font-bold text-ink md:text-5xl">Get In Touch</h2>
              <p className="mt-4 text-lg leading-8 text-ink/70">
                Ready for a sparkling clean space? Contact us today!
              </p>
            </div>
            <div className="grid gap-4">
              <a href="mailto:stephsglowingcleans@gmail.com" className="glass flex items-center gap-4 rounded-2xl p-5 font-bold text-ink">
                <Mail className="h-5 w-5 text-blossom-500" />
                stephsglowingcleans@gmail.com
              </a>
              <div className="glass flex items-center gap-4 rounded-2xl p-5 font-bold text-ink">
                <MapPin className="h-5 w-5 text-blossom-500" />
                Brisbane, Australia
              </div>
              <div className="flex gap-3">
                <a href="#quote" className="rounded-full bg-blossom-400 px-6 py-3 text-sm font-bold text-white shadow-glow">Contact Us</a>
                <a href="https://www.instagram.com/" className="rounded-full bg-blossom-100 px-6 py-3 text-sm font-bold text-blossom-500">Instagram</a>
                <a href="https://www.facebook.com/" className="rounded-full bg-blossom-100 px-6 py-3 text-sm font-bold text-blossom-500">Facebook</a>
              </div>
            </div>
          </div>
        </MotionSection>
      </main>

      <footer className="bg-ink px-4 py-10 text-white">
        <div className="section-shell flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="rounded-2xl bg-white p-4">
            <BrandMark />
          </div>
          <div className="text-sm text-white/70">
            <a href="mailto:stephsglowingcleans@gmail.com" className="font-semibold text-white">
              stephsglowingcleans@gmail.com
            </a>
            <p className="mt-2">Instagram · Facebook</p>
            <p className="mt-2">©2023 by Steph&apos;s Glowing Cleans</p>
          </div>
        </div>
      </footer>
    </>
  );
}
