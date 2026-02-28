import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

export default function Index() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Check if user already logged in
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) navigate("/dashboard");
    });
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navigate]);

  const handleGoogleSignIn = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/dashboard` },
    });
  };

  const features = [
    {
      icon: "💡",
      title: "AI-Powered Predictions",
      desc: "Our machine learning engine analyzes your spending patterns and forecasts next month's expenses — before you overspend.",
    },
    {
      icon: "📊",
      title: "Smart Dashboard",
      desc: "Visualize your financial health at a glance. Beautiful charts, real-time breakdowns, and instant insights.",
    },
    {
      icon: "📁",
      title: "Category Tracking",
      desc: "Auto-categorize every expense. From groceries to subscriptions — nothing slips through the cracks.",
    },
    {
      icon: "🔔",
      title: "Budget Alerts",
      desc: "Set monthly limits and receive proactive alerts when you're approaching your budget ceiling.",
    },
    {
      icon: "📄",
      title: "Detailed Reports",
      desc: "Generate monthly and yearly financial reports. Export to PDF or CSV for tax time or personal reviews.",
    },
    {
      icon: "🔒",
      title: "Bank-Grade Security",
      desc: "Your data is encrypted end-to-end and stored securely via Supabase. We never sell your information.",
    },
  ];

  const steps = [
    { num: "01", title: "Sign in with Google", desc: "One click. No forms, no passwords, no friction." },
    { num: "02", title: "Log Your Expenses", desc: "Add expenses manually or let the AI suggest categories." },
    { num: "03", title: "Get Predictions", desc: "See where your money is headed before the month ends." },
  ];

  const testimonials = [
    { name: "Aisha M.", role: "Freelance Designer", quote: "ExpenseIQ changed how I think about money. The predictions are scary accurate.", avatar: "A" },
    { name: "Carlos R.", role: "Software Engineer", quote: "Finally an app that doesn't make me feel like an accountant to use it.", avatar: "C" },
    { name: "Priya K.", role: "Product Manager", quote: "The monthly reports alone are worth it. My CFO was impressed.", avatar: "P" },
  ];

  return (
    <div style={{ fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif", background: "#0a0f1e", color: "#f0f4ff", overflowX: "hidden" }}>

      {/* Google Font */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Syne:wght@600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0a0f1e; }
        ::-webkit-scrollbar-thumb { background: #2dd4bf44; border-radius: 3px; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(32px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50%       { transform: translateY(-18px) rotate(3deg); }
        }
        @keyframes pulse-ring {
          0%   { transform: scale(0.9); opacity: 0.6; }
          100% { transform: scale(1.4); opacity: 0; }
        }
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .fade-up   { animation: fadeUp 0.7s ease both; }
        .delay-1   { animation-delay: 0.1s; }
        .delay-2   { animation-delay: 0.22s; }
        .delay-3   { animation-delay: 0.36s; }
        .delay-4   { animation-delay: 0.5s; }

        .google-btn {
          display: inline-flex; align-items: center; gap: 12px;
          background: #fff; color: #1a1a2e;
          border: none; border-radius: 14px;
          padding: 16px 32px; font-size: 16px; font-weight: 600;
          cursor: pointer; transition: all 0.25s ease;
          box-shadow: 0 4px 24px rgba(0,0,0,0.3);
        }
        .google-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 40px rgba(45, 212, 191, 0.25);
        }
        .email-btn {
          display: inline-flex; align-items: center; gap: 10px;
          background: transparent; color: #94a3b8;
          border: 1px solid #1e2d4a; border-radius: 14px;
          padding: 14px 28px; font-size: 15px; font-weight: 500;
          cursor: pointer; transition: all 0.25s ease;
          text-decoration: none;
        }
        .email-btn:hover { border-color: #2dd4bf; color: #2dd4bf; }

        .feature-card {
          background: linear-gradient(135deg, #111827, #0d1526);
          border: 1px solid #1e2d4a;
          border-radius: 20px; padding: 32px;
          transition: all 0.3s ease;
          position: relative; overflow: hidden;
        }
        .feature-card::before {
          content: ''; position: absolute; inset: 0;
          background: linear-gradient(135deg, rgba(45,212,191,0.04), transparent);
          opacity: 0; transition: opacity 0.3s ease;
        }
        .feature-card:hover { border-color: #2dd4bf44; transform: translateY(-4px); }
        .feature-card:hover::before { opacity: 1; }

        .step-num {
          font-family: 'Syne', sans-serif; font-size: 72px; font-weight: 800;
          color: #2dd4bf12; line-height: 1; user-select: none;
        }

        .testi-card {
          background: #111827; border: 1px solid #1e2d4a;
          border-radius: 20px; padding: 28px;
          transition: border-color 0.3s;
        }
        .testi-card:hover { border-color: #2dd4bf44; }

        .avatar {
          width: 44px; height: 44px; border-radius: 50%;
          background: linear-gradient(135deg, #2dd4bf, #0ea5e9);
          display: flex; align-items: center; justify-content: center;
          font-weight: 700; font-size: 16px; color: #0a0f1e;
          flex-shrink: 0;
        }

        .shimmer-text {
          background: linear-gradient(90deg, #2dd4bf, #60a5fa, #a78bfa, #2dd4bf);
          background-size: 200% auto;
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 4s linear infinite;
        }

        .nav-link { color: #94a3b8; text-decoration: none; font-size: 14px; font-weight: 500; transition: color 0.2s; }
        .nav-link:hover { color: #f0f4ff; }

        .blob {
          position: absolute; border-radius: 50%; filter: blur(80px);
          pointer-events: none; animation: float 8s ease-in-out infinite;
        }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 40px", height: 68,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: scrolled ? "rgba(10,15,30,0.9)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid #1e2d4a" : "1px solid transparent",
        transition: "all 0.3s ease",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: "linear-gradient(135deg, #2dd4bf, #0ea5e9)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18,
          }}>💸</div>
          <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 18, letterSpacing: "-0.3px" }}>
            ExpenseIQ
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          <a href="#features" className="nav-link">Features</a>
          <a href="#how" className="nav-link">How it works</a>
          <a href="#testimonials" className="nav-link">Reviews</a>
          <button onClick={() => navigate("/login")} style={{
            background: "linear-gradient(135deg, #2dd4bf, #0ea5e9)",
            color: "#0a0f1e", border: "none", borderRadius: 10,
            padding: "8px 20px", fontSize: 14, fontWeight: 600,
            cursor: "pointer", transition: "opacity 0.2s",
          }}
          onMouseOver={e => (e.currentTarget.style.opacity = "0.85")}
          onMouseOut={e => (e.currentTarget.style.opacity = "1")}>
            Sign In
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "120px 24px 80px", textAlign: "center", overflow: "hidden" }}>
        {/* Background blobs */}
        <div className="blob" style={{ width: 500, height: 500, background: "#2dd4bf18", top: -80, left: -100, animationDelay: "0s" }} />
        <div className="blob" style={{ width: 400, height: 400, background: "#0ea5e918", top: 100, right: -120, animationDelay: "3s" }} />
        <div className="blob" style={{ width: 300, height: 300, background: "#a78bfa12", bottom: 0, left: "30%", animationDelay: "5s" }} />

        {/* Grid overlay */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "linear-gradient(rgba(45,212,191,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(45,212,191,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
        }} />

        <div style={{ position: "relative", maxWidth: 760 }}>
          <div className="fade-up" style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "#2dd4bf14", border: "1px solid #2dd4bf33",
            borderRadius: 100, padding: "6px 16px", marginBottom: 28,
            fontSize: 13, color: "#2dd4bf", fontWeight: 500,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#2dd4bf", display: "inline-block" }} />
            AI-powered expense intelligence
          </div>

          <h1 className="fade-up delay-1" style={{
            fontFamily: "'Syne', sans-serif", fontSize: "clamp(42px, 7vw, 80px)",
            fontWeight: 800, lineHeight: 1.05, letterSpacing: "-2px",
            marginBottom: 24,
          }}>
            Know where your<br />
            money goes{" "}
            <span className="shimmer-text">before it does.</span>
          </h1>

          <p className="fade-up delay-2" style={{
            fontSize: "clamp(16px, 2vw, 19px)", color: "#94a3b8",
            lineHeight: 1.7, maxWidth: 540, margin: "0 auto 44px",
          }}>
            ExpenseIQ uses AI to predict your spending, track every dollar, and give you clarity — not just charts.
          </p>

          <div className="fade-up delay-3" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
            <button className="google-btn" onClick={handleGoogleSignIn}>
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </button>

            <div style={{ display: "flex", alignItems: "center", gap: 16, color: "#475569", fontSize: 13 }}>
              <div style={{ height: 1, width: 60, background: "#1e2d4a" }} />
              or
              <div style={{ height: 1, width: 60, background: "#1e2d4a" }} />
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              <a href="/login" className="email-btn">Sign in with Email</a>
              <a href="/register" className="email-btn" style={{ borderColor: "#2dd4bf44", color: "#2dd4bf" }}>Create Account →</a>
            </div>
          </div>

          <p className="fade-up delay-4" style={{ marginTop: 24, fontSize: 13, color: "#475569" }}>
            Free to start · No credit card required · 256-bit encryption
          </p>
        </div>
      </section>

      {/* STATS STRIP */}
      <div style={{
        background: "linear-gradient(135deg, #0d1526, #111827)",
        borderTop: "1px solid #1e2d4a", borderBottom: "1px solid #1e2d4a",
        padding: "40px 24px",
      }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 0 }}>
          {[
            { val: "10,000+", label: "Active Users" },
            { val: "₹2.4Cr+", label: "Expenses Tracked" },
            { val: "94%", label: "Prediction Accuracy" },
          ].map((s, i) => (
            <div key={i} style={{
              textAlign: "center",
              borderRight: i < 2 ? "1px solid #1e2d4a" : "none",
              padding: "8px 0",
            }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 36, fontWeight: 800, color: "#2dd4bf" }}>{s.val}</div>
              <div style={{ color: "#64748b", fontSize: 14, marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* FEATURES */}
      <section id="features" style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div style={{ color: "#2dd4bf", fontSize: 13, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>Features</div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 800, letterSpacing: "-1.5px" }}>
            Everything you need to master your money
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
          {features.map((f, i) => (
            <div key={i} className="feature-card">
              <div style={{ fontSize: 36, marginBottom: 16 }}>{f.icon}</div>
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 20, fontWeight: 700, marginBottom: 10 }}>{f.title}</h3>
              <p style={{ color: "#64748b", lineHeight: 1.7, fontSize: 15 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" style={{
        padding: "100px 24px",
        background: "linear-gradient(180deg, transparent, #0d1526, transparent)",
      }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ color: "#2dd4bf", fontSize: 13, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>How it works</div>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 800, letterSpacing: "-1.5px" }}>
              Up and running in 3 steps
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 40 }}>
            {steps.map((s, i) => (
              <div key={i} style={{ position: "relative" }}>
                <div className="step-num">{s.num}</div>
                <div style={{ marginTop: -20 }}>
                  <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 700, marginBottom: 10, color: "#f0f4ff" }}>{s.title}</h3>
                  <p style={{ color: "#64748b", lineHeight: 1.7 }}>{s.desc}</p>
                </div>
                {i < steps.length - 1 && (
                  <div style={{
                    position: "absolute", top: 36, right: -20,
                    color: "#2dd4bf44", fontSize: 28, fontWeight: 300,
                    display: "none", // hidden on mobile, visible on wider screens via inline override
                  }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" style={{ padding: "100px 24px", maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div style={{ color: "#2dd4bf", fontSize: 13, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>Testimonials</div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 800, letterSpacing: "-1.5px" }}>
            Loved by people who care about money
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
          {testimonials.map((t, i) => (
            <div key={i} className="testi-card">
              <p style={{ color: "#94a3b8", lineHeight: 1.75, fontSize: 15, marginBottom: 24 }}>"{t.quote}"</p>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div className="avatar">{t.avatar}</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{t.name}</div>
                  <div style={{ color: "#475569", fontSize: 13 }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA BAND */}
      <section style={{ padding: "80px 24px", textAlign: "center" }}>
        <div style={{
          maxWidth: 700, margin: "0 auto",
          background: "linear-gradient(135deg, #0d1f3c, #0f2035)",
          border: "1px solid #2dd4bf33",
          borderRadius: 28, padding: "64px 40px",
          position: "relative", overflow: "hidden",
        }}>
          <div style={{ position: "absolute", top: -60, right: -60, width: 200, height: 200, borderRadius: "50%", background: "#2dd4bf0a", filter: "blur(40px)" }} />
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, marginBottom: 16, letterSpacing: "-1px" }}>
            Start tracking smarter today
          </h2>
          <p style={{ color: "#64748b", marginBottom: 36, fontSize: 16, lineHeight: 1.6 }}>
            Join thousands who've taken control of their finances with ExpenseIQ.
          </p>
          <button className="google-btn" onClick={handleGoogleSignIn} style={{ margin: "0 auto" }}>
            <svg width="20" height="20" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Get Started Free — with Google
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        background: "#070c18",
        borderTop: "1px solid #1e2d4a",
        padding: "60px 40px 32px",
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 56 }}>
            {/* Brand */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 10,
                  background: "linear-gradient(135deg, #2dd4bf, #0ea5e9)",
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18,
                }}>💸</div>
                <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 18 }}>ExpenseIQ</span>
              </div>
              <p style={{ color: "#475569", fontSize: 14, lineHeight: 1.7, maxWidth: 240 }}>
                Smart expense tracking with AI-powered predictions. Know where your money is going — and where it's headed.
              </p>
              <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
                {["𝕏", "in", "gh"].map((icon, i) => (
                  <div key={i} style={{
                    width: 36, height: 36, borderRadius: 8,
                    background: "#111827", border: "1px solid #1e2d4a",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 13, color: "#64748b", cursor: "pointer",
                  }}>{icon}</div>
                ))}
              </div>
            </div>

            {/* Product */}
            <div>
              <div style={{ fontWeight: 600, marginBottom: 16, fontSize: 14, color: "#f0f4ff" }}>Product</div>
              {["Features", "Pricing", "Changelog", "Roadmap"].map(l => (
                <div key={l} style={{ color: "#475569", fontSize: 14, marginBottom: 10, cursor: "pointer" }}
                  onMouseOver={e => (e.currentTarget.style.color = "#94a3b8")}
                  onMouseOut={e => (e.currentTarget.style.color = "#475569")}>{l}</div>
              ))}
            </div>

            {/* Company */}
            <div>
              <div style={{ fontWeight: 600, marginBottom: 16, fontSize: 14, color: "#f0f4ff" }}>Company</div>
              {["About Us", "Blog", "Careers", "Press Kit"].map(l => (
                <div key={l} style={{ color: "#475569", fontSize: 14, marginBottom: 10, cursor: "pointer" }}
                  onMouseOver={e => (e.currentTarget.style.color = "#94a3b8")}
                  onMouseOut={e => (e.currentTarget.style.color = "#475569")}>{l}</div>
              ))}
            </div>

            {/* Legal */}
            <div>
              <div style={{ fontWeight: 600, marginBottom: 16, fontSize: 14, color: "#f0f4ff" }}>Legal</div>
              {["Privacy Policy", "Terms of Service", "Cookie Policy", "Security"].map(l => (
                <div key={l} style={{ color: "#475569", fontSize: 14, marginBottom: 10, cursor: "pointer" }}
                  onMouseOver={e => (e.currentTarget.style.color = "#94a3b8")}
                  onMouseOut={e => (e.currentTarget.style.color = "#475569")}>{l}</div>
              ))}
            </div>
          </div>

          <div style={{
            borderTop: "1px solid #1e2d4a", paddingTop: 28,
            display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12,
          }}>
            <div style={{ color: "#334155", fontSize: 13 }}>
              © {new Date().getFullYear()} ExpenseIQ. All rights reserved.
            </div>
            <div style={{ color: "#334155", fontSize: 13 }}>
              Built with ❤️ · Powered by Supabase & AI
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}