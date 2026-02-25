import {
  CheckCircle2,
  Circle,
  HelpCircle,
  ArrowLeft,
  ArrowRight,
  CreditCard,
  Shield,
  FileText,
  Lock,
  Clock,
} from "lucide-react";

/* ─────────────────────────────────────────────
   SMALL ATOMS
   ───────────────────────────────────────────── */

function StepIcon({
  status,
}: {
  status: "completed" | "active" | "pending";
}) {
  if (status === "completed") {
    return (
      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-accent">
        <CheckCircle2 className="w-5 h-5 text-accent-foreground" />
      </span>
    );
  }
  if (status === "active") {
    return (
      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary">
        <Circle className="w-4 h-4 text-primary-foreground fill-primary-foreground" />
      </span>
    );
  }
  return (
    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-muted border border-border">
      <Circle className="w-4 h-4 text-muted-foreground" />
    </span>
  );
}

function Badge({
  label,
  variant,
}: {
  label: string;
  variant: "completed" | "progress" | "pending";
}) {
  const base = "text-xs font-medium px-3 py-1 rounded-full";
  if (variant === "completed")
    return <span className={`${base} bg-accent/15 text-accent`}>{label}</span>;
  if (variant === "progress")
    return (
      <span className={`${base} bg-primary/15 text-primary`}>{label}</span>
    );
  return (
    <span className={`${base} bg-muted text-muted-foreground`}>{label}</span>
  );
}

function StepLabel({ step, title, center = false }: { step: string; title: string; center?: boolean }) {
  return (
    <div className={`flex flex-col ${center ? "items-center" : ""}`}>
      <span className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
        {step}
      </span>
      <span className={`text-sm font-semibold text-card-foreground ${center ? "text-center text-pretty" : ""}`}>
        {title}
      </span>
    </div>
  );
}

function FormInput({
  label,
  placeholder,
  type = "text",
}: {
  label: string;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full px-3 py-2.5 rounded-lg border border-border bg-card text-card-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-colors"
      />
    </div>
  );
}

/* ─────────────────────────────────────────────
   CONNECTOR LINE
   ───────────────────────────────────────────── */

function VerticalConnector({ active = false }: { active?: boolean }) {
  return (
    <span
      className={`w-0.5 h-8 rounded-full ${active ? "bg-accent" : "bg-border"}`}
    />
  );
}

function HorizontalConnector({ active = false }: { active?: boolean }) {
  return (
    <span
      className={`h-0.5 flex-1 rounded-full ${active ? "bg-accent" : "bg-border"}`}
    />
  );
}

/* ─────────────────────────────────────────────
   CARD: VERTICAL STEPPER (Left sidebar)
   ───────────────────────────────────────────── */

function VerticalStepper() {
  const steps = [
    { step: "Step 1", title: "Basic Details", status: "completed" as const },
    { step: "Step 2", title: "Company Details", status: "completed" as const },
    {
      step: "Step 3",
      title: "Subscription plan",
      status: "active" as const,
    },
    { step: "Step 4", title: "Payment details", status: "pending" as const },
  ];

  return (
    <div className="flex flex-col justify-between h-full bg-card rounded-2xl p-6 shadow-sm border border-border">
      {/* Logo */}
      <div className="flex flex-col gap-8">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary">
          <CreditCard className="w-5 h-5 text-primary-foreground" />
        </div>

        {/* Steps */}
        <div className="flex flex-col items-start">
          {steps.map((s, i) => (
            <div key={s.step} className="flex flex-col items-start">
              <div className="flex items-center gap-4">
                <StepIcon status={s.status} />
                <StepLabel step={s.step} title={s.title} />
              </div>
              {i < steps.length - 1 && (
                <div className="flex items-center ml-3.5 py-1">
                  <VerticalConnector
                    active={
                      s.status === "completed" ||
                      steps[i + 1].status === "completed"
                    }
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom area */}
      <div className="flex flex-col gap-4 mt-8">
        {/* Contact */}
        <div className="flex items-center gap-3">
          <span className="flex items-center justify-center w-8 h-8 rounded-full bg-muted">
            <HelpCircle className="w-4 h-4 text-muted-foreground" />
          </span>
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground">
              Having troubles?
            </span>
            <span className="text-sm font-semibold text-card-foreground">
              Contact us
            </span>
          </div>
        </div>

        {/* Decorative element */}
        <div className="relative w-full h-24 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 border-2 border-primary/30 rotate-45 rounded-md" />
            <div className="w-10 h-10 border-2 border-accent/30 rotate-12 rounded-md absolute top-3 right-6" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   CARD: HORIZONTAL STEPPER (Top center)
   ───────────────────────────────────────────── */

function HorizontalStepper() {
  const steps = [
    {
      step: "Step 1",
      title: "Card Details",
      status: "completed" as const,
    },
    {
      step: "Step 2",
      title: "Form Review",
      status: "completed" as const,
    },
    {
      step: "Step 3",
      title: "Authenticate OTP",
      status: "active" as const,
    },
    {
      step: "Step 4",
      title: "Create Code",
      status: "pending" as const,
    },
  ];

  return (
    <div className="flex flex-col bg-card rounded-2xl px-5 py-6 md:px-8 md:py-7 shadow-sm border border-border min-w-0">
      {/* Icons row with connectors */}
      <div className="flex items-center w-full px-2">
        {steps.map((s, i) => (
          <div key={s.step} className="flex items-center flex-1 last:flex-none">
            <div className="flex-shrink-0">
              <StepIcon status={s.status} />
            </div>
            {i < steps.length - 1 && <HorizontalConnector active={s.status === "completed"} />}
          </div>
        ))}
      </div>

      {/* Labels row */}
      <div className="grid grid-cols-4 mt-3 px-0">
        {steps.map((s) => (
          <div key={s.step} className="flex flex-col items-center gap-1 text-center min-w-0 px-1">
            <StepLabel step={s.step} title={s.title} center />
            <Badge
              label={
                s.status === "completed"
                  ? "Completed"
                  : s.status === "active"
                    ? "In Progress"
                    : "Pending"
              }
              variant={
                s.status === "completed"
                  ? "completed"
                  : s.status === "active"
                    ? "progress"
                    : "pending"
              }
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   CARD: REVIEW STATUS (Green card)
   ───────────────────────────────────────────── */

function ReviewStatusCard() {
  return (
    <div className="flex flex-col gap-3 bg-accent rounded-2xl px-5 py-4 shadow-sm text-accent-foreground">
      {/* Card Details - Completed */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex items-center justify-center w-8 h-8 rounded-full bg-accent-foreground/20">
            <CheckCircle2 className="w-4 h-4 text-accent-foreground" />
          </span>
          <span className="font-semibold text-sm text-accent-foreground">
            Card Details
          </span>
        </div>
        <Badge label="Completed" variant="completed" />
      </div>

      {/* Form Review - In Progress */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex items-center justify-center w-8 h-8 rounded-full bg-accent-foreground/20">
            <FileText className="w-4 h-4 text-accent-foreground" />
          </span>
          <span className="font-semibold text-sm text-accent-foreground">
            Form Review
          </span>
        </div>
        <Badge label="In Progress" variant="progress" />
      </div>

      {/* Description */}
      <p className="text-xs text-accent-foreground/80 leading-relaxed">
        Application and forms will go through a step by step review process.
      </p>
    </div>
  );
}

/* ─────────────────────────────────────────────
   CARD: APPLICATION REVIEW (Dark blue card)
   ───────────────────────────────────────────── */

function ApplicationReviewCard() {
  return (
    <div className="flex flex-col gap-3 bg-primary rounded-2xl px-5 py-4 shadow-sm text-primary-foreground">
      {/* Step Label */}
      <div className="flex items-center gap-2.5">
        <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary-foreground/15">
          <Shield className="w-4 h-4 text-primary-foreground" />
        </span>
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-wider text-primary-foreground/70 font-medium">
            Step 2
          </span>
          <span className="text-sm font-bold text-primary-foreground">
            Application Review
          </span>
        </div>
      </div>

      <p className="text-xs text-primary-foreground/70 leading-relaxed">
        Application and forms will go through a step by step review process.
      </p>

      {/* Time Remaining */}
      <div className="flex flex-col gap-1">
        <span className="text-[10px] uppercase tracking-widest text-primary-foreground/50 font-semibold">
          Time Remaining
        </span>
        <div className="flex items-center gap-2 bg-primary-foreground/10 rounded-lg px-3 py-2 w-fit">
          <Clock className="w-3.5 h-3.5 text-primary-foreground" />
          <span className="text-base font-bold text-primary-foreground">
            48 hours
          </span>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   CARD: PAYMENT DETAILS (Right form)
   ───────────────────────────────────────────── */

function PaymentDetailsCard() {
  return (
    <div className="flex flex-col gap-5 bg-card rounded-2xl p-6 shadow-sm border border-border">
      {/* Header */}
      <div className="flex items-center gap-3">
        <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
          <Lock className="w-5 h-5 text-primary" />
        </span>
        <div className="flex flex-col">
          <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
            Step 4 | 5
          </span>
          <span className="text-lg font-bold text-card-foreground">
            Payment Details
          </span>
        </div>
      </div>

      {/* Card Details Section */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
          Card Details
        </span>

        {/* Name */}
        <div className="flex flex-col gap-1.5">
          <input
            type="text"
            defaultValue="Alex Parkinson"
            className="w-full px-3 py-2.5 rounded-lg border border-border bg-card text-card-foreground text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/40 transition-colors"
          />
        </div>

        {/* Card Number */}
        <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-border bg-card">
          <span className="flex items-center justify-center w-7 h-5 rounded bg-primary text-primary-foreground text-[10px] font-bold">
            <CreditCard className="w-4 h-4" />
          </span>
          <input
            type="text"
            defaultValue="4858  3445 |"
            className="flex-1 bg-transparent text-card-foreground text-sm font-medium focus:outline-none"
          />
        </div>

        {/* Expiry + CVV */}
        <div className="grid grid-cols-2 gap-3">
          <FormInput label="Expiry" placeholder="MM/YY" />
          <FormInput label="CVV" placeholder="***" />
        </div>
      </div>

      {/* Billing Address */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
          Billing Address
        </span>
        <FormInput label="Street Address" placeholder="123 Main St" />
        <div className="grid grid-cols-2 gap-3">
          <FormInput label="City" placeholder="City" />
          <FormInput label="State" placeholder="State" />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
        <button
          type="button"
          className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-muted-foreground shadow-sm hover:bg-muted hover:text-card-foreground transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>
        <button
          type="button"
          className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors cursor-pointer"
        >
          <span>Next</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

/* ──────���──────���───────────────────────────────
   MAIN PAGE — Grid Layout
   ───────────────────────────────────────────── */

export default function Page() {
  return (
    <main className="min-h-screen bg-background p-4 md:p-8 lg:p-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-5 auto-rows-auto">
        {/* LEFT: Vertical Stepper — spans 3 cols, 2 rows */}
        <div className="md:col-span-3 md:row-span-2">
          <VerticalStepper />
        </div>

        {/* TOP CENTER: Horizontal Stepper — spans 6 cols (wider) */}
        <div className="md:col-span-6">
          <HorizontalStepper />
        </div>

        {/* RIGHT: Payment Details — spans 3 cols, pushed down */}
        <div className="md:col-span-3 md:row-span-2 flex flex-col">
          <div className="hidden md:block h-14" aria-hidden="true" />
          <PaymentDetailsCard />
        </div>

        {/* CENTER BOTTOM: Two stacked cards — spans 6 cols */}
        <div className="md:col-span-6 grid grid-rows-2 gap-5">
          <ReviewStatusCard />
          <ApplicationReviewCard />
        </div>
      </div>
    </main>
  );
}
