import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  BatteryCharging,
  Check,
  ChevronRight,
  Eye,
  Feather,
  Languages,
  Map,
  Maximize2,
  MessageCircle,
  Navigation,
  Shield,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

const basePrice = 399;
const proPrice = 499;

const colorways = [
  {
    name: "Midnight",
    label: "Midnight",
    frame: "linear-gradient(135deg, #050505 0%, #1b1b1d 46%, #000000 100%)",
    side: "linear-gradient(90deg, #050505 0%, #1c1c1f 50%, #4a4a4f 100%)",
    lens: "linear-gradient(135deg, rgba(255,255,255,0.84) 0%, rgba(184,197,213,0.72) 42%, rgba(52,65,83,0.78) 100%)",
    glow: "rgba(255,255,255,0.16)",
  },
  {
    name: "Silver Mist",
    label: "Silver Mist",
    frame: "linear-gradient(135deg, #f6f6f3 0%, #bfc1c2 45%, #4b4d50 100%)",
    side: "linear-gradient(90deg, #e9e8e4 0%, #a7aaad 50%, #4c4f53 100%)",
    lens: "linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(211,221,231,0.75) 45%, rgba(92,106,121,0.70) 100%)",
    glow: "rgba(235,235,230,0.28)",
  },
  {
    name: "Desert Titanium",
    label: "Desert Titanium",
    frame: "linear-gradient(135deg, #d8c6ad 0%, #9a8063 44%, #2d2620 100%)",
    side: "linear-gradient(90deg, #d9c2a1 0%, #9d7b58 52%, #3a2f27 100%)",
    lens: "linear-gradient(135deg, rgba(255,246,232,0.86) 0%, rgba(201,186,166,0.70) 44%, rgba(75,63,54,0.72) 100%)",
    glow: "rgba(214,177,126,0.24)",
  },
  {
    name: "Sky Blue",
    label: "Sky Blue",
    frame: "linear-gradient(135deg, #dff0ff 0%, #7ca7c9 45%, #22394d 100%)",
    side: "linear-gradient(90deg, #d7edff 0%, #77a8cf 52%, #253b4d 100%)",
    lens: "linear-gradient(135deg, rgba(246,252,255,0.9) 0%, rgba(158,202,234,0.72) 43%, rgba(39,68,91,0.72) 100%)",
    glow: "rgba(120,180,230,0.26)",
  },
  {
    name: "Sage Green",
    label: "Sage Green",
    frame: "linear-gradient(135deg, #d8dfd2 0%, #7f9078 46%, #243022 100%)",
    side: "linear-gradient(90deg, #d8dfd2 0%, #839678 50%, #273323 100%)",
    lens: "linear-gradient(135deg, rgba(250,255,247,0.9) 0%, rgba(175,196,167,0.72) 42%, rgba(47,64,43,0.73) 100%)",
    glow: "rgba(160,190,145,0.24)",
  },
];

const pricingTests = [
  { model: "Standard", expectedPrice: basePrice },
  { model: "Pro", expectedPrice: proPrice },
];

const colorTests = ["Midnight", "Silver Mist", "Desert Titanium", "Sky Blue", "Sage Green"];

function getModelPrice(model) {
  return model === "Pro" ? proPrice : basePrice;
}

function getColorway(name) {
  return colorways.find((color) => color.name === name) || colorways[0];
}

function formatPrice(value) {
  return `$${Number(value).toLocaleString()}`;
}

function Pill({ children }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm text-white/80 backdrop-blur-xl">
      <Sparkles className="h-4 w-4" />
      {children}
    </div>
  );
}

function CTA({ dark = false, children = "Buy now", price = basePrice }) {
  return (
    <a
      href="#buy"
      className={`group inline-flex items-center justify-center gap-4 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 ${
        dark ? "bg-white text-black hover:bg-white/90" : "bg-black text-white hover:bg-black/85"
      }`}
    >
      <span>{children}</span>
      <span className={`h-5 w-px ${dark ? "bg-black/15" : "bg-white/20"}`} />
      <span className={dark ? "text-black/62" : "text-white/68"}>{formatPrice(price)}</span>
      <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </a>
  );
}

function FeatureCard({ icon: Icon, title, text }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="rounded-[2rem] border border-black/5 bg-white p-7 shadow-[0_20px_70px_rgba(0,0,0,0.06)]"
    >
      <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-black text-white">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-xl font-semibold tracking-tight text-black">{title}</h3>
      <p className="mt-3 text-base leading-7 text-black/60">{text}</p>
    </motion.div>
  );
}

function AppleHeroPoster() {
  return (
    <div className="relative aspect-[9/16] overflow-hidden rounded-[2rem] bg-zinc-950">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(255,255,255,0.40),transparent_30%),radial-gradient(circle_at_70%_62%,rgba(120,180,230,0.24),transparent_32%),linear-gradient(180deg,#111_0%,#050505_100%)]" />
      <div className="absolute inset-0 opacity-[0.10] bg-[linear-gradient(90deg,#fff_0_1px,transparent_1px),linear-gradient(180deg,#fff_0_1px,transparent_1px)] bg-[length:44px_44px]" />
      <div className="absolute left-7 top-8 z-20 rounded-2xl bg-black/30 p-4 backdrop-blur-sm">
        <div className="text-xs font-semibold uppercase tracking-[0.24em] text-white/58">Vision AI</div>
        <div className="mt-2 max-w-[12rem] text-4xl font-semibold uppercase leading-[0.9] tracking-[-0.05em] text-white">
          Move with context
        </div>
      </div>
      <div className="absolute right-7 top-8 z-20 grid gap-2">
        {[Languages, Navigation, Eye].map((Icon, index) => (
          <div key={index} className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-white backdrop-blur-xl">
            <Icon className="h-5 w-5" />
          </div>
        ))}
      </div>

      <div className="absolute bottom-[18%] left-1/2 z-10 h-[58%] w-[72%] -translate-x-1/2">
        <div className="absolute left-1/2 top-[4%] h-[30%] w-[38%] -translate-x-1/2 rounded-[46%_46%_44%_44%] bg-[linear-gradient(135deg,#d7a37f,#f2c2a0_50%,#8d5a42)] shadow-[inset_0_10px_20px_rgba(255,255,255,0.22),0_24px_50px_rgba(0,0,0,0.45)]" />
        <div className="absolute left-1/2 top-0 h-[15%] w-[48%] -translate-x-1/2 rounded-[55%_55%_36%_36%] bg-[linear-gradient(135deg,#201c1c,#050505)] shadow-[0_16px_30px_rgba(0,0,0,0.38)]" />
        <div className="absolute left-1/2 top-[18%] z-20 h-[12%] w-[60%] -translate-x-1/2">
          <div className="absolute left-[8%] top-0 h-full w-[37%] rounded-[36%] border-[7px] border-black bg-[linear-gradient(135deg,rgba(255,255,255,0.9),rgba(165,205,235,0.52),rgba(20,25,34,0.68))] shadow-[0_14px_26px_rgba(0,0,0,0.32)]" />
          <div className="absolute right-[8%] top-0 h-full w-[37%] rounded-[36%] border-[7px] border-black bg-[linear-gradient(135deg,rgba(255,255,255,0.9),rgba(165,205,235,0.52),rgba(20,25,34,0.68))] shadow-[0_14px_26px_rgba(0,0,0,0.32)]" />
          <div className="absolute left-1/2 top-[40%] h-[9px] w-[16%] -translate-x-1/2 rounded-full bg-black" />
          <div className="absolute left-[-7%] top-[39%] h-[8px] w-[18%] rounded-full bg-black" />
          <div className="absolute right-[-7%] top-[39%] h-[8px] w-[18%] rounded-full bg-black" />
        </div>
        <div className="absolute left-[38%] top-[32%] h-[9%] w-[24%] rounded-b-full bg-[linear-gradient(135deg,#d7a37f,#f2c2a0)]" />
        <div className="absolute left-1/2 top-[38%] h-[56%] w-[84%] -translate-x-1/2 rounded-[42%_42%_18%_18%] bg-[linear-gradient(135deg,#f5f5f7,#bfc1c2_48%,#202124)] shadow-[inset_0_18px_32px_rgba(255,255,255,0.55),0_32px_70px_rgba(0,0,0,0.50)]" />
        <div className="absolute left-1/2 top-[58%] z-20 h-12 w-10 -translate-x-1/2 text-black/65">
          <div className="absolute left-[32%] top-0 h-3 w-5 -rotate-[28deg] rounded-[80%_20%_80%_20%] bg-black/65" />
          <div className="absolute left-1/2 top-3 h-8 w-7 -translate-x-1/2 rounded-[55%_45%_48%_52%] bg-black/65" />
          <div className="absolute right-0 top-5 h-4 w-3 rounded-full bg-[#d8d9dc]" />
        </div>
        <div className="absolute left-[8%] top-[48%] h-[36%] w-[18%] rotate-[18deg] rounded-full bg-[linear-gradient(135deg,#f5f5f7,#8f9298)]" />
        <div className="absolute right-[8%] top-[48%] h-[36%] w-[18%] rotate-[-18deg] rounded-full bg-[linear-gradient(135deg,#f5f5f7,#8f9298)]" />
      </div>

      <div className="absolute left-7 top-[45%] z-30 rounded-2xl border border-white/10 bg-black/50 px-4 py-3 text-sm font-semibold text-white shadow-2xl backdrop-blur-xl">
        Translate menu
      </div>
      <div className="absolute right-7 top-[54%] z-30 rounded-2xl border border-white/10 bg-white/85 px-4 py-3 text-sm font-semibold text-black shadow-2xl backdrop-blur-xl">
        Turn left 80m
      </div>
      <div className="absolute inset-x-0 bottom-0 z-30 h-[38%] bg-gradient-to-t from-black via-black/70 to-transparent" />
      <div className="absolute inset-x-7 bottom-7 z-40 flex items-end justify-between gap-4">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/42">AI travel layer</div>
          <div className="mt-1 text-xl font-semibold text-white">Live view</div>
        </div>
        <div className="max-w-[9rem] text-right text-xs font-semibold leading-5 text-white/54">
          Translation, routes and context in your field of view.
        </div>
      </div>
      <div className="pointer-events-none absolute inset-3 rounded-[2rem] ring-1 ring-white/10" />
    </div>
  );
}

function Glasses3DModel({ selectedColor = "Midnight", compact = false, showHint = true }) {
  const color = getColorway(selectedColor);
  const [view, setView] = useState(compact ? "Three quarter" : "Front");
  const [rotation, setRotation] = useState(compact ? { x: -8, y: -24 } : { x: -8, y: 0 });
  const dragState = useRef({ active: false, startX: 0, startY: 0, baseX: -8, baseY: 0 });

  const setPreset = (preset) => {
    setView(preset);

    if (preset === "Front") {
      setRotation({ x: -7, y: 0 });
    }

    if (preset === "Three quarter") {
      setRotation({ x: -8, y: -24 });
    }

    if (preset === "Side") {
      setRotation({ x: -6, y: -42 });
    }
  };

  const onPointerDown = (event) => {
    dragState.current = {
      active: true,
      startX: event.clientX,
      startY: event.clientY,
      baseX: rotation.x,
      baseY: rotation.y,
    };

    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event) => {
    if (!dragState.current.active) return;

    const nextY = dragState.current.baseY + (event.clientX - dragState.current.startX) * 0.18;
    const nextX = dragState.current.baseX - (event.clientY - dragState.current.startY) * 0.1;

    setRotation({
      x: Math.max(-18, Math.min(12, nextX)),
      y: Math.max(-56, Math.min(56, nextY)),
    });
  };

  const stopDrag = () => {
    dragState.current.active = false;
  };

  return (
    <div className="mx-auto w-full max-w-6xl">
      {!compact && (
        <div className="mb-6 flex justify-center">
          <div className="inline-flex rounded-full border border-black/5 bg-white p-1 shadow-[0_10px_40px_rgba(0,0,0,0.06)]">
            {["Front", "Three quarter", "Side"].map((item) => (
              <button
                key={item}
                onClick={() => setPreset(item)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  view === item ? "bg-black text-white" : "text-black/50 hover:text-black"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}

      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
        className={`relative cursor-grab overflow-hidden rounded-[3rem] p-3 active:cursor-grabbing ${
          compact
            ? "h-[460px] bg-[radial-gradient(circle_at_50%_12%,rgba(255,255,255,0.16),transparent_34%),linear-gradient(160deg,#191919,#050505)]"
            : "h-[500px] bg-[radial-gradient(circle_at_50%_12%,rgba(255,255,255,0.95),transparent_34%),linear-gradient(145deg,#ffffff,#e9e9ee)] shadow-[0_35px_130px_rgba(0,0,0,0.10)] sm:h-[680px]"
        }`}
      >
        <div
          className="absolute left-1/2 top-[11%] h-[360px] w-[360px] -translate-x-1/2 rounded-full blur-3xl"
          style={{ backgroundColor: color.glow }}
        />

        {showHint && (
          <div className="absolute left-1/2 top-7 z-10 -translate-x-1/2 rounded-full bg-white/80 px-4 py-2 text-xs font-semibold text-black/50 shadow-xl backdrop-blur-xl">
            Drag to rotate
          </div>
        )}

        <div className="absolute inset-x-12 bottom-16 h-20 rounded-full bg-black/25 blur-3xl" />

        <div
          className={`absolute left-1/2 top-1/2 max-w-[92%] -translate-x-1/2 -translate-y-1/2 ${
            compact ? "h-[280px] w-[760px]" : "h-[330px] w-[900px] sm:h-[420px]"
          }`}
          style={{ perspective: "1400px" }}
        >
          <motion.div
            animate={{ rotateX: rotation.x, rotateY: rotation.y }}
            transition={{ type: "spring", stiffness: 95, damping: 18 }}
            className="relative h-full w-full"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div
              className="absolute left-1/2 top-[47%] h-[88px] w-[86%] -translate-x-1/2 -translate-y-1/2 rounded-[5rem] shadow-[0_44px_110px_rgba(0,0,0,0.30)]"
              style={{ background: color.frame, transform: "translateZ(-22px)" }}
            />

            <div
              className="absolute left-[7%] top-[17%] h-[62%] w-[38%] rounded-[34%] border-[24px] shadow-[inset_0_10px_28px_rgba(255,255,255,0.78),inset_0_-20px_45px_rgba(0,0,0,0.22),0_26px_60px_rgba(0,0,0,0.22)] sm:border-[34px]"
              style={{ background: color.lens, borderColor: "#050505", transform: "translateZ(42px)" }}
            >
              <div className="absolute left-[13%] top-[14%] h-2 w-[58%] rounded-full bg-white/70 blur-[1px]" />
              <div className="absolute left-[18%] top-[30%] rounded-xl bg-black/70 px-3 py-2 text-[11px] font-semibold text-white shadow-2xl backdrop-blur">
                Translate
              </div>
            </div>

            <div
              className="absolute right-[7%] top-[17%] h-[62%] w-[38%] rounded-[34%] border-[24px] shadow-[inset_0_10px_28px_rgba(255,255,255,0.72),inset_0_-20px_45px_rgba(0,0,0,0.24),0_26px_60px_rgba(0,0,0,0.22)] sm:border-[34px]"
              style={{ background: color.lens, borderColor: "#050505", transform: "translateZ(42px)" }}
            >
              <div className="absolute left-[14%] top-[13%] h-2 w-[52%] rounded-full bg-white/70 blur-[1px]" />
              <div className="absolute right-[14%] top-[55%] rounded-xl bg-black/70 px-3 py-2 text-[11px] font-semibold text-white shadow-2xl backdrop-blur">
                Navigate
              </div>
            </div>

            <div
              className="absolute left-1/2 top-[43%] h-[48px] w-[17%] rounded-[2rem] shadow-[0_18px_35px_rgba(0,0,0,0.28)]"
              style={{ background: color.frame, transform: "translateZ(55px) translateX(-50%)" }}
            />

            <div
              className="absolute left-[-8%] top-[34%] h-[72px] w-[28%] rounded-[3rem] shadow-[0_24px_60px_rgba(0,0,0,0.28)]"
              style={{ background: color.side, transform: "rotateY(-62deg) translateZ(-18px)", transformOrigin: "right center" }}
            >
              <div className="absolute left-[18%] top-1/2 h-8 w-8 -translate-y-1/2 rounded-xl bg-white/90 text-center text-[10px] font-black leading-8 text-black shadow-lg">
                AI
              </div>
            </div>

            <div
              className="absolute right-[-8%] top-[34%] h-[72px] w-[28%] rounded-[3rem] shadow-[0_24px_60px_rgba(0,0,0,0.28)]"
              style={{ background: color.side, transform: "rotateY(62deg) translateZ(-18px)", transformOrigin: "left center" }}
            />

            <div
              className="absolute left-[-16%] top-[47%] h-[24px] w-[34%] rounded-full shadow-xl"
              style={{ background: color.side, transform: "rotateY(-74deg) rotateZ(8deg) translateZ(-70px)", transformOrigin: "right center" }}
            />

            <div
              className="absolute right-[-16%] top-[47%] h-[24px] w-[34%] rounded-full shadow-xl"
              style={{ background: color.side, transform: "rotateY(74deg) rotateZ(-8deg) translateZ(-70px)", transformOrigin: "left center" }}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function ProductShowcase({ selectedColor }) {
  return <Glasses3DModel selectedColor={selectedColor} />;
}

function ColorSelector({ selectedColor, onSelect, dark = false }) {
  return (
    <div className="flex flex-wrap gap-3">
      {colorways.map((color) => {
        const isActive = selectedColor === color.name;
        return (
          <button
            key={color.name}
            onClick={() => onSelect(color.name)}
            className={`group flex items-center gap-3 rounded-full border py-2 pl-2 pr-4 text-sm font-semibold transition ${
              isActive
                ? dark
                  ? "border-white bg-white text-black"
                  : "border-black bg-black text-white"
                : dark
                  ? "border-white/15 text-white/70 hover:bg-white/10"
                  : "border-black/10 text-black/55 hover:bg-black/5"
            }`}
          >
            <span
              className="h-7 w-7 rounded-full border border-black/10 shadow-inner"
              style={{ background: color.frame }}
            />
            {color.label}
          </button>
        );
      })}
    </div>
  );
}

function BuyProductVisual({ selectedColor }) {
  const color = getColorway(selectedColor);

  return (
    <div className="relative h-full min-h-[620px] overflow-hidden bg-[radial-gradient(circle_at_50%_25%,rgba(255,255,255,0.20),transparent_36%),linear-gradient(160deg,#191919,#050505)] p-6">
      <div
        className="absolute left-1/2 top-16 h-[420px] w-[420px] -translate-x-1/2 rounded-full blur-3xl"
        style={{ backgroundColor: color.glow }}
      />
      <div className="relative z-10 mt-4 rounded-[2.5rem] border border-white/10 bg-white/[0.04] p-3 backdrop-blur-xl">
        <Glasses3DModel selectedColor={selectedColor} compact showHint={false} />
      </div>
      <div className="absolute left-8 right-8 top-10 z-20 rounded-[2rem] border border-white/10 bg-white/[0.07] p-5 backdrop-blur-xl">
        <div className="text-sm text-white/45">Selected color</div>
        <div className="mt-1 text-2xl font-semibold">{color.label}</div>
      </div>
      <div className="absolute inset-x-8 bottom-10 z-20 rounded-[2.5rem] border border-white/10 bg-white/[0.08] p-6 backdrop-blur-xl">
        <div className="text-sm text-white/45">Includes</div>
        <div className="mt-4 grid gap-3 text-sm text-white/74">
          <div>AI travel layer</div>
          <div>Live translation</div>
          <div>Navigation assistant</div>
          <div>Charging case</div>
        </div>
      </div>
    </div>
  );
}

function ProductMoment({ icon: Icon, title, text }) {
  return (
    <div className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-7 backdrop-blur-xl">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-black">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mt-8 text-2xl font-semibold tracking-tight">{title}</h3>
      <p className="mt-4 leading-7 text-white/55">{text}</p>
    </div>
  );
}

export default function AppleAIGlassesLanding() {
  const [active, setActive] = useState("Standard");
  const [selectedColor, setSelectedColor] = useState("Midnight");
  const price = getModelPrice(active);
  const models = useMemo(() => ["Standard", "Pro"], []);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    console.assert(
      pricingTests.every((test) => getModelPrice(test.model) === test.expectedPrice),
      "Pricing test failed"
    );
    console.assert(
      colorTests.every((colorName) => Boolean(getColorway(colorName))),
      "Colorway test failed"
    );
  }, []);

  function selectModel(model) {
    setActive(model);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#f5f5f7] text-black selection:bg-black selection:text-white">
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-2xl">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#top" className="text-sm font-semibold tracking-tight text-white">
            Vision AI Glasses
          </a>
          <div className="hidden items-center gap-7 text-xs text-white/65 md:flex">
            <a href="#model" className="hover:text-white">Model</a>
            <a href="#intelligence" className="hover:text-white">AI</a>
            <a href="#features" className="hover:text-white">Features</a>
            <a href="#buy" className="hover:text-white">Buy</a>
          </div>
          <a href="#buy" className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-black transition hover:bg-white/90">
            Buy · {formatPrice(basePrice)}
          </a>
        </div>
      </nav>

      <section id="top" className="relative flex min-h-screen items-center bg-black px-5 pt-24 text-white sm:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_25%,rgba(255,255,255,0.18),transparent_36%),radial-gradient(circle_at_80%_65%,rgba(120,120,120,0.20),transparent_28%)]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#f5f5f7] to-transparent" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.86fr]">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <Pill>Wanna travel without restrictions?</Pill>
            <h1 className="mt-8 max-w-4xl text-6xl font-semibold tracking-[-0.075em] sm:text-7xl lg:text-8xl">
              Be confident in your move.
            </h1>
            <p className="mt-7 max-w-2xl text-xl leading-8 text-white/62 sm:text-2xl sm:leading-9">
              AI smart glasses that translate the world around you, guide you through new places, and give you instant context without pulling out your phone.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <CTA dark price={basePrice}>Buy now</CTA>
              <a href="#model" className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                View product <Maximize2 className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-5 text-sm text-white/42">From {formatPrice(basePrice)} · Standard and Pro models</div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15, duration: 0.9 }} className="relative">
            <div className="absolute -inset-8 rounded-[3rem] bg-white/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.04] p-3 shadow-[0_50px_140px_rgba(0,0,0,0.55)] backdrop-blur-xl">
              <AppleHeroPoster />
            </div>
          </motion.div>
        </div>
      </section>

      <section id="model" className="px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-6xl text-center">
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-sm font-semibold uppercase tracking-[0.24em] text-black/40">
            New country?
          </motion.p>
          <motion.h2 initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 }} className="mt-5 text-5xl font-semibold tracking-[-0.06em] sm:text-7xl">
            The world becomes readable.
          </motion.h2>
          <p className="mx-auto mt-7 max-w-3xl text-xl leading-9 text-black/56">
            A lightweight frame with an AI layer built for translation, navigation and real-time visual context.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-6xl">
          <ProductShowcase selectedColor={selectedColor} />
        </div>
      </section>

      <section id="intelligence" className="bg-black px-5 py-24 text-white sm:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-end gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/40">Real-time intelligence</p>
              <h2 className="mt-5 text-5xl font-semibold tracking-[-0.06em] sm:text-7xl">From lost to locked in.</h2>
            </div>
            <p className="text-xl leading-9 text-white/55">
              Land in a new city, look around, and instantly understand what matters: signs, routes, places, menus and the next move.
            </p>
          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-3">
            <ProductMoment icon={Languages} title="Instant language layer" text="Foreign text becomes clear in your field of view, so airports, streets and menus feel simple." />
            <ProductMoment icon={Map} title="Spatial directions" text="See subtle navigation prompts while staying present in the city instead of staring down at a phone." />
            <ProductMoment icon={MessageCircle} title="Conversation help" text="Get quick context for what someone says and respond with more confidence in unfamiliar moments." />
          </div>
        </div>
      </section>

      <section id="features" className="px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-black/40">AI layer</p>
            <h2 className="mt-5 text-5xl font-semibold tracking-[-0.06em] sm:text-7xl">Designed for motion.</h2>
            <p className="mt-7 text-xl leading-9 text-black/56">Not another screen. A quiet assistant that helps you move through real spaces faster.</p>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <FeatureCard icon={Languages} title="Live translation" text="Read signs, menus and short phrases in your preferred language directly inside the lens." />
            <FeatureCard icon={Navigation} title="Street navigation" text="Subtle turn hints and location context keep you moving without staring at your phone." />
            <FeatureCard icon={Feather} title="Lightweight feel" text="A thin everyday frame built for city walks, airports, cafes and long travel days." />
            <FeatureCard icon={BatteryCharging} title="All-day rhythm" text="Optimized for short AI moments across the day, from directions to quick translations." />
            <FeatureCard icon={Shield} title="Private by design" text="Control when AI is active. Keep the interface minimal, personal and intentional." />
            <FeatureCard icon={Eye} title="Visual context" text="Point your attention at what you see and get fast explanations without breaking your flow." />
          </div>
        </div>
      </section>

      <section id="travel" className="relative overflow-hidden bg-white px-5 py-24 sm:px-8 lg:py-32">
        <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-black/[0.04] blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div className="rounded-[3rem] bg-[#f5f5f7] p-6 shadow-inner sm:p-10">
            <div className="aspect-[4/5] rounded-[2.5rem] bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.85),transparent_32%),linear-gradient(145deg,#111,#000)] p-8 text-white shadow-[0_25px_90px_rgba(0,0,0,0.16)]">
              <div className="flex h-full flex-col justify-between">
                <div className="flex items-center justify-between text-sm text-white/50">
                  <span>AI View</span>
                  <span>Seoul · Live</span>
                </div>
                <div>
                  <div className="mb-5 inline-flex rounded-2xl bg-white/10 px-4 py-3 backdrop-blur-xl">Coffee shop · 80m</div>
                  <div className="mb-5 inline-flex rounded-2xl bg-white/10 px-4 py-3 backdrop-blur-xl">Metro entrance · left</div>
                  <div className="inline-flex rounded-2xl bg-white px-4 py-3 font-semibold text-black">Menu translated</div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-black/40">Confidence mode</p>
            <h2 className="mt-5 text-5xl font-semibold tracking-[-0.06em] sm:text-7xl">Know what to do next.</h2>
            <p className="mt-7 text-xl leading-9 text-black/56">
              Translation, navigation and visual context work together in one clean layer, so every unfamiliar place feels easier to move through.
            </p>
            <div className="mt-9 grid gap-4 text-base text-black/70">
              {["Translate the city around you.", "Find the right move without opening maps.", "Stay present while AI handles the context."].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-black text-white">
                    <Check className="h-3.5 w-3.5" />
                  </div>
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-10">
              <CTA price={basePrice}>Buy now</CTA>
            </div>
          </div>
        </div>
      </section>

      <section id="buy" className="px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[3rem] bg-black text-white shadow-[0_30px_120px_rgba(0,0,0,0.25)]">
          <div className="grid gap-0 lg:grid-cols-[1fr_0.9fr]">
            <div className="p-8 sm:p-12 lg:p-16">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white/70">
                <ShoppingBag className="h-4 w-4" /> Available now · From {formatPrice(basePrice)}
              </div>
              <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <h2 className="text-5xl font-semibold tracking-[-0.06em] sm:text-7xl">Move lighter.</h2>
                <div className="shrink-0 rounded-3xl bg-white/10 px-5 py-4 text-left backdrop-blur-xl">
                  <div className="text-xs uppercase tracking-[0.2em] text-white/38">Price</div>
                  <div className="mt-1 text-3xl font-semibold">{formatPrice(price)}</div>
                </div>
              </div>
              <p className="mt-6 max-w-xl text-xl leading-9 text-white/58">
                Choose your model, pick a finish and activate the AI travel layer.
              </p>

              <div className="mt-10">
                <div className="mb-3 text-sm font-semibold text-white/45">Model</div>
                <div className="flex flex-wrap gap-3">
                  {models.map((model) => (
                    <button
                      key={model}
                      onClick={() => selectModel(model)}
                      className={`rounded-full border px-5 py-3 text-sm font-semibold transition ${
                        active === model ? "border-white bg-white text-black" : "border-white/15 text-white/70 hover:bg-white/10"
                      }`}
                    >
                      {model} · {formatPrice(getModelPrice(model))}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <div className="mb-3 text-sm font-semibold text-white/45">Finish</div>
                <ColorSelector selectedColor={selectedColor} onSelect={setSelectedColor} dark />
              </div>

              <div className="mt-10 rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 backdrop-blur-xl">
                <div className="text-sm text-white/45">Selected</div>
                <div className="mt-1 text-xl font-semibold">{active} · {getColorway(selectedColor).label}</div>
              </div>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <button className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-black transition hover:bg-white/90">
                  <span>Buy now</span>
                  <span className="h-5 w-px bg-black/15" />
                  <span>{formatPrice(price)}</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  onClick={() => selectModel(active === "Standard" ? "Pro" : "Standard")}
                  className="rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-white/70 transition hover:bg-white/10"
                >
                  {active === "Standard" ? "Upgrade to Pro" : "Switch to Standard"}
                </button>
              </div>
            </div>
            <BuyProductVisual selectedColor={selectedColor} />
          </div>
        </div>
      </section>

      <footer className="border-t border-black/5 px-5 py-10 text-center text-xs text-black/40 sm:px-8">
        Vision AI Glasses · AI-powered travel, translation and navigation eyewear.
      </footer>
    </main>
  );
}
