'use client'

import { motion } from "framer-motion";
import Link from 'next/link'
import {
  CheckCircle, 
  Zap, TrendingUp, BarChart3,
  Rocket, DollarSign, Code2, Instagram, BadgeDollarSign, MessageCircle, MapPin, Layers,
  Smartphone,
  Bot,
  Settings,
  Clock,
} from "lucide-react"
import { FaWhatsapp } from "react-icons/fa";
import AnimatedReviews from './AnimatedReviews'
import Image from "next/image"
import ProjectCarousel from '@/components/ProjectCarousel'
import WorkStoriesBand from '@/components/seo/WorkStoriesBand'
// import MarqueeCards from '@/components/MarqueeCards'
import FunnelUI from "@/components/FunnelUI";
import HeroSectionV2 from "@/components/HeroSection";
import ImageCompare from "@/components/ImageCompare";
import Brands from "@/components/Brands";
import { track } from "@/lib/analytics";
import { business } from "@/lib/business";


const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What services does Digital Product Solutions offer in Kerala?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Digital Product Solutions is a registered MSME IT company in Trivandrum, Kerala. We specialize in custom software development, mobile app development (Android & iOS), search engine optimization (SEO), social media management, WhatsApp Business API automation, and custom AI chatbot systems."
      }
    },
    {
      "@type": "Question",
      "name": "How long does it take to deploy a website or custom app?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A small website can often launch sooner than an app or custom platform. We agree a timeline after reviewing page count, content, integrations and when you can review the work."
      }
    },
    {
      "@type": "Question",
      "name": "Why are your software and SEO pricing packages so affordable?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Starting prices are published on the pricing page: websites from ₹5,000, SEO from ₹5,000 a month, and custom software from ₹15,000. Your figure depends on scope. There is no countdown and no limited slot count."
      }
    },
    {
      "@type": "Question",
      "name": "Do you provide direct communication with developers?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. We eliminate bloated corporate structures and junior account managers. Our clients get direct WhatsApp communication with our founder and lead developer, Adarsh, ensuring rapid feedback and transparency."
      }
    },
    {
      "@type": "Question",
      "name": "Do you serve businesses outside of Trivandrum?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, we serve businesses all across Kerala, including Kochi, Kollam, Kozhikode, Kannur, Palakkad, Kottayam, and Thrissur, as well as select international clients."
      }
    }
  ]
};

const businessResults = [
  "We automate your repetitive business processes & save daily operational hours",
  "We generate enquiries through local SEO and paid ads when those services are scoped",
  "We engineer custom, scalable software & mobile applications for your exact operations",
  "We help Kerala businesses appear in Google Search and Maps with honest SEO work — not guaranteed #1 rankings",
  "We deploy custom WhatsApp chatbots & AI tools to capture and qualify leads 24/7",
  "We provide direct developer WhatsApp access for instant support and updates"
]


const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Home() {
  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    <div className="min-h-screen flex flex-col "
      style={{
        pointerEvents: "auto",
        background: `
          radial-gradient(ellipse 70% 50% at 85% 20%, rgba(219,234,254,0.55) 0%, transparent 60%),
          radial-gradient(ellipse 50% 60% at 10% 80%, rgba(191,219,254,0.4) 0%, transparent 55%),
          radial-gradient(ellipse 40% 40% at 50% 5%,  rgba(239,246,255,0.7) 0%, transparent 50%)
        `,
      }}>


      <HeroSectionV2 />


      {/* Official, unmodified badge issued by the active Hostinger Agency Partner Program. */}
      <section aria-labelledby="hosting-partnership-heading" className="px-6 py-8 sm:py-10">
        <div className="mx-auto max-w-6xl rounded-2xl border border-gray-200 bg-white px-5 py-6 shadow-sm sm:px-8 md:flex md:items-center md:gap-10">
          <div className="flex shrink-0 justify-center md:w-64">
            <Image
              src="/brands/hostinger-partner.svg"
              alt="Hostinger Partner — verified partner badge"
              width={240}
              height={90}
              className="h-auto w-56 sm:w-60 max-w-full"
            />
          </div>
          <div className="mt-5 text-center md:mt-0 md:text-left">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-indigo-600">Technology partnership</p>
            <h2 id="hosting-partnership-heading" className="text-xl sm:text-2xl font-bold text-gray-900">
              Verified Hostinger Partner
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-base">
              Digital Product Solutions is an active Hostinger Agency Partner. We help businesses in Kerala and beyond choose suitable web hosting, deploy websites and e-commerce stores, configure domains and SSL, and plan ongoing website maintenance.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-semibold md:justify-start">
              <Link href="/website-development-kerala" className="text-indigo-700 hover:underline">Website development <span aria-hidden="true">→</span></Link>
              <Link href="/website-maintenance-kerala" className="text-indigo-700 hover:underline">Website maintenance <span aria-hidden="true">→</span></Link>
              <Link href="/contact" className="text-gray-900 hover:underline">Discuss your hosting needs <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </div>
      </section>

      <div className="relative pointer-events-auto">
        <FunnelUI />
      </div>

      {/* <section className="w-full text-white py-14">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 text-center">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                viewport={{ once: true }}
                className="flex flex-col items-center hover:scale-105 transition-all duration-300"
              >
                {stat.custom ? (
                  <span className="text-3xl md:text-4xl font-bold text-yellow-400">
                    {stat.custom}
                  </span>
                ) : (
                  <Counter value={stat.value ?? 0} suffix={stat.suffix || ""} />
                )}
                <span className="text-sm md:text-base text-gray-300 mt-2">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}

      <ProjectCarousel />

      <WorkStoriesBand slugs={["buildwellz", "crystal-knot-films", "squeeze-berriez"]} />

      <div className="relative w-screen left-1/2 -translate-x-1/2">
        <ImageCompare
          before="/img/projects/funnel-before.jpg"
          after="/img/projects/funnel-after.jpg"
          className="w-full h-[80vh]"
        />
      </div>


      <section id="services" className="py-10 text-black relative overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute w-[900px] h-[900px] bg-gradient-to-r from-blue-400/30 to-cyan-300/20 rounded-full blur-3xl top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2" />

          <div className="absolute w-[900px] h-[900px] bg-gradient-to-r from-purple-400/30 to-pink-300/20 rounded-full blur-3xl top-1/2 left-2/3 -translate-x-1/2 -translate-y-1/2" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-14"
          >
            <h2 className="font-bold text-gray-900 leading-tight
        text-xl sm:text-2xl md:text-2xl lg:text-3xl xl:text-4xl 
        max-w-5xl md:max-w-3xl mx-auto">
              Everything Your Kerala Business Needs
              <span className="block text-blue-500">Under One Roof</span>
            </h2>
            <p className="mt-3 sm:mt-4 text-gray-600 leading-relaxed
        text-sm sm:text-lg md:text-lg lg:text-xl 
        max-w-4xl md:max-w-3xl mx-auto">
              Explore the six service areas we offer to businesses in Kerala and overseas.
              Starting prices below are the ones published on this site. The estimate depends on scope.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {[
              { icon: Code2, title: "Software Development", desc: "Custom web apps, dashboards, booking systems and business platforms built specifically for Kerala businesses.", price: "From ₹15,000", link: "/software-development" },
              { icon: Smartphone, title: "App Development", desc: "Android and iOS mobile apps for Kerala businesses — restaurants, shops, clinics and delivery services.", price: "From ₹25,000", link: "/app-development-kerala" },
              { icon: TrendingUp, title: "SEO Services", desc: "Technical SEO, local pages and Google Business Profile support for Kerala businesses. No ranking guarantee.", price: "From ₹5,000/month", link: "/seo-services" },
              { icon: Instagram, title: "Social Media Management", desc: "Instagram, Facebook and WhatsApp marketing handled for you. Daily posts and audience growth.", price: "From ₹3,000/month", link: "/social-media-management" },
              { icon: Settings, title: "Business Automation", desc: "Automate WhatsApp replies, order tracking and invoice generation, with support agreed in your scope.", price: "From ₹10,000", link: "/business-automation" },
              { icon: Bot, title: "AI-Powered Solutions", desc: "AI chatbots, smart recommendations and automation systems for Kerala businesses.", price: "From ₹12,000", link: "/ai-powered-solutions" },
            ].map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="bg-white/70 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-gray-200 hover:border-blue-400 transition-all duration-300 hover:-translate-y-2 group"
                >
                  <div className="mb-6 w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-400/20 group-hover:scale-110 transition duration-300">
                    <Icon className="w-7 h-7 text-violet-400 group-hover:text-blue-400 transition duration-300" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-gray-400 text-sm mb-5">{service.desc}</p>
                  <div className="bg-gradient-to-r from-blue-600 to-purple-500 bg-clip-text text-transparent font-bold mb-4">{service.price}</div>
                  <a href={service.link} className="bg-gradient-to-r from-blue-600 to-purple-500 bg-clip-text text-transparent text-sm font-medium hover:text-red-400 transition">{service.title} →</a>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-bold mb-6">Need a Custom Solution?</h3>
          <p className="text-gray-500 mb-8 max-w-2xl mx-auto">
            Every business is unique. We create tailored digital solutions that fit your specific needs and goals.
          </p>
          <Link
            href="/book"
            className="inline-flex items-center bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white hover:text-black font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105"
          >
            Discuss Custom Solution
            <Rocket className="ml-2 w-5 h-5" />
          </Link>
        </motion.div>
      </section>

      <section className="py-10 px-4 bg-gray-50 border-y border-gray-100">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">Need a price range, not another long article?</h2>
          <p className="text-gray-600 text-sm md:text-base mb-5">
            The calculator uses the packages already on /pricing. It is not a quote. Then read a real project story if you want proof.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/website-cost-calculator" className="inline-flex justify-center px-6 py-3 rounded-xl bg-gray-900 text-white font-semibold hover:bg-gray-800">
              Website cost calculator
            </Link>
            <Link href="/work" className="inline-flex justify-center px-6 py-3 rounded-xl border border-gray-300 font-semibold hover:bg-white">
              Honest project stories
            </Link>
          </div>
        </div>
      </section>

      {/* ===== INDUSTRIES WE SERVE ===== */}
      <section id="industries" className="py-16 px-4 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.06),transparent_60%)] pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <span className="inline-block bg-blue-100 text-blue-600 text-sm px-4 py-1 rounded-full mb-4 font-medium">Industries We Serve</span>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Digital Solutions for Every <span className="text-blue-600">Kerala Industry</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-sm md:text-base">
              We build websites, apps, automation and marketing systems for specific Kerala industries — so everything we deliver is already optimised for your market.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { icon: "🏥", name: "Hospitals & Clinics", link: "/website-development-for-hospitals-clinics-kerala" },
              { icon: "🏨", name: "Hotels & Resorts", link: "/website-development-for-hotels-resorts-kerala" },
              { icon: "🍽️", name: "Restaurants", link: "/restaurant-website-online-ordering-kerala" },
              { icon: "🛒", name: "E-commerce", link: "/ecommerce-website-development-kerala" },
              { icon: "🏗️", name: "Construction", link: "/construction-website-development-kerala" },
              { icon: "🏫", name: "Schools", link: "/school-education-management-software-kerala" },
            ].map((ind, i) => (
              <Link
                key={i}
                href={ind.link}
                className="flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-2xl border border-gray-100 hover:border-blue-400 hover:bg-blue-50 hover:shadow-md transition-all duration-300 group text-center"
              >
                <span className="text-3xl">{ind.icon}</span>
                <span className="text-xs font-medium text-gray-700 group-hover:text-blue-600 leading-tight">{ind.name}</span>
              </Link>
            ))}
          </div>
          <p className="text-center text-sm font-semibold text-gray-700 mt-10 mb-4">Industry CRM &amp; lead management</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { icon: "🏠", name: "Real Estate", link: "/real-estate-crm-lead-management-kerala" },
              { icon: "🚌", name: "Travel", link: "/travel-agency-crm-kerala" },
              { icon: "🎓", name: "Admissions", link: "/education-admission-crm-kerala" },
              { icon: "🚗", name: "Car dealers", link: "/car-dealer-crm-kerala" },
              { icon: "💍", name: "Wedding", link: "/wedding-planner-crm-kerala" },
              { icon: "📷", name: "Photography", link: "/photography-crm-kerala" },
              { icon: "🛋️", name: "Interior", link: "/interior-design-crm-kerala" },
              { icon: "💪", name: "Gyms", link: "/gym-crm-kerala" },
              { icon: "🪑", name: "Furniture", link: "/furniture-crm-kerala" },
            ].map((ind) => (
              <Link
                key={ind.link}
                href={ind.link}
                className="flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-2xl border border-gray-100 hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transition-all duration-300 group text-center"
              >
                <span className="text-3xl">{ind.icon}</span>
                <span className="text-xs font-medium text-gray-700 group-hover:text-orange-700 leading-tight">{ind.name}</span>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/crm-software-kerala" className="text-orange-700 text-sm font-medium hover:underline">
              All CRM landing pages (if you are searching a specific industry) →
            </Link>
          </div>
        </div>
      </section>

      <motion.div
        className="px-4 relative overflow-hidden bg-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        {/* 🌈 BACKGROUND GLOW */}
        <div className="absolute inset-0 z-0 pointer-events-none">

          {/* BLUE GLOW */}
          <div className="absolute w-[700px] h-[700px] 
      bg-blue-400/30 rounded-full blur-3xl 
      top-1/2 left-1/3 
      -translate-x-1/2 -translate-y-1/2" />

          {/* PURPLE GLOW */}
          <div className="absolute w-[700px] h-[700px] 
      bg-purple-400/30 rounded-full blur-3xl 
      top-1/2 left-2/3 
      -translate-x-1/2 -translate-y-1/2" />
        </div>

        {/* 🌫️ FADE EDGES */}
        <div className="absolute inset-0 z-[1] pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white/70 to-transparent" />
          <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white/70 to-transparent" />
          <div className="absolute top-0 left-0 h-full w-24 bg-gradient-to-r from-white/70 to-transparent" />
          <div className="absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-white/70 to-transparent" />
        </div>

        <div className="container mx-auto relative z-10">

          <section id="why-us" className="py-10 relative">
            <div className="max-w-6xl mx-auto px-6">

              {/* HEADER */}
              <div className="text-center max-w-2xl mx-auto mb-20">
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 tracking-tight">
                  Why <span className="text-red-500">Businesses</span> Choose
                  <span className="block text-blue-600 font-bold mt-3">
                    Digital Product Solutions
                  </span>
                </h2>
                <p className="mt-6 text-gray-500 text-lg leading-relaxed">
                  We're not a bloated agency with layers of communication.
                  We are Kerala builders who design and deploy the solutions your business needs.
                </p>
              </div>

              {/* CARDS */}
              <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  { title: "Talk Directly to the Developer", desc: "No account managers or sales reps. You WhatsApp Adarsh directly to get updates and answers immediately.", icon: MessageCircle },
                  { title: "Built for Kerala Businesses", desc: "Based in Trivandrum. We understand Kerala customers, local markets, and what actually drives growth here.", icon: MapPin },
                  { title: "Clear Delivery Timeline", desc: "Agree the first release, review dates and what you need before we start.", icon: Zap },
                  { title: "All Services in One Place", desc: "Software, apps, SEO, social media, automation and AI — all in one team.", icon: Layers },
                  { title: "Build Kerala Sellers", desc: "We build our own marketplace products. We know real execution.", icon: Rocket },
                  { title: "Transparent Pricing", desc: "No hidden fees. Clear pricing. Starting from ₹3,000/month.", icon: BadgeDollarSign },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={i}
                      className="group p-8 rounded-2xl 
                bg-white/70 backdrop-blur-md
                border border-gray-200 
                hover:border-green-500 
                shadow-lg hover:shadow-xl 
                transition-all duration-300 hover:-translate-y-2"
                    >
                      <div className="mb-6">
                        <Icon size={28} strokeWidth={1.5} className="text-gray-700 group-hover:text-green-600 transition" />
                      </div>
                      <h3 className="text-lg font-medium text-gray-900 mb-3">{item.title}</h3>
                      <p className="text-gray-500 leading-relaxed text-sm">{item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </div>
      </motion.div>

      <Brands />

      <motion.div
        className="pb-20 px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.6 }}
      >
        <div className="container mx-auto bg-gray-900 rounded-3xl overflow-hidden shadow-2xl p-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-8 text-white">Proven Results That Transform Businesses</h2>
              <div className="space-y-6">
                {businessResults.map((result, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 1.8 + index * 0.1 }}
                  >
                    <CheckCircle className="mr-4 h-6 w-6 text-green-400 mt-1 flex-shrink-0" />
                    <span className="text-gray-300 text-lg">{result}</span>
                  </motion.div>
                ))}
              </div>
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <Link href="/work" className="inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl">
                  View Case Studies
                  <BarChart3 className="ml-3 h-5 w-5" />
                </Link>
                <Link href="/contact" onClick={() => track("estimate_start", { location: "home" })} className="inline-flex items-center bg-transparent border-2 border-white hover:bg-white hover:text-gray-900 text-white font-bold py-4 px-8 rounded-full transition-all duration-300">
                  Get Your ROI Estimate
                  <DollarSign className="ml-3 h-5 w-5" />
                </Link>
              </div>
            </div>

            <div className="relative">
              <Image src="/img/AiH.png" alt="Digital business work from Digital Product Solutions" width={600} height={400} className="rounded-2xl shadow-2xl" loading="lazy" />
              <a href={business.mapsUrl} className="absolute -bottom-6 -right-6 bg-gradient-to-r from-green-600 to-blue-600 text-white p-6 rounded-xl shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">
                <div className="text-sm font-medium">Client reviews</div>
                <div className="text-lg font-bold">View on Google</div>
              </a>
              <div className="absolute -top-6 -left-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 rounded-xl shadow-xl">
                <div className="text-sm font-medium">Projects Delivered</div>
                <div className="text-2xl font-bold">70+</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <AnimatedReviews />

      {/* ===== ABOUT TEAM SECTION ===== */}
      <section id="about-summary" className="py-16 px-4 bg-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto border-t border-gray-100 pt-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-blue-100 text-blue-600 text-xs px-3 py-1 rounded-full mb-4 font-semibold uppercase tracking-wider">Our Agency Team</span>
              <h2 className="text-3xl font-bold text-gray-900 mb-6 leading-tight">
                A Dedicated Team of <span className="text-blue-600">9 Digital Creators</span> Based in Trivandrum
              </h2>
              <div className="flex items-center gap-3 mb-6">
                <Link href="/adarsh-b-s" className="relative w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border-2 border-blue-500 bg-gray-100 hover:scale-105 transition shadow-sm" title="Adarsh B S — Founder & AI Consultant">
                  <Image src="/img/adarshnew.png" alt="Adarsh B S — Founder, AI Consultant & Software Architect" fill className="object-cover" sizes="80px" />
                </Link>
                <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border border-gray-200 bg-gray-100" title="Aromal V G — Co-Founder">
                  <Image src="/img/aromalnew.png" alt="Aromal V G — Co-Founder & Full-Stack UI/UX" fill className="object-cover" sizes="80px" />
                </div>
                <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border border-gray-200 bg-gray-100" title="Midhin S — Lead Full-Stack">
                  <Image src="/img/midhin.jpg" alt="Midhin S — Lead Full-Stack Developer" fill className="object-cover" sizes="80px" />
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                Founded by <strong>Adarsh B S</strong> (Lead AI Consultant & Software Solutions Architect) alongside Co-Founder <strong>Aromal V G</strong> (UI/UX & Full-Stack Engineer), Digital Product Solutions is a registered MSME IT company in Korani, Thiruvananthapuram. Unlike solo freelancers who might vanish mid-project or bloated agencies where you get ignored, we provide direct senior developer access on every project.
              </p>
              <div className="flex flex-wrap gap-3 mb-6 text-xs">
                <Link href="/adarsh-b-s" className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100">
                  <span>Adarsh B S Profile & Work</span>
                  <span>→</span>
                </Link>
                <a href="https://adarsh.digitalproductsolutions.in/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-gray-700 hover:text-gray-900 bg-gray-100 px-3 py-1.5 rounded-full border border-gray-200">
                  <span>Portfolio (adarsh.digitalproductsolutions.in)</span>
                  <span>↗</span>
                </a>
              </div>
              <ul className="space-y-3 text-gray-700 font-medium">
                <li className="flex items-center gap-2">
                  <span className="text-blue-500 font-bold">✔</span> Direct developer WhatsApp access — no account manager filters
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500 font-bold">✔</span> Full-stack capability (Next.js, Flutter, Python AI, Odoo)
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500 font-bold">✔</span> Locally owned and operated in Trivandrum, Kerala
                </li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 border border-blue-100 p-8 rounded-3xl relative">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Core Agency Benchmarks</h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                  <div className="text-3xl font-extrabold text-blue-600 mb-1">9</div>
                  <div className="text-xs text-gray-500 uppercase font-semibold">Team Members</div>
                </div>
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                  <div className="text-3xl font-extrabold text-blue-600 mb-1">60+</div>
                  <div className="text-xs text-gray-500 uppercase font-semibold">Clients Served</div>
                </div>
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                  <div className="text-3xl font-extrabold text-blue-600 mb-1">MSME</div>
                  <div className="text-xs text-gray-500 uppercase font-semibold">Govt Registered</div>
                </div>
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                  <div className="text-3xl font-extrabold text-blue-600 mb-1">Google</div>
                  <Link href="/digital-product-solutions-reviews" className="text-xs text-gray-500 uppercase font-semibold hover:underline">Read Reviews</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FAQ SECTION ON HOMEPAGE ===== */}
      <section id="faq" className="py-16 px-4 bg-gray-50 border-t border-gray-100">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block bg-blue-100 text-blue-600 text-xs px-3 py-1 rounded-full mb-3 font-semibold uppercase tracking-wider">Frequently Asked Questions</span>
            <h2 className="text-3xl font-bold text-gray-900">Answers to Your Questions</h2>
            <p className="text-gray-500 text-sm mt-2">Get direct facts on our timeline, pricing model, and how we deliver digital growth.</p>
          </div>
          <div className="space-y-6">
            {[
              {
                q: "What services does Digital Product Solutions offer in Kerala?",
                a: "Digital Product Solutions is a registered MSME IT company in Trivandrum. We specialize in custom software development, mobile app development (Android & iOS), SEO, performance marketing (Google & Meta Ads), WhatsApp Business API automation, and custom conversational AI chatbot systems."
              },
              {
                q: "How long does it take to deploy a website or custom app?",
                a: "A small website can often launch sooner than an app or custom platform. We agree a timeline after reviewing page count, content, integrations and when you can review the work."
              },
              {
                q: "Why are your software and SEO pricing packages so affordable?",
                a: "Starting prices are published on the pricing page: websites from ₹5,000, SEO from ₹5,000 a month, and custom software from ₹15,000. Your figure depends on scope. There is no countdown and no limited slot count."
              },
              {
                q: "Do you provide direct communication with developers?",
                a: "Yes. We eliminate bloated corporate structures and junior account managers. Our clients get direct WhatsApp communication with our founder and lead developer, Adarsh, ensuring rapid feedback and transparency."
              },
              {
                q: "Do you serve businesses outside of Trivandrum?",
                a: "Yes, we serve businesses all across Kerala, including Kochi, Kollam, Kozhikode, Kannur, Palakkad, Kottayam, and Thrissur, as well as select international clients."
              }
            ].map((faq, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-start gap-2">
                  <span className="text-blue-500 font-extrabold text-xl leading-none">Q.</span>
                  {faq.q}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed pl-6">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== KERALA CITIES COVERAGE ===== */}
      <section className="py-14 px-4 bg-gray-50 border-y border-gray-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">Serving Businesses Across <span className="text-blue-600">All of Kerala</span></h2>
            <p className="text-gray-500 text-sm">Based in Trivandrum — we provide digital services to every major city in Kerala.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {[
              { city: "Trivandrum", link: "/digital-marketing-trivandrum" },
              { city: "Attingal & Korani", link: "/website-development-attingal" },
              { city: "Kochi Web", link: "/web-development-kochi" },
              { city: "Kochi SEO", link: "/digital-marketing-kochi" },
              { city: "Thrissur", link: "/web-development-thrissur" },
              { city: "Malappuram", link: "/web-development-malappuram" },
              { city: "Alappuzha", link: "/web-development-alappuzha" },
              { city: "Kollam", link: "/digital-marketing-kollam" },
              { city: "Kozhikode", link: "/digital-marketing-kozhikode" },
              { city: "Kannur", link: "/seo-services-kannur" },
            ].map((c, i) => (
              <Link
                key={i}
                href={c.link}
                className="flex items-center justify-center gap-2 px-3 py-3 bg-white rounded-xl border border-gray-200 hover:border-blue-400 hover:text-blue-600 transition-all duration-200 text-sm font-medium text-gray-600 shadow-sm hover:shadow"
              >
                <span className="text-base">📍</span>{c.city}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SEO SEMANTIC CONTENT BLOCK ===== */}
      <section className="py-12 px-4 bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-lg font-bold text-gray-800 mb-3">Kerala&apos;s Digital Growth Agency</h2>
              <p className="text-gray-500 text-sm leading-relaxed">
                <strong>Digital Product Solutions</strong> is a software development and digital marketing agency based in <strong>Trivandrum, Kerala</strong>.
                We help businesses across Kerala grow online through custom websites, mobile apps, SEO, WhatsApp automation and AI chatbots.
                We work with clients in Trivandrum, Kochi, Kollam, Kozhikode and beyond.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  "Software Development Agency",
                  "Web Development Company",
                  "AI Automation Agency",
                  "CRM Software Kerala",
                  "Odoo ERP Kerala",
                  "Dedicated Developer Squad",
                  "SEO Agency Kerala",
                  "WhatsApp Cloud API",
                ].map((tag, i) => (
                  <span key={i} className="text-xs px-3 py-1 bg-blue-50 text-blue-600 rounded-full border border-blue-100 font-medium">{tag}</span>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-800 mb-3">Specialised Services in Kerala</h2>
              <ul className="space-y-2">
                {[
                  { text: "SEO Services for Kerala Businesses", link: "/seo-services" },
                  { text: "Local SEO & Google Maps Ranking Kerala", link: "/local-seo-kerala" },
                  { text: "Digital Marketing Agency in Trivandrum", link: "/digital-marketing-trivandrum" },
                  { text: "Website Development Services Kerala", link: "/website-development-kerala" },
                  { text: "Mobile App & Android Development Kerala & Kochi", link: "/app-development-kerala" },
                  { text: "Custom Software Development Agency", link: "/software-development" },
                  { text: "Web Development Company Kerala", link: "/web-development-kerala" },
                  { text: "CRM Software Solutions Kerala", link: "/crm-software-kerala" },
                  { text: "Odoo ERP Development Kerala", link: "/odoo-erp-development-kerala" },
                  { text: "POS & GST Billing Software Kerala", link: "/pos-billing-software-kerala" },
                  { text: "Supermarket & Pharmacy Billing Software Kerala", link: "/supermarket-pharmacy-billing-software-kerala" },
                  { text: "Shopify Development Company Kerala & GCC", link: "/shopify-development-company-kerala" },
                  { text: "Hire Dedicated Indian Developers ($15/hr)", link: "/hire-indian-developers" },
                  { text: "LMS & EdTech Development Company Trivandrum", link: "/lms-development-company-kerala" },
                  { text: "Digital Product & SaaS Development Agency", link: "/saas-development-company-kerala" },
                  { text: "WordPress & WooCommerce Agency Trivandrum", link: "/wordpress-woocommerce-development-kerala" },
                  { text: "Call Center & Telecalling CRM Software", link: "/call-center-telecalling-crm-kerala" },
                  { text: "AI Automation for Businesses Kerala", link: "/ai-automation-for-businesses-kerala" },
                  { text: "Dedicated Developer Squad (Contract / Retainer)", link: "/dedicated-developer-team-kerala" },
                  { text: "Outsource Software & Web Development to India ($299+)", link: "/outsource-software-development-india" },
                  { text: "White-Label Web Development Partner India (NDA)", link: "/white-label-web-development-india" },
                  { text: "UAE (Dubai & Abu Dhabi) Software, AI & Web Hub", link: "/uae" },
                  { text: "GCC (Saudi Arabia, Qatar, Kuwait, Oman, Bahrain) Hub", link: "/gcc" },
                  { text: "Australia (Perth, Sydney, Melbourne) Tech Partner", link: "/au" },
                  { text: "United Kingdom (London & Manchester) Offshore Pod", link: "/uk" },
                  { text: "Germany / DACH Softwareentwicklung Outsourcing", link: "/de" },
                  { text: "Adarsh B S — Founder & Lead AI Consultant", link: "/adarsh-b-s" },
                  { text: "Freelance Developer Alternative (Agency Direct Access)", link: "/freelance-software-developer-kerala" },
                ].map((item, i) => (
                  <li key={i}>
                    <Link href={item.link} className="text-sm text-gray-600 hover:text-blue-600 transition flex items-center gap-2">
                      <span className="text-blue-400">→</span>{item.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-white relative overflow-hidden">
        {/* subtle background glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.08),transparent_60%)]"></div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >

            {/* Badge */}
            <div className="inline-flex items-center border border-blue-500 px-5 py-2.5 bg-blue-50 text-blue-700 rounded-full mb-8 text-sm sm:text-base font-medium shadow-sm">
              <Clock className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
              Talk to Our Kerala Team
            </div>

            {/* Heading */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-gray-900 leading-tight">
              Ready to Grow Your <br className="hidden sm:block" />
              <span className="text-blue-600">Business Online?</span>
            </h2>

            {/* Description */}
            <p className="text-sm sm:text-lg md:text-xl mb-10 text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Get a <span className="font-semibold text-blue-600">free consultation</span> —
              talk directly to our developer. No sales pitch. No pressure.
              Just honest advice on what your business actually needs.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">

              {/* WhatsApp */}
              <a
                href="https://wa.me/919400355185?text=Hi%20Adarsh%2C%20I%20want%20a%20free%20consultation"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("whatsapp_click", { location: "home" })}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 text-base font-semibold text-white bg-blue-600 rounded-xl shadow-md hover:bg-blue-400 hover:text-black hover:shadow-lg transition-all duration-300"
              >
                <FaWhatsapp className="text-lg" />
                Free Consultation
              </a>

              {/* Call */}
              <a
                href="tel:+919400355185"
                onClick={() => track("phone_click", { location: "home" })}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-gray-800 bg-gray-100 rounded-xl hover:bg-gray-200 transition-all duration-300"
              >
                📞 Call Now
              </a>
            </div>

            {/* Footer note */}
            <p className="text-xs sm:text-sm text-gray-500">
              📍 Korani, Thiruvananthapuram district, Kerala · Serving Kerala · WhatsApp +91 94003 55185
            </p>

          </motion.div>
        </div>
      </section>

      {/* <section className="bg-gray-900 py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Digital Product Solutions - Your Complete Digital Transformation Partner</h2>
            <p className="text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Software development and digital marketing company based in Thiruvananthapuram (Trivandrum), Kerala.
            </p>
            <p className="mt-4 font-semibold text-blue-400">Serving businesses in Kerala and overseas.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-sm text-gray-400">
            <div>AI Agent Development</div>
            <div>Custom SaaS Solutions</div>
            <div>Meta Ads Management</div>
            <div>SEO Services India</div>
            <div>Chatbot Integration</div>
            <div>Web Development</div>
            <div>Digital Marketing</div>
            <div>Business Automation</div>
          </div>
        </div>
      </section> */}
    </div>
    </>
  )
}