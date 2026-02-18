import { useMemo, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Leaf,
  Zap,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  IndianRupee,
  Sprout,
  Droplets,
  ShieldCheck,
} from "lucide-react";
import { mainPackages, additionalPackages, modularProducts } from "@/data/products";
import PackageCard from "@/components/PackageCard";
import ModularCard from "@/components/ModularCard";
import heroImg from "@/assets/hero-farm.jpg";
import baseImg from "@/assets/base-aiot.jpg";
import proImg from "@/assets/pro-iot.jpg";

const packageImages = [baseImg, proImg];
const packageInvestment = 90000;

const beforePoints = [
  "Irrigation decisions based on guesswork or delayed checks",
  "High electricity bills due to long pump run-time",
  "Repeated manual visits and labor dependency",
  "Yield loss from late action and inconsistent schedules",
];

const afterPoints = [
  "Sensor-driven irrigation with timely automation",
  "Optimized pump operation for lower power spend",
  "Real-time alerts and remote farm control from mobile",
  "Healthier crop cycle with better output consistency",
];

const useCases = [
  {
    crop: "Paddy",
    detail: "Automate water level and irrigation timing to reduce overflooding and power use.",
  },
  {
    crop: "Wheat",
    detail: "Use smart scheduling to maintain soil moisture and avoid stress during growth stages.",
  },
  {
    crop: "Sugarcane",
    detail: "Run fertigation and irrigation with better precision across long crop duration.",
  },
  {
    crop: "Vegetables",
    detail: "Improve quality and uniform growth by frequent, controlled irrigation cycles.",
  },
  {
    crop: "Orchards",
    detail: "Zone-based automation helps each block get the right water and nutrients.",
  },
  {
    crop: "Greenhouse",
    detail: "Monitor key parameters and reduce losses from manual control errors.",
  },
];

const testimonials = [
  {
    name: "Ramesh Yadav",
    location: "Karnal, Haryana",
    crop: "Paddy + Wheat",
    image: heroImg,
    quote:
      "Earlier I had to visit the field many times a day. Now I monitor from my phone, power bill is lower, and crop condition is more stable.",
  },
  {
    name: "Suresh Patel",
    location: "Vadodara, Gujarat",
    crop: "Vegetables",
    image: baseImg,
    quote:
      "INNOSENSE helped me reduce water wastage and labor pressure. My productivity improved and I can plan the season with more confidence.",
  },
  {
    name: "Mahendra Singh",
    location: "Kota, Rajasthan",
    crop: "Orchard",
    image: proImg,
    quote:
      "Automation reduced missed irrigation timings. Crop response is better and overall farm operations are smoother than before.",
  },
];

const faqs = [
  {
    question: "Will this work if internet is unstable in my village?",
    answer:
      "Yes. Core automation rules continue locally, and data syncs when network is available. You still get control and alerts when connectivity returns.",
  },
  {
    question: "Can it connect with my existing pump and pipeline?",
    answer:
      "In most cases, yes. The team maps your current setup and recommends the right controller and sensor combination without replacing everything.",
  },
  {
    question: "How fast is installation and training?",
    answer:
      "Typical installations are completed quickly after site assessment, followed by hands-on guidance so farm staff can operate confidently.",
  },
  {
    question: "How does this increase profit, not just convenience?",
    answer:
      "Profit improves through lower energy and labor costs, reduced avoidable crop stress, and more consistent yield output across the season.",
  },
];

const Index = () => {
  const [showMore, setShowMore] = useState(false);
  const [roi, setRoi] = useState({
    acres: 10,
    monthlyPowerBill: 18000,
    monthlyLaborCost: 12000,
    yearlyYieldValue: 350000,
  });
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const amount = 280;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -amount : amount,
        behavior: "smooth",
      });
    }
  };

  const roiResult = useMemo(() => {
    const yearlyPowerSavings = roi.monthlyPowerBill * 0.22 * 12;
    const yearlyLaborSavings = roi.monthlyLaborCost * 0.28 * 12;
    const yearlyYieldGain = roi.yearlyYieldValue * 0.12;
    const yearlyTotalGain = yearlyPowerSavings + yearlyLaborSavings + yearlyYieldGain;
    const paybackMonths = yearlyTotalGain > 0 ? (packageInvestment / yearlyTotalGain) * 12 : 0;

    return {
      yearlyPowerSavings,
      yearlyLaborSavings,
      yearlyYieldGain,
      yearlyTotalGain,
      paybackMonths,
    };
  }, [roi]);

  const formatInr = (value: number) =>
    new Intl.NumberFormat("en-IN", {
      maximumFractionDigits: 0,
      style: "currency",
      currency: "INR",
    }).format(value);

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-md">
        <div className="container flex h-16 items-center justify-between">
          <motion.div
            className="flex items-center gap-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Leaf className="h-6 w-6 text-primary" />
            <span className="font-heading text-xl font-bold text-foreground">
              INNOFarms<span className="text-accent">.AI</span>
            </span>
          </motion.div>
          <motion.a
            href="https://www.innofarms.ai/"
            target="_blank"
            rel="noopener noreferrer"
            className="gradient-accent rounded-lg px-4 py-2 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Us
          </motion.a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <motion.img
            src={heroImg}
            alt="Smart Farm"
            className="h-full w-full object-cover"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
          <div className="gradient-hero absolute inset-0" />
        </div>
        <div className="container relative z-10 py-24 text-center md:py-36">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <motion.div
              className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-sm text-primary-foreground backdrop-blur-sm"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Zap className="h-3.5 w-3.5" />
              INNOSENSE — Farm Automation Products
            </motion.div>
            <motion.h1
              className="font-heading text-4xl font-bold leading-tight text-primary-foreground md:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              AI-Powered Farm
              <br />
              Intelligence & Automation
            </motion.h1>
            <motion.p
              className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/80"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Save input & operation cost and improve yield — "Grow More in Less"
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* All Packages Section */}
      <section className="container py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="font-heading text-3xl font-bold text-foreground md:text-4xl">
            Our Automation Packages
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Choose the right automation tier for your farming operation.
          </p>
        </motion.div>

        {/* Main Packages */}
        <div className="grid gap-8 md:grid-cols-2">
          {mainPackages.map((pkg, i) => (
            <PackageCard
              key={pkg.id}
              pkg={pkg}
              image={packageImages[i]}
              index={i}
              variant={i === 1 ? "accent" : "primary"}
            />
          ))}
        </div>

        {/* Expandable: Additional Packages + Single Units */}
        <AnimatePresence>
          {showMore && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              {/* Additional Packages */}
              <div className="mt-10">
                <motion.h3
                  className="mb-6 text-center font-heading text-xl font-bold text-foreground md:text-2xl"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                >
                  Specialized Packages
                </motion.h3>
                <div className="grid gap-8 md:grid-cols-3">
                  {additionalPackages.map((pkg, i) => (
                    <PackageCard
                      key={pkg.id}
                      pkg={pkg}
                      image={packageImages[i % 2]}
                      index={i}
                      variant={i === 1 ? "accent" : "primary"}
                    />
                  ))}
                </div>
              </div>

              {/* Single Units — horizontal carousel */}
              <div className="mt-14">
                <motion.h3
                  className="mb-6 text-center font-heading text-xl font-bold text-foreground md:text-2xl"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                >
                  Our Single Units
                </motion.h3>
                <p className="mx-auto mb-8 max-w-xl text-center text-sm text-muted-foreground">
                  Modular IoT sensors and controllers — mix and match to build your perfect farm automation stack.
                </p>

                {/* Carousel wrapper */}
                <div className="relative">
                  {/* Scroll buttons */}
                  <button
                    onClick={() => scrollCarousel("left")}
                    className="absolute -left-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-border bg-card p-2 text-foreground shadow-lg transition-all hover:bg-primary hover:text-primary-foreground md:-left-5"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => scrollCarousel("right")}
                    className="absolute -right-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-border bg-card p-2 text-foreground shadow-lg transition-all hover:bg-primary hover:text-primary-foreground md:-right-5"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>

                  {/* Scrollable row */}
                  <div
                    ref={scrollRef}
                    className="scrollbar-hide flex gap-5 overflow-x-auto px-2 py-4"
                    style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                  >
                    {modularProducts.map((product, i) => (
                      <motion.div
                        key={product.id}
                        className="w-[250px] flex-shrink-0"
                        initial={{ opacity: 0, x: 60 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.45,
                          delay: 0.15 + i * 0.08,
                          ease: "easeOut",
                        }}
                      >
                        <ModularCard product={product} index={i} />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Show More / Less Button — at the bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <motion.button
            onClick={() => setShowMore(!showMore)}
            className="inline-flex items-center gap-2 rounded-xl border-2 border-primary bg-card px-8 py-3 font-heading text-sm font-bold text-primary transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {showMore ? "Show Less" : "Show More Packages"}
            <ChevronDown
              className={`h-5 w-5 transition-transform duration-300 ${showMore ? "rotate-180" : ""}`}
            />
          </motion.button>
        </motion.div>

        {/* Why Buy Section */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="section-atmosphere mt-10 rounded-2xl p-6 md:p-8"
        >
          <h3 className="text-center font-heading text-2xl font-bold text-foreground">
            This Is Not a Cost. It Is a Profit-Making Farm Investment.
          </h3>
          <p className="mx-auto mt-2 max-w-3xl text-center text-muted-foreground">
            Every season, farmers lose money through delayed irrigation, high power usage, labor dependency, and avoidable mistakes.
            INNOSENSE automation helps you run your farm with precision so you can protect yield, reduce waste, and improve per-acre returns.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <motion.div
              className="benefit-card-3d rounded-xl border border-border bg-background p-4"
              whileHover={{ scale: 1.01 }}
            >
              <p className="font-semibold text-foreground">Cut Daily Operating Costs</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Reduce repeated field visits, manual supervision, and unnecessary labor hours with smart automation and instant alerts.
              </p>
            </motion.div>
            <motion.div
              className="benefit-card-3d rounded-xl border border-border bg-background p-4"
              whileHover={{ scale: 1.01 }}
            >
              <p className="font-semibold text-foreground">Save More on Electricity</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Run pumps and equipment only when required. Better scheduling means lower power bills and less energy waste.
              </p>
            </motion.div>
            <motion.div
              className="benefit-card-3d rounded-xl border border-border bg-background p-4"
              whileHover={{ scale: 1.01 }}
            >
              <p className="font-semibold text-foreground">Improve Yield and Crop Quality</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Give crops the right water and nutrient dose at the right time to reduce stress and achieve stronger, more consistent output.
              </p>
            </motion.div>
            <motion.div
              className="benefit-card-3d rounded-xl border border-border bg-background p-4"
              whileHover={{ scale: 1.01 }}
            >
              <p className="font-semibold text-foreground">Avoid Manual Mistakes and Losses</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Prevent missed schedules, over-irrigation, and wrong timing with rule-based controls that work reliably every day.
              </p>
            </motion.div>
          </div>
          <p className="mx-auto mt-6 max-w-3xl text-center text-sm font-medium text-foreground">
            When your farm runs on data and automation, you spend less, harvest better, and grow profit with confidence season after season.
          </p>
        </motion.div>
      </section>

      {/* Before vs After */}
      <section className="container pb-10 md:pb-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid gap-6 md:grid-cols-2"
        >
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="font-heading text-xl font-bold text-foreground">Before Automation</h3>
            <p className="mt-2 text-sm text-muted-foreground">Common pain points that quietly reduce farm profit.</p>
            <ul className="mt-4 space-y-2 text-sm text-foreground">
              {beforePoints.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-primary/30 bg-primary/5 p-6">
            <h3 className="font-heading text-xl font-bold text-foreground">After INNOSENSE</h3>
            <p className="mt-2 text-sm text-muted-foreground">Smart control that improves consistency, savings, and output.</p>
            <ul className="mt-4 space-y-2 text-sm text-foreground">
              {afterPoints.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </section>

      {/* ROI Calculator */}
      <section className="container pb-10 md:pb-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-border bg-card p-6 md:p-8"
        >
          <div className="text-center">
            <h3 className="font-heading text-2xl font-bold text-foreground">Estimate Your Farm ROI</h3>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-muted-foreground">
              Enter your farm numbers to see how automation can improve yearly profit and payback.
            </p>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <label className="text-sm text-foreground">
              Total Farm Area (Acres)
              <input
                type="number"
                min={1}
                className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2 outline-none ring-primary/30 focus:ring-2"
                value={roi.acres}
                onChange={(e) => setRoi((prev) => ({ ...prev, acres: Number(e.target.value) || 0 }))}
              />
            </label>
            <label className="text-sm text-foreground">
              Monthly Electricity Bill (INR)
              <input
                type="number"
                min={0}
                className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2 outline-none ring-primary/30 focus:ring-2"
                value={roi.monthlyPowerBill}
                onChange={(e) => setRoi((prev) => ({ ...prev, monthlyPowerBill: Number(e.target.value) || 0 }))}
              />
            </label>
            <label className="text-sm text-foreground">
              Monthly Labor Cost (INR)
              <input
                type="number"
                min={0}
                className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2 outline-none ring-primary/30 focus:ring-2"
                value={roi.monthlyLaborCost}
                onChange={(e) => setRoi((prev) => ({ ...prev, monthlyLaborCost: Number(e.target.value) || 0 }))}
              />
            </label>
            <label className="text-sm text-foreground">
              Current Yearly Crop Value (INR)
              <input
                type="number"
                min={0}
                className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2 outline-none ring-primary/30 focus:ring-2"
                value={roi.yearlyYieldValue}
                onChange={(e) => setRoi((prev) => ({ ...prev, yearlyYieldValue: Number(e.target.value) || 0 }))}
              />
            </label>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-border bg-background p-4">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <IndianRupee className="h-4 w-4" /> Yearly Power Savings
              </p>
              <p className="mt-2 text-lg font-bold text-foreground">{formatInr(roiResult.yearlyPowerSavings)}</p>
            </div>
            <div className="rounded-xl border border-border bg-background p-4">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <ShieldCheck className="h-4 w-4" /> Yearly Labor Savings
              </p>
              <p className="mt-2 text-lg font-bold text-foreground">{formatInr(roiResult.yearlyLaborSavings)}</p>
            </div>
            <div className="rounded-xl border border-border bg-background p-4">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <Sprout className="h-4 w-4" /> Yield Value Gain
              </p>
              <p className="mt-2 text-lg font-bold text-foreground">{formatInr(roiResult.yearlyYieldGain)}</p>
            </div>
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-4">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <TrendingUp className="h-4 w-4" /> Total Yearly Benefit
              </p>
              <p className="mt-2 text-lg font-bold text-primary">{formatInr(roiResult.yearlyTotalGain)}</p>
            </div>
          </div>
          <p className="mt-4 text-center text-sm font-semibold text-foreground">
            Estimated Payback Period: {roiResult.paybackMonths > 0 ? roiResult.paybackMonths.toFixed(1) : "0.0"} months
            for an investment of {formatInr(packageInvestment)}
          </p>
        </motion.div>
      </section>

      {/* Crop Use Cases */}
      <section className="container pb-10 md:pb-14">
        <div className="mb-6 text-center">
          <h3 className="font-heading text-2xl font-bold text-foreground">Crop-Wise Use Cases</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            See how the same automation platform adapts to different crops and farm models.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {useCases.map((item) => (
            <motion.div
              key={item.crop}
              className="rounded-xl border border-border bg-card p-5"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="font-heading text-lg font-bold text-foreground">{item.crop}</p>
              <p className="mt-2 text-sm text-muted-foreground">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Farmer Testimonials */}
      <section className="container pb-10 md:pb-14">
        <div className="mb-6 text-center">
          <h3 className="font-heading text-2xl font-bold text-foreground">Farmer Success Stories</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Real experiences from farms using automation to improve operations and returns.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="overflow-hidden rounded-2xl border border-border bg-card"
            >
              <img src={item.image} alt={item.name} className="h-44 w-full object-cover" />
              <div className="p-5">
                <p className="text-sm leading-relaxed text-foreground">"{item.quote}"</p>
                <p className="mt-4 font-semibold text-foreground">{item.name}</p>
                <p className="text-xs text-muted-foreground">{item.location} • {item.crop}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="container pb-12 md:pb-16">
        <div className="mx-auto max-w-4xl rounded-2xl border border-border bg-card p-6 md:p-8">
          <h3 className="text-center font-heading text-2xl font-bold text-foreground">Farmer FAQ</h3>
          <div className="mt-5 space-y-3">
            {faqs.map((item) => (
              <details key={item.question} className="rounded-lg border border-border bg-background p-4">
                <summary className="cursor-pointer font-semibold text-foreground">{item.question}</summary>
                <p className="mt-2 text-sm text-muted-foreground">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="container pb-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="gradient-primary rounded-2xl p-8 text-center md:p-10"
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-primary-foreground">
            <Droplets className="h-4 w-4" />
            Limited Demo Slots This Month
          </p>
          <h3 className="mt-4 font-heading text-2xl font-bold text-primary-foreground md:text-3xl">
            Book a Free Farm Assessment and Get Your Custom ROI Report
          </h3>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-primary-foreground/85">
            We will review your crop, acreage, irrigation setup, and current costs to recommend the right package for maximum season profit.
          </p>
          <a
            href="https://www.innofarms.ai/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center rounded-xl bg-accent px-6 py-3 text-sm font-bold text-accent-foreground transition-opacity hover:opacity-90"
          >
            Talk to Farm Automation Expert
          </a>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-10">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-center gap-2">
              <Leaf className="h-5 w-5 text-primary" />
              <span className="font-heading text-lg font-bold text-foreground">
                INNOFarms<span className="text-accent">.AI</span>
              </span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              DLF Forum, DLF Cybercity, Gurugram, India &nbsp;|&nbsp; Business@INNOFarms.AI
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              © {new Date().getFullYear()} INNOFarms.AI — All rights reserved.
            </p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
