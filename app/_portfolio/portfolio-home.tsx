"use client";

import {
  ArrowUpRight,
  Bot,
  Building2,
  CheckCircle2,
  Code2,
  Gift,
  Github,
  Globe2,
  Hotel,
  Instagram,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  MapPin,
  MessageCircle,
  MountainSnow,
  PackageCheck,
  ShoppingBag,
  Sparkles,
  Sprout,
  Star,
  Target,
  TrendingUp,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import LeadCta from "../components/LeadCta";
import FreePortfolioPopup from "../components/FreePortfolioPopup";
import ThemeToggle from "../components/ThemeToggle";
import MotionLayer from "../components/MotionLayer";

const navItems = ["About", "Skills", "Work", "Services", "Orders", "Contact"];

const navIcons = {
  About: Target,
  Skills: Sparkles,
  Work: Layers3,
  Services: Code2,
  Orders: PackageCheck,
  Contact: MessageCircle
};

const metrics = [
  ["10+", "Skill Domains"],
  ["7", "Industries"],
  ["5", "Languages"]
];

const heroServiceBadges = [
  { icon: Code2, label: "Web Development" },
  { icon: Bot, label: "AI Marketing Systems" },
  { icon: Target, label: "Performance Marketing" },
  { icon: Layers3, label: "UI/UX Design" }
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
    href: "https://jikmisaptadmin.tsewangbista.com"
  }
  ,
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

type OrderStatus = "idle" | "sending" | "success" | "error";

export default function Home() {
  const router = useRouter();
  const [orderStatus, setOrderStatus] = useState<OrderStatus>("idle");
  const [orderMessage, setOrderMessage] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const supportsFinePointer = window.matchMedia("(pointer: fine)").matches;
    const moveGlow = (event: PointerEvent) => {
      document.documentElement.style.setProperty("--mouse-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--mouse-y", `${event.clientY}px`);
    };

    const revealTargets = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    // Cursor glow disabled for performance (it forced a repaint on every mouse move).
    void supportsFinePointer;
    void moveGlow;
    revealTargets.forEach((target) => observer.observe(target));

    return () => {
      observer.disconnect();
    };
  }, []);

  async function handleOrderSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setOrderStatus("sending");
    setOrderMessage("Submitting your order...");

    const form = event.currentTarget;
    const formEndpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

    if (!formEndpoint) {
      setOrderStatus("error");
      setOrderMessage(
        "Order system is not configured yet. Please set NEXT_PUBLIC_FORMSPREE_ENDPOINT."
      );
      return;
    }

    const formData = new FormData(form);

    try {
      const response = await fetch(formEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData
      });

      if (!response.ok) {
        const result = (await response.json().catch(() => null)) as { message?: string } | null;
        throw new Error(result?.message || "Order could not be submitted.");
      }

      setOrderStatus("success");
      setOrderMessage("Order received. It has been sent to contact@tsewangbista.com.");
      form.reset();
      router.push(`/thank-you?service=${encodeURIComponent("Order Inquiry")}`);
    } catch (error) {
      setOrderStatus("error");
      setOrderMessage(error instanceof Error ? error.message : "Order could not be submitted.");
    }
  }

  return (
    <main className="portfolio-shell">
      <div className="cursor-glow" aria-hidden="true" />

      <header className="site-header">
        <a className="brand" href="#top" aria-label="TsewangBistaX home" onClick={() => setIsMenuOpen(false)}>
          <Image
            src="/images/tsewangbistax-logo.png"
            alt="TsewangBistaX logo"
            width={86}
            height={44}
            sizes="72px"
            priority
          />
          <span>TsewangBistaX</span>
        </a>
        <div className="menu-group">
          <ThemeToggle />
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="main-navigation"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setIsMenuOpen((current) => !current)}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            <span>Menu</span>
          </button>
        </div>
        <nav id="main-navigation" className={isMenuOpen ? "is-open" : ""} aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsMenuOpen(false)}>
              {(() => {
                const NavIcon = navIcons[item as keyof typeof navIcons];
                return <NavIcon size={20} aria-hidden="true" />;
              })()}
              <span>{item}</span>
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <a className="nav-cta" href="#contact">
            <Mail size={16} />
            Contact
          </a>
        </div>
      </header>

      <section id="top" className="hero-banner-section section-shell">
        <div className="hero-copy" data-reveal>
          <p className="eyebrow">Hello, I&apos;m</p>
          <h1>
            Tsewang
            <span>Bista.</span>
          </h1>
          <p className="hero-role">Full-Stack Developer | UI/UX Designer | AI Marketing | Small Business Owner</p>
          <p className="hero-text">
            I&apos;m a BSc (Hons) Computing student passionate about building digital products that connect technology,
            business, and user experience.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#work">
              My Services
              <ArrowUpRight size={18} />
            </a>
            <LeadCta label="Contact Us" context="Homepage — Contact Us" variant="secondary" />
          </div>
          <div className="availability">
            <span />
            Available for clients, partners, investors, and opportunities
          </div>
        </div>

        <div className="hero-banner-visual" data-reveal>
          <Image
            src="/images/tsewang-bista-hero-banner.jpg"
            alt="Tsewang Bista — AI Digital Marketing Strategist and AI Web Design Expert"
            width={1774}
            height={887}
            className="hero-banner-image"
            sizes="(max-width: 980px) 100vw, 1140px"
            priority
          />
        </div>

        <div className="hero-banner-meta">
          <div className="floating-stats glass-card">
            {metrics.map(([value, label]) => (
              <div key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
          <div className="floating-services glass-card">
            {heroServiceBadges.map(({ icon: Icon, label }) => (
              <span key={label}>
                <Icon size={14} />
                {label}
              </span>
            ))}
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

      <section id="about" className="section-shell about-grid">
        <div data-reveal>
          <p className="eyebrow">About Me</p>
          <h2>I turn ambition into digital products, growth systems, and real business momentum.</h2>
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
          <p className="eyebrow">My Approach</p>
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
        <div className="about-cards" data-reveal>
          <article className="glass-card about-card">
            <Globe2 size={24} />
            <strong>Kathmandu, Nepal</strong>
            <span>Mustang origin with a global digital mindset.</span>
          </article>
          <article className="glass-card about-card">
            <TrendingUp size={24} />
            <strong>Business Builder</strong>
            <span>Sales, e-commerce, operations, and customer growth.</span>
          </article>
          <article className="glass-card about-card">
            <Sparkles size={24} />
            <strong>AI + Creativity</strong>
            <span>Marketing systems, content workflows, and automation.</span>
          </article>
        </div>
      </section>

      <section id="skills" className="section-shell skills-section">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">Core Stack</p>
          <h2>Skills built for modern execution.</h2>
        </div>
        <div className="skill-cloud" data-reveal>
          {skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section id="work" className="section-shell work-layout">
        <div className="services-panel glass-card" data-reveal>
          <p className="eyebrow">What I Do</p>
          <h2>Services</h2>
          <div className="services-banner">
            <Image
              src="/images/tsewang-bista-hero-banner.jpg"
              alt="AI powered digital marketing and AI web design services"
              width={1774}
              height={887}
              className="services-banner-image"
              sizes="(max-width: 980px) 90vw, 520px"
            />
          </div>
          <div className="service-list">
            {services.map(({ icon: Icon, title, body, href }) => {
              const content = (
                <>
                  <Icon size={20} />
                  <div>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                  <ArrowUpRight size={18} />
                </>
              );

              return href ? (
                <Link href={href} key={title}>
                  {content}
                </Link>
              ) : (
                <article key={title}>{content}</article>
              );
            })}
          </div>
        </div>
        <div className="portfolio-panel glass-card" data-reveal>
          <p className="eyebrow">Selected Work</p>
          <h2>Featured Projects</h2>
          <div className="portfolio-grid">
            {portfolio.map((item) => {
              const content = (
                <>
                  <div className={`project-art${item.image ? " has-image" : ""}`}>
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={`${item.title} preview`}
                        fill
                        className="project-art-image"
                        sizes="(max-width: 980px) 90vw, 420px"
                      />
                    ) : null}
                    <span>{item.type}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </>
              );

              return item.href ? (
                <Link className="portfolio-card" key={item.title} href={item.href}>
                  {content}
                </Link>
              ) : (
                <article className="portfolio-card" key={item.title}>
                  {content}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-shell venture-section">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">Business Ventures</p>
          <h2>Technology meets real-world business.</h2>
        </div>
        <div className="venture-grid">
          {ventures.map(({ icon: Icon, title, tag, body, href, image }) => {
            const isInternal = href?.startsWith("/");
            const content = (
              <>
                {image ? (
                  <Image className="venture-shot" src={image} alt={`${title} screenshot`} width={1680} height={1050} sizes="(max-width: 980px) 100vw, 380px" />
                ) : null}
                <Icon size={28} />
                <span>{tag}</span>
                <h3>{title}</h3>
                <p>{body}</p>
                {href ? (
                  <span className="venture-link">
                    {isInternal ? "View Details" : "Visit site"} <ArrowUpRight size={16} />
                  </span>
                ) : null}
              </>
            );

            if (href && isInternal) {
              return (
                <Link className="glass-card venture-card" key={title} href={href} data-reveal>
                  {content}
                </Link>
              );
            }

            return href ? (
              <a
                className="glass-card venture-card"
                key={title}
                href={href}
                target="_blank"
                rel="noreferrer"
                data-reveal
              >
                {content}
              </a>
            ) : (
              <article className="glass-card venture-card" key={title} data-reveal>
                {content}
              </article>
            );
          })}
        </div>
      </section>

      <section className="section-shell venture-section">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">What I&apos;m Building Toward</p>
          <h2>Connecting real estate, technology, and business operations.</h2>
          <p>My long-term direction is to connect real estate, technology, and business operations through practical digital platforms.</p>
        </div>
        <div className="venture-grid">
          {buildingToward.map(({ icon: Icon, title, tag, body }) => (
            <article className="glass-card venture-card" key={title} data-reveal>
              <Icon size={28} />
              <span>{tag}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="services" className="section-shell experience-section">
        <div data-reveal>
          <p className="eyebrow">Experience</p>
          <h2>Professional range with hands-on execution.</h2>
        </div>
        <div className="experience-list glass-card" data-reveal>
          {experiences.map((item) => (
            <div key={item}>
              <CheckCircle2 size={20} />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell testimonial-section">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">Testimonials</p>
          <h2>Trusted for sharp thinking and reliable execution.</h2>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((testimonial) => (
            <article className="glass-card testimonial-card" key={testimonial.name} data-reveal>
              <div className="stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={16} fill="currentColor" />
                ))}
              </div>
              <p>&quot;{testimonial.quote}&quot;</p>
              <strong>{testimonial.name}</strong>
            </article>
          ))}
        </div>
      </section>

      <section id="orders" className="section-shell order-section">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">Order Inquiry</p>
          <h2>Place a shoe, apple, or business inquiry order.</h2>
          <p>
            Orders are sent straight to contact@tsewangbista.com so I can follow up quickly.
          </p>
        </div>
        <form className="glass-card order-form" onSubmit={handleOrderSubmit} data-reveal>
          <div className="form-grid">
            <label>
              Customer Name
              <input name="customerName" type="text" placeholder="Full name" required />
            </label>
            <label>
              Customer Email
              <input name="customerEmail" type="email" placeholder="customer@example.com" required />
            </label>
            <label>
              Phone / WhatsApp
              <input name="customerPhone" type="tel" placeholder="+977..." required />
            </label>
            <label>
              Order Type
              <select name="orderType" required defaultValue="">
                <option value="" disabled>
                  Select order type
                </option>
                <option value="Shoe Order">Shoe Order</option>
                <option value="Mustang Apple Order">Mustang Apple Order</option>
                <option value="B2B / Wholesale Inquiry">B2B / Wholesale Inquiry</option>
                <option value="AI Marketing / Website Inquiry">AI Marketing / Website Inquiry</option>
                <option value="Other Business Inquiry">Other Business Inquiry</option>
              </select>
            </label>
            <label>
              Product / Service
              <input name="product" type="text" placeholder="Shoes, apples, website, ads..." required />
            </label>
            <label>
              Quantity / Budget
              <input name="quantity" type="text" placeholder="Example: 10 pairs or NPR 50,000" required />
            </label>
          </div>
          <label>
            Delivery Address / Notes
            <textarea name="notes" placeholder="Delivery address, size, product details, deadline, or notes" rows={5} required />
          </label>
          <button className="button primary" type="submit" disabled={orderStatus === "sending"}>
            <PackageCheck size={18} />
            {orderStatus === "sending" ? "Submitting..." : "Submit Order"}
          </button>
          {orderMessage ? (
            <p className={`form-status ${orderStatus === "error" ? "error" : "success"}`} role="status">
              {orderMessage}
            </p>
          ) : null}
        </form>
      </section>

      <section id="contact" className="section-shell contact-section">
        <div data-reveal>
          <p className="eyebrow">Contact Me</p>
          <h2>Let&apos;s build something premium together.</h2>
          <p>
            Available for web development, UI/UX design, AI marketing, business partnerships, and serious growth
            conversations.
          </p>
        </div>
        <div className="contact-card glass-card" data-reveal>
          <a href="mailto:contact@tsewangbista.com">
            <Mail size={18} />
            contact@tsewangbista.com
          </a>
          <a href="https://wa.me/9779862568506" target="_blank" rel="noreferrer">
            <MessageCircle size={18} />
            +977 9862568506
          </a>
          <span>
            <MapPin size={18} />
            Kathmandu, Nepal
          </span>
          <div className="social-row">
            {socials.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <span>TsewangBistaX</span>
        <p>Technology, Business & Innovation.</p>
        <a href="#top" aria-label="Back to top">
          <ArrowUpRight size={18} />
        </a>
      </footer>

      <MotionLayer />
      <FreePortfolioPopup />
    </main>
  );
}
