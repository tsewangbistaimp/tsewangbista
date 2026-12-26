import {
  ArrowUpRight, Bot, Building2, CheckCircle2, Code2, Gift, Github, Globe2, Hotel, Instagram, Layers3, Linkedin, Mail, MapPin,
  MessageCircle, MountainSnow, ShoppingBag, Sparkles, Sprout, Star, Target, TrendingUp
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import FreePortfolioPopup from "../components/FreePortfolioPopup";
import LeadCta from "../components/LeadCta";
import MotionLayer from "../components/MotionLayer";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import OrderForm from "./OrderForm";
import "./home.css";

const metrics = [
  ["10+", "Skill Domains"],
  ["7", "Industries"],
  ["5", "Languages"]
];

const skills = [
  "Full-Stack Web Development",
  "Node.js",
  "Tailwind CSS",
  "Figma",
  "UI/UX Design",
  "User Experience & Interface Design",
  "AI Marketing",
  "Digital Marketing",
  "Business Operations",
  "Connecting Business & Technology",
  "Learning: Flutter",
  "Learning: Android Studio",
  "Learning: Mobile App Development"
];

const services = [
  {
    icon: Code2,
    title: "Web Development",
    body: "Modern websites, portfolio systems, landing pages, dashboards, and scalable web apps with clean code.",
    href: "/services/web-development"
  },
  {
    icon: Bot,
    title: "AI Marketing Systems",
    body: "AI content workflows, lead funnels, automations, campaign ideas, and smarter growth operations.",
    href: "/services/ai-marketing-systems"
  },
  {
    icon: Target,
    title: "Performance Marketing",
    body: "Meta ads, social growth, email marketing, customer acquisition, and conversion-focused strategy.",
    href: "/services/performance-marketing"
  },
  {
    icon: Layers3,
    title: "UI/UX Design",
    body: "Premium interfaces, product flows, Figma design, responsive layouts, and brand-first digital experiences.",
    href: "/services/ui-ux-design"
  },
  {
    icon: Gift,
    title: "Free Portfolio",
    body: "Register for a free personal portfolio website. Fill in one simple form and we build it for you.",
    href: "/services/free-portfolio"
  },
  {
    icon: MountainSnow,
    title: "Professional Trekking Guide Portfolio",
    body: "Create your professional trekking guide portfolio and showcase your mountain guiding experience, trekking destinations, qualifications, services, detailed itineraries, and transparent trekking packages. About 10-15 minutes, 5 steps, save and continue later.",
    href: "/services/trekking-guide"
  }
];

const ventures = [
  {
    icon: ShoppingBag,
    title: "TsewangBista Shoes",
    tag: "B2B / B2C commerce",
    body: "Retail and wholesale shoe business focused on sales, sourcing, customer trust, and market growth."
  },
  {
    icon: Sprout,
    title: "Mustang Apple Farming",
    tag: "Agriculture business",
    body: "A Mustang-rooted venture connecting premium local apples with stronger branding and distribution.",
    href: "/chefs-trial-crate"
  },
  {
    icon: Hotel,
    title: "Hospitality Leadership",
    tag: "Operations & service",
    body: "Hotel management, supervision, housekeeping, barista service, and reliable guest experience.",
    href: "/proof-sprint"
  },
  {
    icon: Building2,
    title: "Jikmis Apartment",
    tag: "Serviced apartments, Boudha",
    body: "Luxury serviced studios and family apartments in Boudha, Kathmandu, with an in-house cafe, 24/7 hot water, kitchen setup, and direct booking support.",
    href: "https://jikmisapartment.tsewangbista.com/"
  },
  {
    icon: Building2,
    title: "Jikmis Apartment Management System",
    tag: "Software, apartment operations",
    body: "A front-desk system I built to run apartment operations: bookings, rooms, guests, finance, reports, and real estate investment tools in one dashboard.",
    image: "/images/jikmis-system/dashboard.jpg",
    href: "https://jikmisaptadmin.tsewangbista.com",
    featured: true
  },
  {
    icon: Building2,
    title: "Jikmis LifeMatch",
    tag: "Lifestyle-based home matching (prototype)",
    body: "A platform idea that matches people with homes and stays by lifestyle: commute, budget, routine and nearby places give a 0-100% match score, while owners and staff manage listings in one place.",
    image: "/images/jikmis-lifematch.svg",
    href: "https://jikmislifesteylematch.vercel.app/index.html#about"
  },
  {
    icon: Building2,
    title: "Grahak Manager",
    tag: "AI lead-to-customer system",
    body: "AI brings in leads, and the system helps turn them into customers.",
    image: "/images/grahak-manager.svg",
    href: "https://graham-manager-workflow.vercel.app"
  },
  {
    icon: Building2,
    title: "Himalayan Lion Tours & Trekking",
    tag: "Mustang trekking, website",
    body: "Website for private and small-group treks in Upper and Lower Mustang and the Annapurna region, led by Karma, a guide from Mustang guiding travellers since 2019.",
    image: "/images/himalayan-lion-tours.svg",
    href: "https://karmabistarepo-l4k4.vercel.app"
  }
];

const buildingToward = [
  {
    icon: MapPin,
    title: "Lifestyle-Matching Real Estate Platform",
    tag: "Future project",
    body: "I'm exploring a real estate platform designed to help people find apartments and properties that match their lifestyles, preferences, budgets, and everyday needs. Rather than focusing only on property listings, the idea is to make property discovery more personalized by considering factors such as location, affordability, amenities, accessibility, and the way people want to live."
  },
  {
    icon: Building2,
    title: "Complete Apartment Management System",
    tag: "Future project",
    body: "Drawing on my experience managing apartment operations, I aim to develop an integrated apartment management system that brings essential workflows into one platform. The vision includes room and booking management, tenant information, payments, income and expense tracking, maintenance requests, reporting, and customer communication. The goal is to make apartment operations more organized, efficient, and easier to manage as a business grows."
  }
];

const portfolio = [
  {
    title: "AI Growth Engine",
    type: "Marketing Automation",
    body: "A modern lead and content workflow for faster campaign execution.",
    image: "/images/tsewang-bista-ai-growth-engine.jpg"
  },
  {
    title: "Shoe Commerce System",
    type: "Business Operations",
    body: "Order collection, customer communication, and business pipeline structure."
  },
  {
    title: "Luxury Portfolio UI",
    type: "Web / UI Design",
    body: "Premium personal brand presentation for clients, partners, investors, and employers."
  },
  {
    title: "30-Day Lead Flow Sprint",
    type: "Marketing Offer / Landing Page",
    body: "A done-for-you lead system: Meta Ads, a high-converting landing page, and automated follow-up that turns cold traffic into real leads.",
    href: "/lead-flow-sprint"
  }
];

const experiences = [
  "Manages apartment and café businesses alongside BSc (Hons) Computing studies",
  "Software and web developer with React, Next.js, Node.js, and SQL",
  "AI marketing specialist for content, funnels, and automation",
  "Hospitality professional across hotel operations and service",
  "Sales-focused operator across retail, wholesale, and customer growth"
];

const testimonials = [
  {
    quote: "A rare mix of technical skill, business thinking, and hands-on execution.",
    name: "Business Partner"
  },
  {
    quote: "Tsewang understands both digital presence and real-world customer experience.",
    name: "Client Perspective"
  }
];

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/tsewang-bista-a62227310/", icon: Linkedin },
  { label: "GitHub", href: "https://github.com/tsewangbistaimp", icon: Github },
  { label: "Instagram", href: "https://www.instagram.com/wan_geh/", icon: Instagram }
];

/** A card that is a link when it has somewhere to go: same-site, new tab, or plain. */
function MaybeLink({ href, className, children }: { href?: string; className: string; children: ReactNode }) {
  if (!href) return <article className={className} data-reveal>{children}</article>;
  if (href.startsWith("/")) return <Link className={className} href={href} data-reveal>{children}</Link>;
  return <a className={className} href={href} target="_blank" rel="noreferrer" data-reveal>{children}</a>;
}

export default function Home() {
  return (
    <main className="hm" id="top">
      <SiteHeader />

      <section className="hm-hero">
        <div className="hm-hero-photo">
          <Image src="/images/tsewang-bista-profile.jpeg" alt="Tsewang Bista" fill sizes="(max-width: 899px) 100vw, 60vw" priority data-parallax />
        </div>
        <div className="hm-hero-in">
          <p className="hm-hero-text">
            I&apos;m a BSc (Hons) Computing student passionate about building digital products that connect technology,
            business, and user experience.
          </p>
          <div className="hm-hero-title">
            <p className="eyebrow">Hello, I&apos;m</p>
            <h1><span><i>Tsewang </i></span><span><i>Bista.</i></span></h1>
            <p className="hm-hero-role">Full-Stack Developer | UI/UX Designer | AI Marketing | Small Business Owner</p>
          </div>
          <div className="hm-hero-side">
            <p className="hm-available"><span /> Available for clients, partners, investors, and opportunities</p>
            <div className="hero-actions">
              <a className="button primary" href="#work">My Services <ArrowUpRight size={18} /></a>
              <LeadCta label="Contact Us" context="Homepage — Contact Us" variant="secondary" />
            </div>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((n) => (
            <span key={n}>
              Web Development <i>+</i> UI/UX Design <i>+</i> AI Marketing <i>+</i> Trekking Guide <i>+</i> Business Ventures <i>+</i>{" "}
            </span>
          ))}
        </div>
      </div>

      <section id="about" className="section-shell">
        <div className="hm-split">
          <div className="hm-sticky" data-reveal>
            <p className="eyebrow">About Me</p>
            <h2>I turn ambition into digital products, growth systems, and real business momentum.</h2>
            <dl className="hm-stats">
              {metrics.map(([value, label]) => (
                <div key={label}><dt>{label}</dt><dd data-count>{value}</dd></div>
              ))}
            </dl>
          </div>
          <div className="hm-prose" data-reveal>
            <p>
              I&apos;m a BSc (Hons) Computing student passionate about building digital products that connect technology,
              business, and user experience. My focus is on transforming ideas into practical, user-centered solutions
              that solve real-world problems and create meaningful value.
            </p>
            <p>
              My technical interests span full-stack web development, UI/UX design, artificial intelligence, and digital
              marketing. I work with modern development technologies such as Node.js and Tailwind CSS, use Figma to
              explore interface design and user experiences, and continuously develop my understanding of building
              functional, intuitive digital products.
            </p>
            <p>
              Alongside my studies, I manage apartment and café businesses, gaining practical experience in business
              operations, customer relationships, hospitality, and digital marketing. This experience allows me to
              understand real business challenges and explore how software, AI, and automation can simplify operations,
              improve customer experiences, and support sustainable growth.
            </p>
            <p>
              I&apos;m also expanding my development skills into mobile applications, currently learning Flutter and
              Android Studio to explore cross-platform app development and build solutions that extend beyond the web.
            </p>
            <h3>My Approach</h3>
            <p>
              I believe technology is most valuable when it addresses genuine problems. By combining software
              development, thoughtful design, AI-driven marketing, and practical business experience, I aim to create
              digital products that are useful, accessible, and built around real user needs.
            </p>
            <p>
              I&apos;m committed to continuous learning, experimenting with emerging technologies, and developing my
              skills through practical projects. As I progress in my computing degree, I want to deepen my expertise in
              full-stack development, mobile applications, AI, and real estate technology.
            </p>
            <p>
              My vision is to bridge the gap between business and technology by building intelligent, user-focused
              digital solutions that improve how people live, work, and manage their businesses.
            </p>
          </div>
        </div>
        <div className="hm-grid hm-facts">
          <article className="ui-card" data-reveal><Globe2 size={24} /><h3>Kathmandu, Nepal</h3><p>Mustang origin with a global digital mindset.</p></article>
          <article className="ui-card" data-reveal><TrendingUp size={24} /><h3>Business Builder</h3><p>Sales, e-commerce, operations, and customer growth.</p></article>
          <article className="ui-card" data-reveal><Sparkles size={24} /><h3>AI + Creativity</h3><p>Marketing systems, content workflows, and automation.</p></article>
        </div>
      </section>

      <section id="skills" className="section-shell">
        <div className="hm-heading" data-reveal>
          <p className="eyebrow">Core Stack</p>
          <h2>Skills built for modern execution.</h2>
        </div>
        <ul className="hm-chips" data-reveal>
          {skills.map((skill) => <li key={skill}>{skill}</li>)}
        </ul>
      </section>

      <section id="work" className="section-shell">
        <div className="hm-heading" data-reveal>
          <p className="eyebrow">What I Do</p>
          <h2>Services</h2>
        </div>
        <div className="hm-grid">
          {services.map(({ icon: Icon, title, body, href }) => (
            <Link className="ui-card hm-service" href={href} key={title} data-reveal>
              <span className="hm-icon"><Icon size={22} /></span>
              <h3>{title}</h3>
              <p>{body}</p>
              <ArrowUpRight className="hm-arrow" size={20} />
            </Link>
          ))}
        </div>
      </section>

      <section id="projects" className="section-shell">
        <div className="hm-heading" data-reveal>
          <p className="eyebrow">Selected Work</p>
          <h2>Featured Projects</h2>
        </div>
        <div className="hm-projects">
          {portfolio.map((item) => (
            <MaybeLink className="ui-card hm-project" href={item.href} key={item.title}>
              {item.image ? (
                <div className="hm-shot"><Image src={item.image} alt={`${item.title} preview`} fill sizes="(max-width: 899px) 92vw, 560px" /></div>
              ) : null}
              <div>
                <span className="ui-badge">{item.type}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
              {item.href ? <ArrowUpRight className="hm-arrow" size={22} /> : null}
            </MaybeLink>
          ))}
        </div>
      </section>

      <section id="ventures" className="section-shell">
        <div className="hm-heading" data-reveal>
          <p className="eyebrow">Business Ventures</p>
          <h2>Technology meets real-world business.</h2>
        </div>
        <div className="hm-grid">
          {ventures.map(({ icon: Icon, title, tag, body, href, image, featured }) => (
            <MaybeLink className={`ui-card hm-venture${featured ? " is-featured" : ""}`} href={href} key={title}>
              {image ? (
                <div className="hm-shot"><Image src={image} alt={`${title} screenshot`} fill sizes={featured ? "(max-width: 899px) 92vw, 760px" : "(max-width: 899px) 92vw, 380px"} /></div>
              ) : <span className="hm-icon"><Icon size={22} /></span>}
              <span className="ui-badge">{tag}</span>
              <h3>{title}</h3>
              <p>{body}</p>
              {href ? <span className="hm-link">{href.startsWith("/") ? "View Details" : "Visit site"} <ArrowUpRight size={16} /></span> : null}
            </MaybeLink>
          ))}
        </div>
      </section>

      <section className="section-shell">
        <div className="hm-heading" data-reveal>
          <p className="eyebrow">What I&apos;m Building Toward</p>
          <h2>Connecting real estate, technology, and business operations.</h2>
          <p>My long-term direction is to connect real estate, technology, and business operations through practical digital platforms.</p>
        </div>
        <div className="hm-grid hm-two">
          {buildingToward.map(({ icon: Icon, title, tag, body }) => (
            <article className="ui-card hm-venture" key={title} data-reveal>
              <span className="hm-icon"><Icon size={22} /></span>
              <span className="ui-badge">{tag}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="services" className="section-shell hm-split">
        <div data-reveal>
          <p className="eyebrow">Experience</p>
          <h2>Professional range with hands-on execution.</h2>
        </div>
        <ul className="hm-list" data-reveal>
          {experiences.map((item) => <li key={item}><CheckCircle2 size={20} /><span>{item}</span></li>)}
        </ul>
      </section>

      <section className="section-shell">
        <div className="hm-heading" data-reveal>
          <p className="eyebrow">Testimonials</p>
          <h2>Trusted for sharp thinking and reliable execution.</h2>
        </div>
        <div className="hm-grid hm-two">
          {testimonials.map((testimonial) => (
            <figure className="ui-card hm-quote" key={testimonial.name} data-reveal>
              <div className="hm-stars" role="img" aria-label="5 out of 5 stars">
                {[1, 2, 3, 4, 5].map((star) => <Star key={star} size={16} fill="currentColor" />)}
              </div>
              <blockquote>&quot;{testimonial.quote}&quot;</blockquote>
              <figcaption>{testimonial.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="orders" className="section-shell hm-split">
        <div className="hm-sticky" data-reveal>
          <p className="eyebrow">Order Inquiry</p>
          <h2>Place a shoe, apple, or business inquiry order.</h2>
          <p>Orders are sent straight to contact@tsewangbista.com so I can follow up quickly.</p>
        </div>
        <div data-reveal><OrderForm /></div>
      </section>

      <section id="contact" className="section-shell">
        <div className="hm-contact" data-reveal>
          <div>
            <p className="eyebrow">Contact Me</p>
            <h2>Let&apos;s build something premium together.</h2>
            <p>
              Available for web development, UI/UX design, AI marketing, business partnerships, and serious growth
              conversations.
            </p>
          </div>
          <div className="hm-contact-links">
            <a href="mailto:contact@tsewangbista.com"><Mail size={18} /> contact@tsewangbista.com</a>
            <a href="https://wa.me/9779862568506" target="_blank" rel="noreferrer"><MessageCircle size={18} /> +977 9862568506</a>
            <span><MapPin size={18} /> Kathmandu, Nepal</span>
            <div className="hm-social">
              {socials.map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}><Icon size={20} /></a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
      <MotionLayer />
      <FreePortfolioPopup />
    </main>
  );
}
