import Image from "next/image";
import Script from "next/script";
import Link from "next/link";
import { getCentralSession } from "@/lib/central-session";

const partnerLogos = [
  { src: "/images/jabiyenlogo.png", alt: "Jabiyen" },
  { src: "/images/isyenlogo.png", alt: "Isyen" },
  { src: "/images/hiryenlogo.png", alt: "Hiryen" },
  { src: "/images/jayenwarelogo.png", alt: "Jayenware" },
  { src: "/images/binzeoorglogo.png", alt: "Binzeo Org" },
  { src: "/images/bcloudlogo.png", alt: "Bcloud" },
];

const homepageStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "BINZEO",
      url: "https://auth-binzeo.vercel.app/",
      logo: "https://auth-binzeo.vercel.app/logo.svg",
      description:
        "BINZEO is a technology-driven company developing digital products, online platforms, services, and business ventures.",
      subOrganization: partnerLogos.map((logo) => ({
        "@type": "Organization",
        name: logo.alt,
      })),
    },
    {
      "@type": "WebSite",
      name: "BINZEO",
      url: "https://auth-binzeo.vercel.app/",
      description:
        "Explore BINZEO brands, digital products, platforms, services, technology initiatives, news, and guides.",
      publisher: { "@type": "Organization", name: "BINZEO" },
    },
  ],
};

/* ================================================================== */
/*  Cinematic letter reveal                                            */
/* ================================================================== */
function Letters({
  text,
  delayBase = 0,
  stagger = 0.04,
  className = "",
}: {
  text: string;
  delayBase?: number;
  stagger?: number;
  className?: string;
}) {
  return (
    <span className={className}>
      {text.split("").map((ch, i) => (
        <span
          key={i}
          className="bz-letter"
          style={{ ["--rd" as any]: `${delayBase + i * stagger}s` }}
        >
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </span>
  );
}

/* ================================================================== */
/*  Cinematic word reveal                                              */
/* ================================================================== */
function Words({
  words,
  delayBase = 0,
  stagger = 0.08,
  className = "",
}: {
  words: string[];
  delayBase?: number;
  stagger?: number;
  className?: string;
}) {
  return (
    <span className={className}>
      {words.map((w, i) => (
        <span
          key={i}
          className="bz-word"
          style={{ ["--rd" as any]: `${delayBase + i * stagger}s` }}
        >
          {w}&nbsp;
        </span>
      ))}
    </span>
  );
}

export default async function HomePage() {
  const user = await getCentralSession();
  const isLoggedIn = Boolean(user);

  return (
    <main className="reference-home" style={{ backgroundColor: "#f7f7f5" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageStructuredData) }}
      />
      <div className="reference-shell">
        {/* ============================================================ */}
        {/*  1. HERO BANNER                                                */}
        {/* ============================================================ */}
        <section
          className="liquid-section"
          style={{
            position: "relative",
            width: "100vw",
            height: "100vh",
            minHeight: "100vh",
            marginLeft: "calc(-50vw + 50%)",
            marginRight: "calc(-50vw + 50%)",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#0a0a0a",
          }}
        >
          <Image
            src="/images/hero-static.jpg"
            alt="BINZEO technology and digital business ecosystem"
            fill
            priority
            sizes="100vw"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
              display: "block",
              backgroundColor: "#0a0a0a",
              pointerEvents: "none",
              zIndex: 1,
            }}
          />

          <div
            style={{
              position: "relative",
              zIndex: 2,
              width: "100%",
              maxWidth: "1100px",
              margin: "0 auto",
              padding: "clamp(20px, 4vw, 48px)",
              textAlign: "center",
              perspective: "1200px",
            }}
          >
            <div
              data-reveal
              style={{
                ["--rd" as any]: "0.02s",
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "clamp(40px, 6vh, 72px)",
              }}
            >
              <Image
                src="/logo.svg"
                alt="BINZEO"
                width={240}
                height={64}
                priority
                style={{
                  height: "clamp(40px, 5vw, 64px)",
                  width: "auto",
                  maxWidth: "70vw",
                  display: "block",
                  margin: "0 auto",
                  filter:
                    "brightness(0) drop-shadow(0 4px 20px rgba(255,255,255,0.45))",
                }}
              />
            </div>

            <p
              data-reveal-group
              style={{
                margin: "0 0 clamp(12px, 1.8vh, 22px)",
                fontSize: "clamp(16px, 1.6vw, 22px)",
                fontWeight: 400,
                color: "rgba(0,0,0,0.65)",
                letterSpacing: "-0.01em",
              }}
            >
              <Words words={["Building", "a"]} delayBase={0.18} stagger={0.1} />
            </p>

            <h1
              data-reveal-group
              style={{
                margin: 0,
                fontSize: "clamp(52px, 11vw, 168px)",
                lineHeight: 0.94,
                letterSpacing: "-0.06em",
                fontWeight: 600,
                color: "#0a0a0a",
                transformStyle: "preserve-3d",
              }}
            >
              <Letters text="Ecosystem" delayBase={0.3} stagger={0.04} />
            </h1>

            <p
              data-reveal-group
              style={{
                margin: "clamp(12px, 1.6vh, 22px) 0 0",
                fontSize: "clamp(18px, 2vw, 28px)",
                fontWeight: 400,
                color: "rgba(0,0,0,0.7)",
                letterSpacing: "-0.015em",
              }}
            >
              <Words
                words={["for", "digital", "progress."]}
                delayBase={0.7}
                stagger={0.08}
              />
            </p>

            <p
              data-reveal
              style={{
                ["--rd" as any]: "1s",
                margin: "clamp(24px, 3.5vh, 40px) auto 0",
                maxWidth: "520px",
                fontSize: "clamp(13px, 1.15vw, 15px)",
                lineHeight: 1.6,
                color: "rgba(0,0,0,0.65)",
              }}
            >
              BINZEO brings together its own brands, products, platforms,
              services, and business initiatives to turn technology into
              useful digital experiences.
            </p>

            <div
              data-reveal
              style={{
                ["--rd" as any]: "1.15s",
                marginTop: "clamp(32px, 4.5vh, 52px)",
                display: "flex",
                justifyContent: "center",
                gap: "12px",
              }}
            >
              <Link
                href="#binzeo-brands"
                style={{
                  position: "relative",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  padding: "16px 32px",
                  borderRadius: "999px",
                  background:
                    "linear-gradient(180deg, #1a1a1a 0%, #0a0a0a 100%)",
                  color: "#ffffff",
                  fontSize: "clamp(13px, 1.15vw, 15px)",
                  fontWeight: 500,
                  letterSpacing: "-0.005em",
                  boxShadow:
                    "inset 0 1px 0 0 rgba(255,255,255,0.14), 0 1px 2px rgba(0,0,0,0.2), 0 10px 28px -10px rgba(0,0,0,0.45)",
                  transition: "all 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
                  overflow: "hidden",
                }}
              >
                Explore our ecosystem
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div
              id="binzeo-brands"
              aria-label="BINZEO-owned brands and ventures"
              style={{
                marginTop: "clamp(48px, 7vh, 80px)",
                display: "flex",
                flexWrap: "nowrap",
                alignItems: "center",
                justifyContent: "center",
                gap: "clamp(10px, 1.6vw, 20px)",
              }}
            >
              {partnerLogos.map((logo, i) => (
                <div
                  key={logo.alt}
                  data-reveal
                  style={{
                    ["--rd" as any]: `${1.3 + i * 0.06}s`,
                    width: "clamp(30px, 3vw, 42px)",
                    height: "clamp(30px, 3vw, 42px)",
                    borderRadius: "999px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "rgba(255,255,255,0.9)",
                    backdropFilter: "blur(16px) saturate(180%)",
                    WebkitBackdropFilter: "blur(16px) saturate(180%)",
                    border: "1px solid rgba(0,0,0,0.05)",
                    boxShadow:
                      "inset 0 1px 0 0 rgba(255,255,255,1), 0 6px 18px -8px rgba(0,0,0,0.15)",
                    padding: "clamp(5px, 0.6vw, 8px)",
                    flexShrink: 0,
                  }}
                  title={logo.alt}
                >
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={42}
                    height={42}
                    sizes="42px"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                      display: "block",
                      filter: "grayscale(0.3) brightness(0.45)",
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "200px",
              background:
                "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.2) 30%, rgba(255,255,255,0.7) 65%, rgba(255,255,255,0.97) 90%, rgba(255,255,255,1) 100%)",
              pointerEvents: "none",
              zIndex: 3,
            }}
          />
        </section>

        {/* ============================================================ */}
        {/*  2. WRAPPER 1 — Case 1 + Seam + Case 2                        */}
        {/* ============================================================ */}
        <div
          className="liquid-section liquid-shadow-both"
          style={{
            position: "relative",
            width: "100vw",
            marginLeft: "calc(-50vw + 50%)",
            marginRight: "calc(-50vw + 50%)",
            backgroundColor: "#f7f7f5",
            overflow: "hidden",
          }}
        >
          {/* ---------- PHONE CASE 1 ---------- */}
          <section className="phone-case-1-grid">
            <div
              className="phone-case-1-image"
              style={{
                position: "relative",
                overflow: "hidden",
                backgroundColor: "#0a0a0a",
              }}
            >
              <Image
                src="/images/phonecase1.jpg"
                alt="BINZEO phone case on a modern smartphone"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center",
                  display: "block",
                }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: 0, right: 0, bottom: 0, width: "120px",
                  background:
                    "linear-gradient(270deg, rgba(247,247,245,1) 0%, rgba(247,247,245,0.7) 40%, rgba(247,247,245,0) 100%)",
                  pointerEvents: "none",
                }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  bottom: 0, left: 0, right: 0, height: "45%",
                  background:
                    "linear-gradient(0deg, rgba(247,247,245,1) 0%, rgba(247,247,245,0.7) 35%, rgba(247,247,245,0) 100%)",
                  pointerEvents: "none",
                }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: 0, left: 0, right: 0, height: "25%",
                  background:
                    "linear-gradient(180deg, rgba(247,247,245,0.9) 0%, rgba(247,247,245,0) 100%)",
                  pointerEvents: "none",
                }}
              />
            </div>

            <div
              className="phone-case-text-content"
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "clamp(32px, 6vw, 96px) clamp(20px, 4vw, 72px)",
                backgroundColor: "#f7f7f5",
                zIndex: 2,
                perspective: "1200px",
              }}
            >
              <div style={{ maxWidth: "560px", width: "100%" }}>
                <div
                  data-reveal
                  className="phone-case-kicker"
                  style={{
                    ["--rd" as any]: "0.05s",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "8px 16px",
                    borderRadius: "999px",
                    border: "1px solid rgba(0,0,0,0.08)",
                    background: "rgba(255,255,255,0.7)",
                    backdropFilter: "blur(20px) saturate(180%)",
                    WebkitBackdropFilter: "blur(20px) saturate(180%)",
                    boxShadow:
                      "inset 0 1px 0 0 rgba(255,255,255,0.9), 0 4px 16px -8px rgba(0,0,0,0.08)",
                    color: "rgba(0,0,0,0.7)",
                    fontSize: "clamp(10px, 1vw, 12.5px)",
                    fontWeight: 500,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    marginBottom: "clamp(16px, 3vh, 32px)",
                  }}
                >
                  <span
                    style={{
                      width: "5px",
                      height: "5px",
                      borderRadius: "999px",
                      backgroundColor: "#111",
                      animation: "bz-float-soft 2.4s ease-in-out infinite",
                    }}
                  />
                  Our ecosystem
                </div>

                <h2
                  data-reveal-group
                  className="phone-case-title"
                  style={{
                    margin: "0 0 clamp(12px, 2.2vh, 26px)",
                    fontSize: "clamp(24px, 4.5vw, 62px)",
                    lineHeight: 1.02,
                    letterSpacing: "-0.045em",
                    fontWeight: 600,
                    color: "#0a0a0a",
                  }}
                >
                  <Words words={["Our", "brands,"]} delayBase={0.15} stagger={0.1} />
                  <br />
                  <Words words={["in", "your", "pocket."]} delayBase={0.35} stagger={0.09} />
                </h2>

                <p
                  data-reveal
                  className="phone-case-desc"
                  style={{
                    ["--rd" as any]: "0.55s",
                    margin: "0 0 clamp(18px, 4vh, 40px)",
                    fontSize: "clamp(12px, 1.25vw, 17px)",
                    lineHeight: 1.65,
                    color: "rgba(0,0,0,0.65)",
                    maxWidth: "480px",
                  }}
                >
                  BINZEO is designed to grow where technology meets real needs,
                  bringing focused brands and digital solutions together in one
                  evolving ecosystem.
                </p>

                <ul
                  className="phone-case-list"
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: "0 0 clamp(18px, 4vh, 40px)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "clamp(8px, 1.4vh, 14px)",
                  }}
                >
                  {[
                    "One-tap access, always available",
                    "Designed for how you actually live",
                    "Smooth on every device you own",
                  ].map((item, i) => (
                    <li
                      key={item}
                      data-reveal
                      style={{
                        ["--rd" as any]: `${0.65 + i * 0.08}s`,
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        fontSize: "clamp(11.5px, 1.1vw, 15px)",
                        color: "rgba(0,0,0,0.7)",
                      }}
                    >
                      <span
                        className="phone-case-check"
                        style={{
                          display: "inline-flex",
                          width: "18px",
                          height: "18px",
                          borderRadius: "999px",
                          backgroundColor: "#0a0a0a",
                          color: "#ffffff",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          fontSize: "9px",
                        }}
                      >
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <div data-reveal style={{ ["--rd" as any]: "0.95s" }}>
                  <Link
                    href={isLoggedIn ? "/account" : "/signup"}
                    className="phone-case-cta"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "12px 24px",
                      borderRadius: "999px",
                      background:
                        "linear-gradient(180deg, #1a1a1a 0%, #0a0a0a 100%)",
                      color: "#ffffff",
                      fontSize: "clamp(12px, 1.1vw, 14.5px)",
                      fontWeight: 500,
                      letterSpacing: "-0.005em",
                      boxShadow:
                        "inset 0 1px 0 0 rgba(255,255,255,0.14), 0 1px 2px rgba(0,0,0,0.2), 0 10px 28px -10px rgba(0,0,0,0.45)",
                      transition: "all 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    {isLoggedIn ? "Open account" : "Create your account"}
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* SEAM */}
          <div
            aria-hidden="true"
            className="phone-case-seam"
            style={{
              position: "relative",
              width: "100%",
              height: "clamp(80px, 14vh, 180px)",
              background: "#f7f7f5",
              pointerEvents: "none",
              zIndex: 3,
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: "8px",
                height: "8px",
                borderRadius: "999px",
                backgroundColor: "rgba(0,0,0,0.08)",
                boxShadow:
                  "0 0 0 6px rgba(0,0,0,0.02), 0 0 0 12px rgba(0,0,0,0.01)",
              }}
            />
          </div>

          {/* ---------- PHONE CASE 2 ---------- */}
          <section className="phone-case-2-grid">
            <div
              className="phone-case-text-content"
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "clamp(32px, 6vw, 96px) clamp(20px, 4vw, 72px)",
                backgroundColor: "#f7f7f5",
                zIndex: 2,
                perspective: "1200px",
              }}
            >
              <div style={{ maxWidth: "560px", width: "100%" }}>
                <div
                  data-reveal
                  className="phone-case-kicker"
                  style={{
                    ["--rd" as any]: "0.05s",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "8px 16px",
                    borderRadius: "999px",
                    border: "1px solid rgba(0,0,0,0.08)",
                    background: "rgba(255,255,255,0.7)",
                    backdropFilter: "blur(20px) saturate(180%)",
                    WebkitBackdropFilter: "blur(20px) saturate(180%)",
                    boxShadow:
                      "inset 0 1px 0 0 rgba(255,255,255,0.9), 0 4px 16px -8px rgba(0,0,0,0.08)",
                    color: "rgba(0,0,0,0.7)",
                    fontSize: "clamp(10px, 1vw, 12.5px)",
                    fontWeight: 500,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    marginBottom: "clamp(16px, 3vh, 32px)",
                  }}
                >
                  <span
                    style={{
                      width: "5px",
                      height: "5px",
                      borderRadius: "999px",
                      backgroundColor: "#111",
                      animation: "bz-float-soft 2.4s ease-in-out infinite",
                    }}
                  />
                  Platforms & websites
                </div>

                <h2
                  data-reveal-group
                  className="phone-case-title"
                  style={{
                    margin: "0 0 clamp(12px, 2.2vh, 26px)",
                    fontSize: "clamp(24px, 4.5vw, 62px)",
                    lineHeight: 1.02,
                    letterSpacing: "-0.045em",
                    fontWeight: 600,
                    color: "#0a0a0a",
                  }}
                >
                  <Words words={["Many", "brands."]} delayBase={0.15} stagger={0.1} />
                  <br />
                  <Words words={["Every", "screen", "you", "own."]} delayBase={0.35} stagger={0.08} />
                </h2>

                <p
                  data-reveal
                  className="phone-case-desc"
                  style={{
                    ["--rd" as any]: "0.55s",
                    margin: "0 0 clamp(18px, 4vh, 40px)",
                    fontSize: "clamp(12px, 1.25vw, 17px)",
                    lineHeight: 1.65,
                    color: "rgba(0,0,0,0.65)",
                    maxWidth: "480px",
                  }}
                >
                  From platforms and websites to products and services, BINZEO
                  connects its own ventures through a shared commitment to
                  useful, clear, and dependable digital experiences.
                </p>

                <ul
                  className="phone-case-list"
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: "0 0 clamp(18px, 4vh, 40px)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "clamp(8px, 1.4vh, 14px)",
                  }}
                >
                  {[
                    "Instant sign-in with passkeys",
                    "Consistent across iOS, Android & web",
                    "Your data, always in sync",
                  ].map((item, i) => (
                    <li
                      key={item}
                      data-reveal
                      style={{
                        ["--rd" as any]: `${0.7 + i * 0.08}s`,
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        fontSize: "clamp(11.5px, 1.1vw, 15px)",
                        color: "rgba(0,0,0,0.7)",
                      }}
                    >
                      <span
                        className="phone-case-check"
                        style={{
                          display: "inline-flex",
                          width: "18px",
                          height: "18px",
                          borderRadius: "999px",
                          backgroundColor: "#0a0a0a",
                          color: "#ffffff",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          fontSize: "9px",
                        }}
                      >
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <div data-reveal style={{ ["--rd" as any]: "1s" }}>
                  <Link
                    href={isLoggedIn ? "/account" : "/signup"}
                    className="phone-case-cta"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "12px 24px",
                      borderRadius: "999px",
                      background:
                        "linear-gradient(180deg, #1a1a1a 0%, #0a0a0a 100%)",
                      color: "#ffffff",
                      fontSize: "clamp(12px, 1.1vw, 14.5px)",
                      fontWeight: 500,
                      letterSpacing: "-0.005em",
                      boxShadow:
                        "inset 0 1px 0 0 rgba(255,255,255,0.14), 0 1px 2px rgba(0,0,0,0.2), 0 10px 28px -10px rgba(0,0,0,0.45)",
                      transition: "all 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    {isLoggedIn ? "Open account" : "Get started free"}
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>

            <div
              className="phone-case-2-image"
              style={{
                position: "relative",
                overflow: "hidden",
                backgroundColor: "#0a0a0a",
              }}
            >
              <Image
                src="/images/phonecase2.jpg"
                alt="BINZEO phone case on a modern smartphone"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center",
                  display: "block",
                }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: 0, left: 0, bottom: 0, width: "120px",
                  background:
                    "linear-gradient(90deg, rgba(247,247,245,1) 0%, rgba(247,247,245,0.7) 40%, rgba(247,247,245,0) 100%)",
                  pointerEvents: "none",
                }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: 0, left: 0, right: 0, height: "35%",
                  background:
                    "linear-gradient(180deg, rgba(247,247,245,1) 0%, rgba(247,247,245,0.6) 40%, rgba(247,247,245,0) 100%)",
                  pointerEvents: "none",
                }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  bottom: 0, left: 0, right: 0, height: "35%",
                  background:
                    "linear-gradient(0deg, rgba(247,247,245,1) 0%, rgba(247,247,245,0.6) 40%, rgba(247,247,245,0) 100%)",
                  pointerEvents: "none",
                }}
              />
            </div>
          </section>

          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "200px",
              background:
                "linear-gradient(0deg, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.85) 25%, rgba(255,255,255,0.4) 55%, rgba(255,255,255,0) 100%)",
              pointerEvents: "none",
              zIndex: 5,
            }}
          />
        </div>

        {/* ============================================================ */}
        {/*  3. PHONE CASE 3 — full-screen image                           */}
        {/* ============================================================ */}
        <section
          className="liquid-section liquid-shadow-top"
          style={{
            position: "relative",
            width: "100vw",
            height: "100vh",
            minHeight: "100vh",
            marginLeft: "calc(-50vw + 50%)",
            marginRight: "calc(-50vw + 50%)",
            overflow: "hidden",
            backgroundColor: "#ffffff",
            display: "block",
            padding: 0,
            margin: 0,
          }}
        >
          <Image
            src="/images/phonecase3.jpg"
            alt="BINZEO phone case product visual"
            fill
            sizes="100vw"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
              display: "block",
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: 0, left: 0, right: 0, height: "180px",
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.6) 40%, rgba(255,255,255,0.2) 70%, rgba(255,255,255,0) 100%)",
              pointerEvents: "none",
              zIndex: 2,
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              bottom: 0, left: 0, right: 0, height: "200px",
              background:
                "linear-gradient(0deg, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.6) 45%, rgba(255,255,255,0) 100%)",
              pointerEvents: "none",
              zIndex: 2,
            }}
          />
        </section>

        {/* ============================================================ */}
        {/*  4. SETUP GUIDE VIDEO                                          */}
        {/* ============================================================ */}
        <section
          id="binzeo-video-section"
          className="liquid-section liquid-shadow-top"
          style={{
            position: "relative",
            width: "100vw",
            height: "100vh",
            minHeight: "100vh",
            marginLeft: "calc(-50vw + 50%)",
            marginRight: "calc(-50vw + 50%)",
            overflow: "hidden",
            backgroundColor: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 0,
            margin: 0,
          }}
        >
          <video
            id="binzeo-setup-video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/images/img3.jpg"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
              display: "block",
            }}
          >
            <source src="/videos/vid1.mp4" type="video/mp4" />
          </video>

          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: 0, left: 0, right: 0, height: "180px",
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.6) 40%, rgba(255,255,255,0.2) 70%, rgba(255,255,255,0) 100%)",
              pointerEvents: "none",
              zIndex: 2,
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              bottom: 0, left: 0, right: 0, height: "200px",
              background:
                "linear-gradient(0deg, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.6) 45%, rgba(255,255,255,0) 100%)",
              pointerEvents: "none",
              zIndex: 2,
            }}
          />

          {/* Liquid Glass Sound Toggle */}
          <button
            id="binzeo-video-sound-toggle"
            className="bz-sound-btn"
            type="button"
            aria-label="Turn sound on"
            title="Turn sound on"
            data-muted="true"
          >
            {/* Muted icon (speaker crossed) — visible when muted */}
            <svg
              className="bz-icon-muted"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M11 5 6 9H2v6h4l5 4V5z" />
              <line x1="22" y1="9" x2="16" y2="15" />
              <line x1="16" y1="9" x2="22" y2="15" />
            </svg>

            {/* Unmuted icon (speaker with waves) — visible when unmuted */}
            <svg
              className="bz-icon-unmuted"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M11 5 6 9H2v6h4l5 4V5z" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </svg>
          </button>
        </section>

        {/* ============================================================ */}
        {/*  5. WRAPPER 2 — Case 4 + Seam + Case 5                        */}
        {/* ============================================================ */}
        <div
          className="liquid-section"
          style={{
            position: "relative",
            width: "100vw",
            marginLeft: "calc(-50vw + 50%)",
            marginRight: "calc(-50vw + 50%)",
            backgroundColor: "#f7f7f5",
            overflow: "hidden",
            paddingBottom: 0,
          }}
        >
          {/* ---------- PHONE CASE 4 ---------- */}
          <section className="phone-case-4-grid">
            <div
              className="phone-case-4-image"
              style={{
                position: "relative",
                overflow: "hidden",
                backgroundColor: "#0a0a0a",
              }}
            >
              <Image
                src="/images/phonecase4.jpg"
                alt="BINZEO phone case variant 4"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center",
                  display: "block",
                }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: 0, right: 0, bottom: 0, width: "120px",
                  background:
                    "linear-gradient(270deg, rgba(247,247,245,1) 0%, rgba(247,247,245,0.7) 40%, rgba(247,247,245,0) 100%)",
                  pointerEvents: "none",
                }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  bottom: 0, left: 0, right: 0, height: "45%",
                  background:
                    "linear-gradient(0deg, rgba(247,247,245,1) 0%, rgba(247,247,245,0.7) 35%, rgba(247,247,245,0) 100%)",
                  pointerEvents: "none",
                }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: 0, left: 0, right: 0, height: "25%",
                  background:
                    "linear-gradient(180deg, rgba(247,247,245,0.9) 0%, rgba(247,247,245,0) 100%)",
                  pointerEvents: "none",
                }}
              />
            </div>

            <div
              className="phone-case-text-content"
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "clamp(32px, 6vw, 96px) clamp(20px, 4vw, 72px)",
                backgroundColor: "#f7f7f5",
                zIndex: 2,
                perspective: "1200px",
              }}
            >
              <div style={{ maxWidth: "560px", width: "100%" }}>
                <div
                  data-reveal
                  className="phone-case-kicker"
                  style={{
                    ["--rd" as any]: "0.05s",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "8px 16px",
                    borderRadius: "999px",
                    border: "1px solid rgba(0,0,0,0.08)",
                    background: "rgba(255,255,255,0.7)",
                    backdropFilter: "blur(20px) saturate(180%)",
                    WebkitBackdropFilter: "blur(20px) saturate(180%)",
                    boxShadow:
                      "inset 0 1px 0 0 rgba(255,255,255,0.9), 0 4px 16px -8px rgba(0,0,0,0.08)",
                    color: "rgba(0,0,0,0.7)",
                    fontSize: "clamp(10px, 1vw, 12.5px)",
                    fontWeight: 500,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    marginBottom: "clamp(16px, 3vh, 32px)",
                  }}
                >
                  <span
                    style={{
                      width: "5px",
                      height: "5px",
                      borderRadius: "999px",
                      backgroundColor: "#111",
                      animation: "bz-float-soft 2.4s ease-in-out infinite",
                    }}
                  />
                  Products & digital solutions
                </div>

                <h2
                  data-reveal-group
                  className="phone-case-title"
                  style={{
                    margin: "0 0 clamp(12px, 2.2vh, 26px)",
                    fontSize: "clamp(24px, 4.5vw, 62px)",
                    lineHeight: 1.02,
                    letterSpacing: "-0.045em",
                    fontWeight: 600,
                    color: "#0a0a0a",
                  }}
                >
                  <Words words={["Protection", "that"]} delayBase={0.15} stagger={0.1} />
                  <br />
                  <Words words={["feels", "personal."]} delayBase={0.35} stagger={0.1} />
                </h2>

                <p
                  data-reveal
                  className="phone-case-desc"
                  style={{
                    ["--rd" as any]: "0.55s",
                    margin: "0 0 clamp(18px, 4vh, 40px)",
                    fontSize: "clamp(12px, 1.25vw, 17px)",
                    lineHeight: 1.65,
                    color: "rgba(0,0,0,0.65)",
                    maxWidth: "480px",
                  }}
                >
                  Every BINZEO product is designed with the same care we bring
                  to our ecosystem — thoughtful details, practical technology,
                  and experiences built to last.
                </p>

                <ul
                  className="phone-case-list"
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: "0 0 clamp(18px, 4vh, 40px)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "clamp(8px, 1.4vh, 14px)",
                  }}
                >
                  {[
                    "Premium materials, everyday durability",
                    "Precision-engineered for a perfect fit",
                    "Designed to feel as good as it looks",
                  ].map((item, i) => (
                    <li
                      key={item}
                      data-reveal
                      style={{
                        ["--rd" as any]: `${0.65 + i * 0.08}s`,
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        fontSize: "clamp(11.5px, 1.1vw, 15px)",
                        color: "rgba(0,0,0,0.7)",
                      }}
                    >
                      <span
                        className="phone-case-check"
                        style={{
                          display: "inline-flex",
                          width: "18px",
                          height: "18px",
                          borderRadius: "999px",
                          backgroundColor: "#0a0a0a",
                          color: "#ffffff",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          fontSize: "9px",
                        }}
                      >
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <div data-reveal style={{ ["--rd" as any]: "0.95s" }}>
                  <Link
                    href={isLoggedIn ? "/account" : "/signup"}
                    className="phone-case-cta"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "12px 24px",
                      borderRadius: "999px",
                      background:
                        "linear-gradient(180deg, #1a1a1a 0%, #0a0a0a 100%)",
                      color: "#ffffff",
                      fontSize: "clamp(12px, 1.1vw, 14.5px)",
                      fontWeight: 500,
                      letterSpacing: "-0.005em",
                      boxShadow:
                        "inset 0 1px 0 0 rgba(255,255,255,0.14), 0 1px 2px rgba(0,0,0,0.2), 0 10px 28px -10px rgba(0,0,0,0.45)",
                      transition: "all 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    {isLoggedIn ? "Open account" : "Discover more"}
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* SEAM */}
          <div
            aria-hidden="true"
            className="phone-case-seam"
            style={{
              position: "relative",
              width: "100%",
              height: "clamp(80px, 14vh, 180px)",
              background: "#f7f7f5",
              pointerEvents: "none",
              zIndex: 3,
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: "8px",
                height: "8px",
                borderRadius: "999px",
                backgroundColor: "rgba(0,0,0,0.08)",
                boxShadow:
                  "0 0 0 6px rgba(0,0,0,0.02), 0 0 0 12px rgba(0,0,0,0.01)",
              }}
            />
          </div>

          {/* ---------- PHONE CASE 5 ---------- */}
          <section className="phone-case-5-grid">
            <div
              className="phone-case-text-content"
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "clamp(32px, 6vw, 96px) clamp(20px, 4vw, 72px)",
                backgroundColor: "#f7f7f5",
                zIndex: 2,
                perspective: "1200px",
              }}
            >
              <div style={{ maxWidth: "560px", width: "100%" }}>
                <div
                  data-reveal
                  className="phone-case-kicker"
                  style={{
                    ["--rd" as any]: "0.05s",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "8px 16px",
                    borderRadius: "999px",
                    border: "1px solid rgba(0,0,0,0.08)",
                    background: "rgba(255,255,255,0.7)",
                    backdropFilter: "blur(20px) saturate(180%)",
                    WebkitBackdropFilter: "blur(20px) saturate(180%)",
                    boxShadow:
                      "inset 0 1px 0 0 rgba(255,255,255,0.9), 0 4px 16px -8px rgba(0,0,0,0.08)",
                    color: "rgba(0,0,0,0.7)",
                    fontSize: "clamp(10px, 1vw, 12.5px)",
                    fontWeight: 500,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    marginBottom: "clamp(16px, 3vh, 32px)",
                  }}
                >
                  <span
                    style={{
                      width: "5px",
                      height: "5px",
                      borderRadius: "999px",
                      backgroundColor: "#111",
                      animation: "bz-float-soft 2.4s ease-in-out infinite",
                    }}
                  />
                  Technology & innovation
                </div>

                <h2
                  data-reveal-group
                  className="phone-case-title"
                  style={{
                    margin: "0 0 clamp(12px, 2.2vh, 26px)",
                    fontSize: "clamp(24px, 4.5vw, 62px)",
                    lineHeight: 1.02,
                    letterSpacing: "-0.045em",
                    fontWeight: 600,
                    color: "#0a0a0a",
                  }}
                >
                  <Words words={["A", "companion", "for"]} delayBase={0.15} stagger={0.09} />
                  <br />
                  <Words words={["every", "day."]} delayBase={0.38} stagger={0.1} />
                </h2>

                <p
                  data-reveal
                  className="phone-case-desc"
                  style={{
                    ["--rd" as any]: "0.55s",
                    margin: "0 0 clamp(18px, 4vh, 40px)",
                    fontSize: "clamp(12px, 1.25vw, 17px)",
                    lineHeight: 1.65,
                    color: "rgba(0,0,0,0.65)",
                    maxWidth: "480px",
                  }}
                >
                  Discover BINZEO with quiet confidence. Our products,
                  platforms, and services are built to protect what matters
                  and move ideas forward.
                </p>

                <ul
                  className="phone-case-list"
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: "0 0 clamp(18px, 4vh, 40px)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "clamp(8px, 1.4vh, 14px)",
                  }}
                >
                  {[
                    "Slim profile, serious protection",
                    "Considered details you'll feel daily",
                    "Made for the way you actually live",
                  ].map((item, i) => (
                    <li
                      key={item}
                      data-reveal
                      style={{
                        ["--rd" as any]: `${0.7 + i * 0.08}s`,
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        fontSize: "clamp(11.5px, 1.1vw, 15px)",
                        color: "rgba(0,0,0,0.7)",
                      }}
                    >
                      <span
                        className="phone-case-check"
                        style={{
                          display: "inline-flex",
                          width: "18px",
                          height: "18px",
                          borderRadius: "999px",
                          backgroundColor: "#0a0a0a",
                          color: "#ffffff",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          fontSize: "9px",
                        }}
                      >
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <div data-reveal style={{ ["--rd" as any]: "1s" }}>
                  <Link
                    href={isLoggedIn ? "/account" : "/signup"}
                    className="phone-case-cta"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "12px 24px",
                      borderRadius: "999px",
                      background:
                        "linear-gradient(180deg, #1a1a1a 0%, #0a0a0a 100%)",
                      color: "#ffffff",
                      fontSize: "clamp(12px, 1.1vw, 14.5px)",
                      fontWeight: 500,
                      letterSpacing: "-0.005em",
                      boxShadow:
                        "inset 0 1px 0 0 rgba(255,255,255,0.14), 0 1px 2px rgba(0,0,0,0.2), 0 10px 28px -10px rgba(0,0,0,0.45)",
                      transition: "all 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    {isLoggedIn ? "Open account" : "Get started free"}
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>

            <div
              className="phone-case-5-image"
              style={{
                position: "relative",
                overflow: "hidden",
                backgroundColor: "#0a0a0a",
              }}
            >
              <Image
                src="/images/phonecase5.jpg"
                alt="BINZEO phone case variant 5"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center",
                  display: "block",
                }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: 0, left: 0, bottom: 0, width: "120px",
                  background:
                    "linear-gradient(90deg, rgba(247,247,245,1) 0%, rgba(247,247,245,0.7) 40%, rgba(247,247,245,0) 100%)",
                  pointerEvents: "none",
                }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: 0, left: 0, right: 0, height: "35%",
                  background:
                    "linear-gradient(180deg, rgba(247,247,245,1) 0%, rgba(247,247,245,0.6) 40%, rgba(247,247,245,0) 100%)",
                  pointerEvents: "none",
                }}
              />
            </div>
          </section>
        </div>
      </div>

      {/* ============================================================ */}
      {/*  Scripts                                                      */}
      {/* ============================================================ */}
      <Script src="/home-interactions.js" strategy="afterInteractive" />
    </main>
  );
}
