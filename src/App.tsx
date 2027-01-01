import { ReactNode, useEffect, useState } from "react";

type Page =
  | "manage-my-booking"
  | "home"
  | "search"
  | "details"
  | "status"
  | "booking"
  | "login"
  | "register"
  | "passenger"
  | "passenger-bookings"
  | "passenger-history"
  | "passenger-live"
  | "passenger-alerts"
  | "operator"
  | "operator-ferries"
  | "operator-schedules"
  | "operator-status"
  | "operator-update"
  | "admin"
  | "manage-ferries"
  | "manage-routes"
  | "manage-schedules"
  | "manage-bookings"
  | "manage-alerts";

type IconName =
  | "anchor"
  | "arrow"
  | "bell"
  | "calendar"
  | "check"
  | "chevron"
  | "clock"
  | "close"
  | "compass"
  | "edit"
  | "ferry"
  | "history"
  | "location"
  | "logout"
  | "mail"
  | "map"
  | "menu"
  | "passengers"
  | "route"
  | "search"
  | "seat"
  | "settings"
  | "shield"
  | "ticket"
  | "user"
  | "users"
  | "warning";

const ferryPhoto =
  "https://images.unsplash.com/photo-1757083822288-c4b4976788f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=85&w=1600";

const iconPaths: Record<IconName, ReactNode> = {
  anchor: <><circle cx="12" cy="5" r="2.5" /><path d="M12 7.5V21m-7-8H2c0 5.5 4.5 9 10 9s10-3.5 10-9h-3M8 11h8" /></>,
  arrow: <><path d="M5 12h14m-5-5 5 5-5 5" /></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  chevron: <path d="m9 18 6-6-6-6" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  compass: <><circle cx="12" cy="12" r="9" /><path d="m15 9-2 4-4 2 2-4 4-2Z" /></>,
  edit: <><path d="M12 20h9" /><path d="m16.5 3.5 4 4L8 20l-5 1 1-5L16.5 3.5Z" /></>,
  ferry: <><path d="M4 13h16l-2 6H6l-2-6Z" /><path d="M8 13V7h8v6M10 7V4h4v3M2 21c2-1 3-1 5 0s3 1 5 0 3-1 5 0 3 1 5 0" /></>,
  history: <><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5M12 7v5l3 2" /></>,
  location: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  logout: <><path d="M10 4H4v16h6M14 8l4 4-4 4M8 12h10" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z" /><path d="M9 3v15m6-12v15" /></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  passengers: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /></>,
  route: <><circle cx="6" cy="18" r="2" /><circle cx="18" cy="6" r="2" /><path d="M7.5 16.5 16.5 7.5M6 6h4M6 6v4" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  seat: <><path d="M7 12V5a3 3 0 0 1 6 0v7M5 11h11a3 3 0 0 1 3 3v5H7a2 2 0 0 1-2-2v-6ZM7 19v2m12-2v2" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H3v-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.5V3h4v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z" /></>,
  shield: <><path d="M12 22s8-3 8-10V5l-8-3-8 3v7c0 7 8 10 8 10Z" /><path d="m9 12 2 2 4-5" /></>,
  ticket: <><path d="M3 8a2 2 0 0 0 0 4v5h18v-5a2 2 0 0 0 0-4V5H3v3Z" /><path d="M13 5v12" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  users: <><path d="M14 20a6 6 0 0 0-12 0M8 11a4 4 0 1 0 0-8M16 4a4 4 0 0 1 0 7M17 14a6 6 0 0 1 5 6" /></>,
  warning: <><path d="M10.3 3.8 2.4 18a2 2 0 0 0 1.8 3h15.6a2 2 0 0 0 1.8-3L13.7 3.8a2 2 0 0 0-3.4 0Z" /><path d="M12 9v4m0 4h.01" /></>,
};

function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconPaths[name]}</svg>;
}

function Button({ children, variant = "primary", className = "", onClick, type = "button" }: { children: ReactNode; variant?: "primary" | "secondary" | "ghost" | "danger"; className?: string; onClick?: () => void; type?: "button" | "submit" }) {
  const styles = {
    primary: "bg-blue-700 text-white hover:bg-blue-800 shadow-sm shadow-blue-900/10",
    secondary: "border border-slate-300 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700",
    ghost: "text-slate-600 hover:bg-slate-100 hover:text-blue-700",
    danger: "bg-red-50 text-red-700 hover:bg-red-100",
  };
  return <button type={type} onClick={onClick} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold transition focus:outline-none focus:ring-4 focus:ring-blue-100 ${styles[variant]} ${className}`}>{children}</button>;
}

function Field({ label, icon, children, className = "" }: { label: string; icon?: IconName; children: ReactNode; className?: string }) {
  return <label className={`block ${className}`}><span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</span><span className="relative block">{icon && <Icon name={icon} className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />}{children}</span></label>;
}

function Input({ icon, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { icon?: IconName }) {
  return <input {...props} className={`h-12 w-full rounded-lg border border-slate-300 bg-white ${icon ? "pl-11" : "pl-4"} pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 ${props.className || ""}`} />;
}

function Select({ icon, children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement> & { icon?: IconName; children: ReactNode }) {
  return <select {...props} className={`h-12 w-full appearance-none rounded-lg border border-slate-300 bg-white ${icon ? "pl-11" : "pl-4"} pr-10 text-sm text-slate-800 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100 ${props.className || ""}`}>{children}</select>;
}

function Badge({ children, tone = "green" }: { children: ReactNode; tone?: "green" | "amber" | "blue" | "red" | "slate" }) {
  const colors = { green: "bg-emerald-50 text-emerald-700 ring-emerald-600/20", amber: "bg-amber-50 text-amber-700 ring-amber-600/20", blue: "bg-blue-50 text-blue-700 ring-blue-600/20", red: "bg-red-50 text-red-700 ring-red-600/20", slate: "bg-slate-100 text-slate-600 ring-slate-500/20" };
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ring-1 ring-inset ${colors[tone]}`}><span className={`h-1.5 w-1.5 rounded-full ${tone === "green" ? "bg-emerald-500" : tone === "amber" ? "bg-amber-500" : tone === "red" ? "bg-red-500" : tone === "blue" ? "bg-blue-500" : "bg-slate-400"}`} />{children}</span>;
}

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-200/50 ${className}`}>{children}</div>;
}

function Logo({ compact = false }: { compact?: boolean }) {
  return <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-700 text-white shadow-sm"><Icon name="ferry" /></span>{!compact && <span><strong className="block text-base font-extrabold leading-tight tracking-tight text-slate-900">FerryFlow</strong><span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-700">Maritime Services</span></span>}</div>;
}

function Header({ page, go }: { page: Page; go: (p: Page) => void }) {
  const [open, setOpen] = useState(false);
  const links: { label: string; page: Page }[] = [{ label: "Home", page: "home" }, { label: "Find Ferries", page: "search" }, { label: "Live Status", page: "status" }];
  return <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
    <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 lg:px-8">
      <button onClick={() => go("home")} aria-label="FerryFlow home"><Logo /></button>
      <nav className="hidden items-center gap-1 md:flex">{links.map((link) => <button key={link.page} onClick={() => go(link.page)} className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${page === link.page ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:text-blue-700"}`}>{link.label}</button>)}</nav>
      <div className="hidden items-center gap-2 md:flex"><button className="relative grid h-10 w-10 place-items-center rounded-lg text-slate-500 hover:bg-slate-100" aria-label="Notifications"><Icon name="bell" /><span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-red-500" /></button><Button variant="ghost" onClick={() => go("login")}>Sign in</Button><Button onClick={() => go("register")}>Create account</Button></div>
      <button onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center rounded-lg border border-slate-200 text-slate-700 md:hidden" aria-label="Toggle menu"><Icon name={open ? "close" : "menu"} /></button>
    </div>
    {open && <div className="border-t border-slate-200 bg-white p-4 md:hidden">{links.map((link) => <button key={link.page} onClick={() => { go(link.page); setOpen(false); }} className="block w-full rounded-lg px-4 py-3 text-left text-sm font-semibold text-slate-700 hover:bg-blue-50">{link.label}</button>)}<div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-200 pt-4"><Button variant="secondary" onClick={() => go("login")}>Sign in</Button><Button onClick={() => go("register")}>Register</Button></div></div>}
  </header>;
}

function SearchForm({ go, compact = false, routes=[] }: { go: (p: Page) => void; compact?: boolean; routes?: any[]; schedules?: any[] }) {
  return <form onSubmit={(e) => { e.preventDefault(); go("search"); }} className={`grid gap-4 ${compact ? "md:grid-cols-[1fr_1fr_0.8fr_0.65fr_auto]" : "md:grid-cols-2 lg:grid-cols-[1fr_1fr_0.85fr_0.7fr_auto]"}`}>
   <Field label="Leaving from" icon="location">
  <Select icon="location" defaultValue={routes[0]?.origin || ""}>
    {Array.from(new Set(routes.map((route) => route.origin))).map((origin) => (
      <option key={origin} value={origin}>{origin}</option>
    ))}
  </Select>
</Field>

<Field label="Going to" icon="location">
  <Select icon="location" defaultValue={routes[0]?.destination || ""}>
    {Array.from(new Set(routes.map((route) => route.destination))).map((destination) => (
      <option key={destination} value={destination}>{destination}</option>
    ))}
  </Select>
</Field> 
    <Field label="Departure" icon="calendar"><Input icon="calendar" type="date" defaultValue="2026-06-18" /></Field>
    <Field label="Passengers" icon="passengers"><Select icon="passengers"><option>1 Adult</option><option>2 Adults</option><option>Family (4)</option></Select></Field>
    <Button type="submit" className="mt-auto h-12 px-7"><Icon name="search" />Search</Button>
  </form>;
}

function RouteLine({ from = "Harbor City", to = "North Island" }: { from?: string; to?: string }) {
  return <div className="flex items-center gap-3"><span className="h-3 w-3 rounded-full border-[3px] border-blue-700 bg-white" /><span className="h-px flex-1 border-t-2 border-dashed border-blue-200" /><Icon name="ferry" className="h-5 w-5 text-blue-600" /><span className="h-px flex-1 border-t-2 border-dashed border-blue-200" /><span className="h-3 w-3 rounded-full bg-blue-700 ring-4 ring-blue-100" /><span className="sr-only">{from} to {to}</span></div>;
}

function FerryResult({ name, depart, arrive, duration, seats, price, status = "On time", from, to, go }: { name: string; depart: string; arrive: string; duration: string; seats: number; price: number; status?: string; from: string; to: string; go: (p: Page) => void }) {
  return <Card className="overflow-hidden transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md">
    <div className="grid md:grid-cols-[1fr_auto]">
      <div className="p-5 sm:p-6">
        <div className="mb-6 flex flex-wrap items-start justify-between gap-3"><div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-700"><Icon name="ferry" /></span><div><p className="font-bold text-slate-900">{name}</p><p className="text-xs text-slate-500">High-speed passenger ferry</p></div></div><Badge tone={status === "On time" ? "green" : "amber"}>{status}</Badge></div>
        <div className="grid grid-cols-[auto_1fr_auto] items-center gap-4"><div><p className="text-2xl font-extrabold text-slate-900">{depart}</p><p className="text-sm text-slate-500">{from}</p></div><div className="text-center"><p className="mb-2 text-xs font-semibold text-slate-400">{duration}</p><RouteLine /></div><div className="text-right"><p className="text-2xl font-extrabold text-slate-900">{arrive}</p><p className="text-sm text-slate-500">{to}</p></div></div>
        <div className="mt-5 flex flex-wrap gap-4 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500"><span className="flex items-center gap-1.5"><Icon name="seat" className="h-4 w-4 text-blue-600" />{seats} seats left</span><span className="flex items-center gap-1.5"><Icon name="ticket" className="h-4 w-4 text-blue-600" />Free cancellation</span><span className="flex items-center gap-1.5"><Icon name="check" className="h-4 w-4 text-blue-600" />Accessible</span></div>
      </div>
      <div className="flex min-w-44 items-center justify-between border-t border-slate-200 bg-slate-50 p-5 md:block md:border-l md:border-t-0 md:text-right"><div><p className="text-xs text-slate-500">From</p><p className="text-2xl font-extrabold text-blue-700">${price}</p><p className="text-xs text-slate-400">per passenger</p></div><Button onClick={() => go("details")} className="mt-0 md:mt-6">View trip <Icon name="arrow" /></Button></div>
    </div>
  </Card>;
}

function MapPanel({ detailed = false }: { detailed?: boolean }) {
  return <div className={`relative overflow-hidden rounded-2xl bg-[#ddecf0] ${detailed ? "h-96" : "h-72"}`}>
    <div className="absolute inset-0 opacity-60 map-grid" />
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 600 320" fill="none" aria-label="Route map from Harbor City to North Island">
      <path d="M-10 245C85 220 78 163 164 151c108-15 135 31 220-36 77-61 121-24 226-67" stroke="#fff" strokeWidth="24" opacity=".45" />
      <path d="M-10 245C85 220 78 163 164 151c108-15 135 31 220-36 77-61 121-24 226-67" stroke="#1677b8" strokeWidth="3" strokeDasharray="8 8" />
      <path d="M0 286c71-32 95 1 150-26 47-23 65-70 103-67 42 4 41 51 93 48 72-4 91-64 159-55 42 6 61 42 95 47v87H0v-34Z" fill="#bfd5c4" opacity=".8" />
      <circle cx="90" cy="211" r="8" fill="#fff" stroke="#075aa5" strokeWidth="5" />
      <circle cx="510" cy="72" r="8" fill="#075aa5" stroke="#fff" strokeWidth="4" />
      <g transform="translate(292 111)"><circle cx="0" cy="0" r="20" fill="#075aa5" /><path d="M-10 3h20l-3 7H-7l-3-7Zm5 0v-8h10v8" stroke="white" strokeWidth="2" strokeLinejoin="round" /></g>
    </svg>
    <div className="absolute bottom-4 left-4 rounded-xl bg-white/95 px-4 py-3 shadow-lg"><p className="text-xs font-bold uppercase tracking-wider text-slate-400">Live position</p><p className="mt-1 flex items-center gap-2 text-sm font-bold text-slate-800"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />18 km to North Island</p></div>
    <div className="absolute right-4 top-4 flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"><button className="h-9 w-9 text-lg font-bold text-slate-600">+</button><button className="h-9 w-9 border-t border-slate-200 text-lg font-bold text-slate-600">−</button></div>
  </div>;
}

function Home({ go, ferries, routes }: { 
  go: (p: Page) => void; 
  ferries: any[];
  routes: any[];
 }) {
  return <>
    <section className="relative overflow-hidden bg-[#062e57] text-white">
      <img src={ferryPhoto} alt="Passenger ferry sailing through blue coastal waters" className="absolute inset-0 h-full w-full object-cover object-center opacity-35" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#062e57] via-[#063664]/90 to-[#063664]/20" />
      <div className="relative mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28"><div className="max-w-3xl"><div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold backdrop-blur"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />All services operating normally</div><h1 className="max-w-2xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">Your journey across the water, made simple.</h1><p className="mt-6 max-w-2xl text-lg leading-relaxed text-blue-100">Search schedules, book securely, and track your ferry in real time with the official regional ferry service.</p></div></div>
    </section>
    <main className="bg-slate-50">
      <div className="relative z-10 mx-auto -mt-9 max-w-7xl px-5 lg:px-8"><Card className="p-5 sm:p-7"><div className="mb-5 flex items-center justify-between"><div><p className="text-lg font-extrabold text-slate-900">Find your ferry</p><p className="text-sm text-slate-500">Plan your next coastal journey</p></div><span className="hidden text-xs font-semibold text-slate-400 sm:block">Secure official booking</span></div><SearchForm go={go} routes={routes} /></Card></div>
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="mb-7 flex items-end justify-between"><div><p className="eyebrow">Live services</p><h2 className="section-title">Ferries on the move</h2></div><button onClick={() => go("status")} className="hidden items-center gap-2 text-sm font-bold text-blue-700 sm:flex">View all services <Icon name="arrow" /></button></div>
        <div className="grid gap-5 lg:grid-cols-3">
         
{ferries.map((ferry) => (
  <Card key={ferry.ferry_id} className="p-5">
    <div className="flex items-center justify-between">
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-700">
        <Icon name="ferry" />
      </span>
      <Badge
        tone={
          ferry.operational_status === "active"
            ? "green"
            : "amber"
        }
      >
        {ferry.operational_status}
      </Badge>
    </div>

    <p className="mt-5 text-lg font-extrabold text-slate-900">
      {ferry.ferry_name}
    </p>

    <p className="mt-1 text-sm text-slate-500">
      Ferry Number: {ferry.ferry_number}
    </p>

    <p className="mt-1 text-sm text-slate-500">
      Type: {ferry.ferry_type}
    </p>

    <p className="mt-1 text-sm text-slate-500">
      Capacity: {ferry.capacity} passengers
    </p>

    <button
      onClick={() => go("status")}
      className="mt-4 text-sm font-bold text-blue-700"
    >
      Track Ferry →
    </button>
  </Card>
))}
 
        </div>
      </section>
<section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
  <div className="mb-7">
    <p className="eyebrow">Explore the coast</p>
    <h2 className="section-title">Popular routes</h2>
  </div>

  <div className="grid gap-5 md:grid-cols-3">
    {routes.map((route, i) => (
      <button
        key={route.route_id}
        onClick={() => go("search")}
        className="group overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
      >
        <div className={`h-2 ${i === 1 ? "bg-cyan-500" : i === 2 ? "bg-sky-700" : "bg-blue-700"}`} />

        <div className="p-6">
          <div className="mb-5 flex items-center gap-2 text-blue-700">
            <Icon name="location" />
            <span className="flex-1 border-t border-dashed border-blue-200" />
            <Icon name="ferry" />
          </div>

          <p className="text-lg font-extrabold text-slate-900">
            {route.origin} <span className="text-slate-300">to</span> {route.destination}
          </p>

          <div className="mt-4 flex justify-between text-slate-500">
            <span>{route.estimated_duration} min crossing</span>
            <span>{route.distance} km</span>
          </div>
        </div>
      </button>
    ))}
  </div>
</section>
</main>
</>;
 }

function Alert({ icon, tone, title, text, time }: { icon: IconName; tone: "amber" | "blue"; title: string; text: string; time: string }) {
  return <div className="flex gap-4 rounded-xl border border-slate-200 p-4"><span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${tone === "amber" ? "bg-amber-50 text-amber-700" : "bg-blue-50 text-blue-700"}`}><Icon name={icon} /></span><div className="min-w-0 flex-1"><div className="flex items-start justify-between gap-3"><p className="font-bold text-slate-900">{title}</p><span className="whitespace-nowrap text-xs text-slate-400">{time}</span></div><p className="mt-1 text-sm leading-relaxed text-slate-500">{text}</p></div></div>;
}

function PageTitle({ eyebrow, title, description, children }: { eyebrow?: string; title: string; description: string; children?: ReactNode }) {
  return <div className="border-b border-slate-200 bg-white"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 px-5 py-9 sm:flex-row sm:items-end lg:px-8"><div>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">{title}</h1><p className="mt-2 text-slate-500">{description}</p></div>{children}</div></div>;
}

function SearchPage({ go, ferries, routes, schedules= [], setSelectedFerry }: { go: (p: Page) => void; ferries: any[]; routes:any[]; schedules?:any[]; setSelectedFerry: (ferry: any) => void }) {
  return <main className="min-h-[80vh] bg-slate-50"><PageTitle eyebrow="Plan your journey" title="Find a ferry" description="Compare official schedules, fares and live availability." /><div className="mx-auto max-w-7xl px-5 py-8 lg:px-8"><Card className="p-5 sm:p-6"><SearchForm go={go} compact routes={routes}/></Card><div className="mt-8 grid gap-8 lg:grid-cols-[250px_1fr]"><aside><Card className="p-5"><div className="flex items-center justify-between"><p className="font-extrabold text-slate-900">Filter results</p><button className="text-xs font-bold text-blue-700">Reset</button></div><div className="mt-5 border-t border-slate-100 pt-5"><p className="text-sm font-bold text-slate-800">Departure time</p>{["Morning · 06–12", "Afternoon · 12–17", "Evening · 17–22"].map((x, i) => <label key={x} className="mt-3 flex items-center gap-3 text-sm text-slate-600"><input type="checkbox" defaultChecked={i === 0} className="h-4 w-4 accent-blue-700" />{x}</label>)}</div><div className="mt-5 border-t border-slate-100 pt-5"><p className="text-sm font-bold text-slate-800">Amenities</p>{["Accessible", "Vehicle deck", "Café onboard"].map((x) => <label key={x} className="mt-3 flex items-center gap-3 text-sm text-slate-600"><input type="checkbox" className="h-4 w-4 accent-blue-700" />{x}</label>)}</div></Card></aside><section><div className="mb-5 flex items-center justify-between"><div><p className="text-lg font-extrabold text-slate-900">Harbor City to North Island</p><p className="text-sm text-slate-500">8 sailings · Wednesday, June 18</p></div><Select className="w-40"><option>Earliest first</option><option>Lowest price</option></Select></div><div className="space-y-4">
{ferries.map((ferry) => (
  <div
    key={ferry.ferry_id}
    className="rounded-xl border border-slate-200 bg-white p-5 mb-4"
  >
    <h3 className="text-lg font-bold text-slate-900">
      {ferry.ferry_name}
    </h3>
    <p>Ferry Number: {ferry.ferry_number}</p>
    <p>Type: {ferry.ferry_type}</p>
    <p>Capacity: {ferry.capacity} passengers</p>
    <p className="mt-2 font-semibold text-blue-700">
      Status: {ferry.operational_status}
    </p>
    <button
      onClick={() => {
  const matchingSchedule = schedules.find(
    (schedule: any) => schedule.ferry_id === ferry.ferry_id
  );

  if (!matchingSchedule) {
    alert("No schedule available for this ferry.");
    return;
  }

  setSelectedFerry({
    ...ferry,
    schedule_id: matchingSchedule.schedule_id,
  });

  go("booking");
}}
  className="mt-3 w-full rounded-lg bg-blue-600 px-4 py-2 text-white font-semibold hover:bg-blue-700"
>
  Book Now
</button>
  </div>
))}
</div></section></div></div></main>;
}

function DetailsPage({ go }: { go: (p: Page) => void }) {
  return <main className="min-h-[80vh] bg-slate-50"><PageTitle eyebrow="Ferry FV-204" title="Harbor City to North Island" description="Wednesday, June 18 · Ocean Star"><Badge>On time</Badge></PageTitle><div className="mx-auto max-w-7xl px-5 py-8 lg:px-8"><div className="grid gap-6 lg:grid-cols-[1.5fr_0.75fr]"><div className="space-y-6"><Card className="p-6 sm:p-8"><div className="grid grid-cols-[auto_1fr_auto] items-center gap-5"><div><p className="text-3xl font-black text-slate-900">08:30</p><p className="mt-1 font-semibold text-slate-700">Harbor City</p><p className="text-xs text-slate-400">Pier 4</p></div><div className="text-center"><p className="mb-3 text-xs font-semibold text-slate-400">45 minute crossing</p><RouteLine /></div><div className="text-right"><p className="text-3xl font-black text-slate-900">09:15</p><p className="mt-1 font-semibold text-slate-700">North Island</p><p className="text-xs text-slate-400">Main terminal</p></div></div><div className="mt-8 grid grid-cols-2 gap-3 border-t border-slate-100 pt-6 sm:grid-cols-4"><Stat icon="passengers" label="Capacity" value="240" /><Stat icon="seat" label="Available" value="38 seats" /><Stat icon="ferry" label="Vessel" value="Ocean Star" /><Stat icon="compass" label="Conditions" value="Calm" /></div></Card><Card className="p-3"><MapPanel /></Card><Card className="p-6"><p className="text-lg font-extrabold text-slate-900">Onboard amenities</p><div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">{[["check", "Accessible"], ["seat", "Indoor seating"], ["ticket", "Café onboard"], ["map", "Open deck"]].map(([icon, label]) => <div key={label} className="flex items-center gap-2 text-sm font-semibold text-slate-600"><span className="grid h-8 w-8 place-items-center rounded-lg bg-blue-50 text-blue-700"><Icon name={icon as IconName} className="h-4 w-4" /></span>{label}</div>)}</div></Card></div><aside><Card className="sticky top-24 p-6"><p className="text-sm font-semibold text-slate-500">Standard passenger fare</p><div className="mt-2 flex items-end gap-2"><p className="text-4xl font-black text-slate-900">$24.00</p><span className="mb-1 text-sm text-slate-400">USD</span></div><div className="mt-6 space-y-3 rounded-xl bg-slate-50 p-4 text-sm"><p className="flex justify-between text-slate-500"><span>1 Adult</span><strong className="text-slate-800">$24.00</strong></p><p className="flex justify-between text-slate-500"><span>Booking fee</span><strong className="text-emerald-700">Free</strong></p><p className="flex justify-between border-t border-slate-200 pt-3 font-bold text-slate-900"><span>Total</span><span>$24.00</span></p></div><Button className="mt-5 w-full" onClick={() => go("booking")}>Continue to booking <Icon name="arrow" /></Button><p className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-400"><Icon name="shield" className="h-4 w-4" />Secure official reservation</p></Card></aside></div></div></main>;
}

function Stat({ icon, label, value }: { icon: IconName; label: string; value: string }) {
  return <div><span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400"><Icon name={icon} className="h-4 w-4" />{label}</span><p className="mt-1.5 text-sm font-extrabold text-slate-800">{value}</p></div>;
}

function StatusPage() {
  return <main className="min-h-[80vh] bg-slate-50"><PageTitle eyebrow="Live tracking" title="Ocean Star · FV-204" description="Harbor City to North Island"><div className="flex items-center gap-3"><Badge>On time</Badge><span className="text-xs text-slate-400">Updated just now</span></div></PageTitle><div className="mx-auto max-w-7xl px-5 py-8 lg:px-8"><div className="grid gap-6 lg:grid-cols-[1.45fr_0.75fr]"><Card className="p-3"><MapPanel detailed /></Card><div className="space-y-5"><Card className="p-6"><div className="flex items-center justify-between"><p className="font-extrabold text-slate-900">Current journey</p><Badge>In transit</Badge></div><div className="mt-6"><RouteLine /></div><div className="mt-5 grid grid-cols-2 gap-4"><div><p className="text-xs font-semibold text-slate-400">DEPARTED</p><p className="mt-1 text-xl font-black text-slate-900">08:32</p><p className="text-sm text-slate-500">Harbor City</p></div><div className="text-right"><p className="text-xs font-semibold text-slate-400">EST. ARRIVAL</p><p className="mt-1 text-xl font-black text-slate-900">09:17</p><p className="text-sm text-slate-500">North Island</p></div></div></Card><Card className="p-6"><p className="font-extrabold text-slate-900">Journey progress</p><div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full w-[62%] rounded-full bg-blue-700" /></div><div className="mt-3 flex justify-between text-xs text-slate-500"><span>28 km travelled</span><span>18 km remaining</span></div><div className="mt-5 grid grid-cols-3 gap-3 border-t border-slate-100 pt-5"><Stat icon="clock" label="Elapsed" value="27 min" /><Stat icon="compass" label="Speed" value="24 kn" /><Stat icon="warning" label="Delay" value="+2 min" /></div></Card><div className="rounded-2xl border border-amber-200 bg-amber-50 p-5"><div className="flex gap-3"><span className="text-amber-700"><Icon name="warning" /></span><div><p className="font-bold text-amber-900">Minor arrival adjustment</p><p className="mt-1 text-sm leading-relaxed text-amber-800">Estimated arrival is 2 minutes later due to harbor traffic. Connections are not affected.</p></div></div></div></div></div><Card className="mt-6 overflow-hidden"><div className="border-b border-slate-200 p-5"><p className="font-extrabold text-slate-900">Today’s route schedule</p></div><div className="overflow-x-auto"><Table headers={["Ferry", "Departure", "Arrival", "Status", "Last updated"]} rows={[["Ocean Star", "08:30", "09:15", <Badge>In transit</Badge>, "Just now"], ["Coastal Spirit", "10:00", "10:50", <Badge tone="blue">Boarding soon</Badge>, "2 min ago"], ["Ocean Star", "12:30", "13:15", <Badge tone="slate">Scheduled</Badge>, "5 min ago"]]} /></div></Card></div></main>;
}

function BookingPage({ go, selectedFerry, }: { go: (p: Page) => void; selectedFerry: any; }) {
  const [confirmed, setConfirmed] = useState(false);
  const [passengerCount, setPassengerCount] = useState(1);
  const [passengerName, setPassengerName] = useState("");
  const [passengerEmail, setPassengerEmail] = useState("");
  const [passengerPhone, setPassengerPhone] = useState("");
  const [bookingError, setBookingError] = useState("");
  const [isBooking, setIsBooking] = useState(false);
  const ticketPrice = 24;
  const [availableSeats, setAvailableSeats] = useState<number | null>(null);
  const [seatsLoading, setSeatsLoading] = useState(true);
  useEffect(() => {
  const scheduleId = selectedFerry?.schedule_id;

  if (!scheduleId) {
    setAvailableSeats(null);
    setSeatsLoading(false);
    return;
  }

  setSeatsLoading(true);

  fetch(`https://ferryflow-backend.onrender.com/api/available-seats/${scheduleId}`)
    .then((res) => {
      if (!res.ok) throw new Error("Could not fetch available seats");
      return res.json();
    })
    .then((data) => {
      setAvailableSeats(data.availableSeats);
    })
    .catch((error) => {
      console.error("Seat availability error:", error);
      setAvailableSeats(null);
    })
    .finally(() => {
      setSeatsLoading(false);
    });
}, [selectedFerry?.schedule_id]);
  if (confirmed) return <main className="grid min-h-[75vh] place-items-center bg-slate-50 px-5"><Card className="max-w-xl p-8 text-center sm:p-12"><span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-600"><Icon name="check" className="h-8 w-8" /></span><p className="mt-6 text-3xl font-black text-slate-900">Booking confirmed</p><p className="mt-3 text-slate-500">Your trip aboard {selectedFerry?.ferry_name || "Selected ferry"} is booked. We sent your ticket to alex@example.com.</p><div className="my-7 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5"><p className="text-xs font-bold uppercase tracking-widest text-slate-400">Booking reference</p><p className="mt-2 text-2xl font-black tracking-widest text-blue-700">FF-824160</p></div><Button onClick={() => go("passenger")}>View my trips <Icon name="arrow" /></Button></Card></main>;
  return <main className="min-h-[80vh] bg-slate-50"><PageTitle eyebrow="Secure booking" title="Complete your reservation" description="Your selected sailing is held for 10 minutes." /><form onSubmit={async (e) => {
  e.preventDefault();
  setBookingError("");

  if (!selectedFerry?.schedule_id) {
    setBookingError("Schedule not found. Please select your ferry again.");
    return;
  }

  setIsBooking(true);

  try {
    const response = await fetch("https://ferryflow-backend.onrender.com/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        schedule_id: selectedFerry.schedule_id,
        passenger_count: passengerCount,
        passenger_name: passengerName,
        passenger_email: passengerEmail,
        passenger_phone: passengerPhone,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Booking failed");
    }

    setConfirmed(true);
  } catch (error) {
    setBookingError(
      error instanceof Error ? error.message : "Something went wrong"
    );
  } finally {
    setIsBooking(false);
  }
}}className="mx-auto grid max-w-6xl gap-6 px-5 py-8 lg:grid-cols-[1.25fr_0.75fr] lg:px-8">{bookingError && (
  <p className="text-sm text-red-600">{bookingError}</p>
)}<div className="space-y-6"><Card className="p-5">
  <p className="text-sm font-semibold text-slate-600">
    Seat availability
  </p>
  <p className="mt-2 text-2xl font-bold text-blue-700">
    {seatsLoading
      ? "Checking seats..."
      : availableSeats !== null
      ? `${availableSeats} seats available`
      : "Seat availability unavailable"}
  </p>
</Card><Card className="p-6"><p className="text-lg font-extrabold text-slate-900">Passenger details</p><div className="mt-5 grid gap-4 sm:grid-cols-2"><Field label="Passenger name">
  <Input
    required
    value={passengerName}
    onChange={(e) => setPassengerName(e.target.value)}
    placeholder="Enter passenger name"
  />
</Field>

<Field label="Email">
  <Input
    required
    type="email"
    value={passengerEmail}
    onChange={(e) => setPassengerEmail(e.target.value)}
    placeholder="Enter email"
  />
</Field>

<Field label="Phone">
  <Input
    required
    type="tel"
    value={passengerPhone}
    onChange={(e) => setPassengerPhone(e.target.value)}
    placeholder="Enter phone number"
  />
</Field></div></Card><Card className="p-6"><div className="flex items-center justify-between"><p className="text-lg font-extrabold text-slate-900">Passengers</p><span className="text-sm font-semibold text-slate-500">1 passenger</span></div><div className="mt-5 flex items-center justify-between rounded-xl border border-slate-200 p-4"><div><p className="font-bold text-slate-800">Adult</p><p className="text-xs text-slate-500">Age 16+</p></div><div className="flex items-center gap-4"><button
  type="button"
  onClick={() => setPassengerCount(Math.max(1, passengerCount - 1))}
  className="grid h-9 w-9 place-items-center rounded-lg border border-slate-300 font-bold"
>
  −
</button><strong>{passengerCount}</strong><button
  type="button"
  onClick={() => setPassengerCount(Math.min(10, passengerCount + 1))}
  className="grid h-9 w-9 place-items-center rounded-lg border border-slate-300 font-bold"
>
  +
</button></div></div></Card><Card className="p-6"><p className="text-lg font-extrabold text-slate-900">Payment</p><div className="mt-5 grid gap-4"><Field label="Card number"><Input required placeholder="1234 5678 9012 3456" /></Field><div className="grid grid-cols-2 gap-4"><Field label="Expiry"><Input required placeholder="MM / YY" /></Field><Field label="Security code"><Input required placeholder="CVC" /></Field></div></div></Card></div><aside><Card className="sticky top-24 p-6"><p className="font-extrabold text-slate-900">Trip summary</p><div className="my-5 border-y border-slate-100 py-5"><p className="font-bold text-slate-800"></p>{selectedFerry?.ferry_name || "Selected ferry"}<p className="mt-1 text-sm text-slate-500">Wed, June 18 · 08:30–09:15</p><p className="mt-1 text-sm text-slate-500">Ocean Star · FV-204</p></div><div className="space-y-3 text-sm"><p className="flex justify-between text-slate-500"><span>Adult × {passengerCount}</span><span>${(ticketPrice * passengerCount).toFixed(2)}</span></p><p className="flex justify-between text-slate-500"><span>Booking fee</span><span className="text-emerald-700">Free</span></p><p className="flex justify-between border-t border-slate-200 pt-4 text-lg font-black text-slate-900"><span>Total</span><span>${(ticketPrice * passengerCount).toFixed(2)}</span></p></div><Button type="submit" className="mt-6 w-full">Confirm Booking</Button><p className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-400"><Icon name="shield" className="h-4 w-4" />Encrypted and secure payment</p></Card></aside></form></main>;
}

function AuthPage({ mode, go }: { mode: "login" | "register"; go: (p: Page) => void }) {
  const login = mode === "login";
  return <main className="grid min-h-[calc(100vh-72px)] bg-white lg:grid-cols-2"><div className="flex items-center justify-center px-5 py-12"><div className="w-full max-w-md"><p className="eyebrow">{login ? "Welcome back" : "Join FerryFlow"}</p><h1 className="text-3xl font-black tracking-tight text-slate-900">{login ? "Sign in to your account" : "Create your account"}</h1><p className="mt-3 text-slate-500">{login ? "Manage your bookings and travel details." : "Book trips, save passengers and get live updates."}</p><form onSubmit={(e) => { e.preventDefault(); go("passenger"); }} className="mt-8 space-y-5">{!login && <div className="grid grid-cols-2 gap-4"><Field label="First name"><Input required placeholder="Alex" /></Field><Field label="Last name"><Input required placeholder="Morgan" /></Field></div>}<Field label="Email address" icon="mail"><Input icon="mail" required type="email" placeholder="you@example.com" /></Field><Field label="Password"><Input required type="password" placeholder="••••••••" /></Field>{!login && <label className="flex items-start gap-3 text-sm leading-relaxed text-slate-500"><input required type="checkbox" className="mt-1 h-4 w-4 accent-blue-700" />I agree to the terms of service and privacy policy.</label>}{login && <div className="flex items-center justify-between"><label className="flex items-center gap-2 text-sm text-slate-600"><input type="checkbox" className="h-4 w-4 accent-blue-700" />Remember me</label><button type="button" className="text-sm font-bold text-blue-700">Forgot password?</button></div>}<Button type="submit" className="w-full">{login ? "Sign in" : "Create account"} <Icon name="arrow" /></Button></form><p className="mt-7 text-center text-sm text-slate-500">{login ? "New to FerryFlow?" : "Already have an account?"} <button onClick={() => go(login ? "register" : "login")} className="font-bold text-blue-700">{login ? "Create account" : "Sign in"}</button></p><div className="mt-8 flex items-center justify-center gap-5 border-t border-slate-100 pt-6 text-xs text-slate-400"><span className="flex items-center gap-1.5"><Icon name="shield" className="h-4 w-4" />Secure access</span><span>Official ferry service</span></div></div></div><div className="relative hidden overflow-hidden bg-blue-900 lg:block"><img src={ferryPhoto} alt="Ferry crossing calm coastal water" className="absolute inset-0 h-full w-full object-cover opacity-45" /><div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-900/40 to-transparent" /><div className="absolute bottom-14 left-14 max-w-md text-white"><Icon name="anchor" className="mb-6 h-10 w-10 text-cyan-300" /><p className="text-3xl font-black leading-tight">Connecting communities across the water.</p><p className="mt-4 leading-relaxed text-blue-100">Trusted by thousands of passengers every day for safe, reliable coastal travel.</p></div></div></main>;
}

function DashboardShell({ role, active, go, children }: { role: "Passenger" | "Operator" | "Administrator"; active: string; go: (p: Page) => void; children: ReactNode }) {
  const passengerNav: [IconName, string, Page][] = [["compass", "Overview", "passenger"], ["ticket", "Upcoming bookings", "passenger-bookings"], ["history", "Booking history", "passenger-history"], ["map", "Live status", "passenger-live"], ["warning", "Alerts", "passenger-alerts"]];
  const operatorNav: [IconName, string, Page][] = [["compass", "Overview", "operator"], ["ferry", "Assigned ferries", "operator-ferries"], ["calendar", "Today's schedules", "operator-schedules"], ["map", "Current status", "operator-status"], ["edit", "Status & delay", "operator-update"]];
  const adminNav: [IconName, string, Page][] = [["compass", "Overview", "admin"], ["ferry", "Ferries", "manage-ferries"], ["route", "Routes", "manage-routes"], ["calendar", "Schedules", "manage-schedules"], ["ticket", "Bookings", "manage-bookings"], ["warning", "Alerts", "manage-alerts"]];
  const nav = role === "Passenger" ? passengerNav : role === "Operator" ? operatorNav : adminNav;
  const navItems = nav.map(([icon, label, target]) => <button key={label} onClick={() => go(target)} className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition ${active === label ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-50"}`}><Icon name={icon} className="h-5 w-5" />{label}</button>);
  return <div className="min-h-screen bg-slate-50">
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-slate-200 bg-white lg:flex"><div className="flex h-18 items-center border-b border-slate-200 px-6"><Logo /></div><div className="p-4"><p className="px-3 pb-3 text-[10px] font-bold uppercase tracking-widest text-slate-400">{role} portal</p><div className="space-y-1">{navItems}</div></div><div className="mt-auto border-t border-slate-200 p-4"><button onClick={() => go("home")} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-500 hover:bg-slate-50"><Icon name="logout" />Exit portal</button></div></aside>
    <div className="lg:pl-64"><header className="sticky top-0 z-20 flex h-18 items-center justify-between border-b border-slate-200 bg-white/95 px-5 backdrop-blur lg:px-8"><div className="lg:hidden"><Logo compact /></div><div className="hidden lg:block"><p className="text-xs text-slate-400">Wednesday, June 18, 2026</p></div><div className="flex items-center gap-3"><button className="relative grid h-10 w-10 place-items-center rounded-lg text-slate-500 hover:bg-slate-100" aria-label="Notifications"><Icon name="bell" /><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" /></button><div className="h-8 w-px bg-slate-200" /><span className="grid h-9 w-9 place-items-center rounded-full bg-blue-100 text-sm font-black text-blue-700">AM</span><div className="hidden sm:block"><p className="text-sm font-bold text-slate-800">Alex Morgan</p><p className="text-xs text-slate-400">{role}</p></div></div></header><nav className="flex gap-1 overflow-x-auto border-b border-slate-200 bg-white px-4 py-2 lg:hidden" aria-label={`${role} navigation`}>{navItems}</nav><main className="p-5 lg:p-8">{children}</main></div>
  </div>;
}

function Metric({ label, value, note, icon, tone = "blue" }: { label: string; value: string; note: string; icon: IconName; tone?: "blue" | "green" | "amber" | "purple" }) {
  const bg = { blue: "bg-blue-50 text-blue-700", green: "bg-emerald-50 text-emerald-700", amber: "bg-amber-50 text-amber-700", purple: "bg-violet-50 text-violet-700" };
  return <Card className="p-5"><div className="flex items-start justify-between"><div><p className="text-sm font-semibold text-slate-500">{label}</p><p className="mt-2 text-3xl font-black text-slate-900">{value}</p><p className="mt-1 text-xs text-slate-400">{note}</p></div><span className={`grid h-11 w-11 place-items-center rounded-xl ${bg[tone]}`}><Icon name={icon} /></span></div></Card>;
}

function PassengerDashboard({ go }: { go: (p: Page) => void }) {
  return <DashboardShell role="Passenger" active="Overview" go={go}><div className="mb-8"><p className="text-3xl font-black tracking-tight text-slate-900">Good morning, Alex</p><p className="mt-2 text-slate-500">Here’s everything you need for your upcoming journeys.</p></div><section><div className="mb-4 flex items-center justify-between"><p className="text-lg font-extrabold text-slate-900">Upcoming bookings</p><button onClick={() => go("search")} className="text-sm font-bold text-blue-700">Book another trip</button></div><Card className="overflow-hidden"><div className="h-2 bg-blue-700" /><div className="p-6"><div className="flex flex-wrap items-center justify-between gap-3"><div><Badge>Confirmed</Badge><p className="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-400">Wednesday, June 18 · Ocean Star</p></div><p className="text-sm font-bold text-slate-500">FF-824160</p></div><div className="mt-7 grid max-w-2xl grid-cols-[auto_1fr_auto] items-center gap-5"><div><p className="text-3xl font-black text-slate-900">08:30</p><p className="text-sm font-semibold text-slate-600">Harbor City</p></div><div><p className="mb-2 text-center text-xs text-slate-400">45 min</p><RouteLine /></div><div className="text-right"><p className="text-3xl font-black text-slate-900">09:15</p><p className="text-sm font-semibold text-slate-600">North Island</p></div></div><div className="mt-7 flex flex-wrap gap-3 border-t border-slate-100 pt-5"><Button onClick={() => go("passenger-live")}><Icon name="map" />Track ferry</Button><Button
  variant="secondary"
  onClick={() =>
    alert(
      `TICKET DETAILS\n\nBooking Reference: FF-824160\nFerry: Ocean Star\nRoute: North Island → Harbor City\nDeparture: 09:15`
    )
  }
>
  <Icon name="ticket" />
  View ticket
</Button>

<Button
  variant="ghost"
  onClick={() => go("passenger-bookings")}
>
  Manage booking
</Button></div></div></Card></section><section className="mt-8"><p className="mb-4 text-lg font-extrabold text-slate-900">Travel overview</p><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Metric label="Upcoming bookings" value="1" note="Next in 3 days" icon="calendar" /><Metric label="Trips completed" value="12" note="Across 4 routes" icon="check" tone="green" /><Metric label="Saved passengers" value="3" note="Ready to book" icon="passengers" tone="purple" /><Metric label="Travel credits" value="$18" note="Expires Dec 2026" icon="ticket" tone="amber" /></div></section><section className="mt-8"><p className="mb-4 text-lg font-extrabold text-slate-900">Booking history</p><Card className="overflow-hidden"><div className="overflow-x-auto"><Table headers={["Booking", "Route", "Date", "Passengers", "Status", "Amount"]} rows={[["FF-791204", "North Island → Harbor City", "May 28, 2026", "2 Adults", <Badge tone="slate">Completed</Badge>, "$48.00"], ["FF-768112", "Bayview → Harbor City", "Apr 12, 2026", "1 Adult", <Badge tone="slate">Completed</Badge>, "$18.00"], ["FF-742095", "Harbor City → North Island", "Mar 03, 2026", "1 Adult", <Badge tone="red">Cancelled</Badge>, "$24.00"]]} /></div></Card></section><section className="mt-8 grid gap-6 lg:grid-cols-2"><Card className="p-6"><div className="flex items-center justify-between"><div><p className="font-extrabold text-slate-900">Live ferry status</p><p className="text-xs text-slate-400">Ocean Star · FV-204</p></div><Badge>On time</Badge></div><div className="mt-6"><RouteLine /></div><div className="mt-5 flex items-end justify-between"><div><p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Current position</p><p className="mt-1 font-bold text-slate-800">18 km to North Island</p><p className="mt-1 text-sm text-slate-500">Estimated arrival 09:17</p></div><Button variant="secondary" onClick={() => go("passenger-live")}>View live map</Button></div></Card><Card className="p-6"><div className="flex items-center justify-between"><p className="font-extrabold text-slate-900">Travel alerts</p><Badge tone="amber">2 updates</Badge></div><div className="mt-4 space-y-3"><div className="flex gap-3 rounded-xl bg-amber-50 p-4"><Icon name="warning" className="h-5 w-5 shrink-0 text-amber-700" /><div><p className="text-sm font-bold text-amber-900">Minor arrival adjustment</p><p className="mt-1 text-xs leading-relaxed text-amber-800">Arrival is expected 2 minutes later due to harbor traffic.</p></div></div><div className="flex gap-3 rounded-xl bg-blue-50 p-4"><Icon name="location" className="h-5 w-5 shrink-0 text-blue-700" /><div><p className="text-sm font-bold text-blue-900">Boarding at Pier 4</p><p className="mt-1 text-xs leading-relaxed text-blue-800">Please arrive 20 minutes before departure.</p></div></div></div></Card></section></DashboardShell>;
}

function Table({ headers, rows }: { headers: string[]; rows: (string | ReactNode)[][] }) {
  return <table className="w-full min-w-[680px] text-left"><thead><tr className="border-b border-slate-200 bg-slate-50">{headers.map((h) => <th key={h} className="px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">{h}</th>)}</tr></thead><tbody>{rows.map((row, i) => <tr key={i} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/70">{row.map((cell, j) => <td key={j} className={`px-5 py-4 text-sm ${j === 0 ? "font-bold text-slate-800" : "text-slate-600"}`}>{cell}</td>)}</tr>)}</tbody></table>;
}

function OperatorDashboard({ go }: { go: (p: Page) => void }) {
  const [notice, setNotice] = useState("");
  return <DashboardShell role="Operator" active="Overview" go={go}><div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-3xl font-black tracking-tight text-slate-900">Operations control</p><p className="mt-2 text-slate-500">Monitor today’s fleet and update passenger information.</p></div><Button onClick={() => setNotice("New service alert published successfully.")}><Icon name="warning" />Create alert</Button></div>{notice && <div className="mb-5 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800"><span className="flex items-center gap-2"><Icon name="check" />{notice}</span><button onClick={() => setNotice("")}><Icon name="close" /></button></div>}<div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Metric label="Assigned ferries" value="8" note="6 currently sailing" icon="ferry" /><Metric label="On-time rate" value="94%" note="+2.4% this week" icon="clock" tone="green" /><Metric label="Passengers today" value="1,284" note="Across 32 sailings" icon="passengers" tone="purple" /><Metric label="Active delays" value="1" note="Bay Runner · 12 min" icon="warning" tone="amber" /></div><div className="mt-8 grid gap-6 xl:grid-cols-[1.4fr_0.8fr]"><Card className="overflow-hidden"><div className="flex items-center justify-between border-b border-slate-200 p-5"><div><p className="font-extrabold text-slate-900">Assigned ferries</p><p className="text-xs text-slate-400">Updated automatically</p></div><Badge>Live</Badge></div><div className="overflow-x-auto"><Table headers={["Ferry", "Route", "Departure", "Status", "Load", "Actions"]} rows={[["Ocean Star", "Harbor → North", "08:30", <Badge>In transit</Badge>, "202 / 240", <button className="font-bold text-blue-700">Update</button>], ["Bay Runner", "Bayview → Harbor", "09:15", <Badge tone="amber">Delayed</Badge>, "164 / 190", <button className="font-bold text-blue-700">Update</button>], ["Coastal Spirit", "Harbor → North", "10:00", <Badge tone="blue">Boarding</Badge>, "118 / 220", <button className="font-bold text-blue-700">Update</button>], ["Island Link", "North → Bayview", "10:20", <Badge tone="slate">Scheduled</Badge>, "86 / 160", <button className="font-bold text-blue-700">Update</button>]]} /></div></Card><Card className="p-6"><p className="font-extrabold text-slate-900">Update status and delay</p><p className="mt-1 text-sm text-slate-500">Publish changes to passenger channels.</p><div className="mt-5 space-y-4"><Field label="Ferry"><Select><option>Bay Runner · FV-118</option><option>Ocean Star · FV-204</option></Select></Field><Field label="Service status"><Select><option>Delayed</option><option>On time</option><option>Boarding</option><option>Cancelled</option></Select></Field><Field label="Delay duration"><Select><option>12 minutes</option><option>20 minutes</option><option>30 minutes</option></Select></Field><Field label="Passenger message"><textarea className="min-h-24 w-full rounded-lg border border-slate-300 p-3 text-sm outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-100" defaultValue="Delayed due to tidal conditions. Thank you for your patience." /></Field><Button className="w-full" onClick={() => setNotice("Bay Runner status updated across all passenger channels.")}>Publish update</Button></div></Card></div><Card className="mt-6 overflow-hidden"><div className="border-b border-slate-200 p-5"><p className="font-extrabold text-slate-900">Today's schedules</p></div><div className="overflow-x-auto"><Table headers={["Time", "Ferry", "Route", "Terminal", "Crew", "Status"]} rows={[["08:30", "Ocean Star", "Harbor → North", "Pier 4", "12 assigned", <Badge>Departed</Badge>], ["09:15", "Bay Runner", "Bayview → Harbor", "Pier 2", "9 assigned", <Badge tone="amber">Delayed</Badge>], ["10:00", "Coastal Spirit", "Harbor → North", "Pier 3", "11 assigned", <Badge tone="blue">Boarding</Badge>]]} /></div></Card><section className="mt-6 grid gap-6 xl:grid-cols-[1fr_1.15fr]"><Card className="p-6"><div className="flex items-center justify-between"><div><p className="font-extrabold text-slate-900">Current ferry status</p><p className="text-xs text-slate-400">Ocean Star · FV-204</p></div><Badge>In transit</Badge></div><div className="mt-6 grid grid-cols-3 gap-3"><Stat icon="clock" label="Departure" value="08:32" /><Stat icon="compass" label="Speed" value="24 kn" /><Stat icon="passengers" label="Load" value="202 / 240" /></div><div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full w-[62%] rounded-full bg-blue-700" /></div><p className="mt-2 text-xs text-slate-500">62% of route completed · ETA 09:17</p></Card><Card className="p-6"><p className="font-extrabold text-slate-900">Departure and arrival controls</p><p className="mt-1 text-sm text-slate-500">Record operational milestones for the assigned sailing.</p><div className="mt-5 grid gap-3 sm:grid-cols-2"><Button><Icon name="logout" />Confirm departure</Button><Button variant="secondary"><Icon name="location" />Confirm arrival</Button><Button variant="secondary"><Icon name="passengers" />Open boarding</Button><Button variant="danger"><Icon name="warning" />Hold departure</Button></div></Card></section></DashboardShell>;
}

function AdminDashboard({ go }: { go: (p: Page) => void }) {
  return <DashboardShell role="Administrator" active="Overview" go={go}><div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-3xl font-black tracking-tight text-slate-900">System overview</p><p className="mt-2 text-slate-500">Operational and passenger activity across the network.</p></div><Button><Icon name="edit" />Generate report</Button></div><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Metric label="Total users" value="24,680" note="+8.2% this month" icon="users" /><Metric label="Total ferries" value="14" note="Across 8 routes" icon="ferry" tone="green" /><Metric label="Today's bookings" value="836" note="$19,284 revenue" icon="ticket" tone="purple" /><Metric label="Active alerts" value="3" note="1 requires review" icon="warning" tone="amber" /></div><div className="mt-8 grid gap-6 xl:grid-cols-[1.35fr_0.65fr]"><Card className="p-6"><div className="flex items-center justify-between"><div><p className="font-extrabold text-slate-900">Bookings and revenue</p><p className="text-xs text-slate-400">Last 7 days</p></div><Select className="w-32"><option>7 days</option><option>30 days</option></Select></div><div className="mt-8 flex h-56 items-end gap-3 border-b border-l border-slate-200 pl-3">{[48, 65, 54, 76, 68, 88, 82].map((h, i) => <div key={i} className="group flex h-full flex-1 items-end"><div className="relative w-full rounded-t-md bg-blue-600/90 transition hover:bg-blue-700" style={{ height: `${h}%` }}><span className="absolute -top-7 left-1/2 hidden -translate-x-1/2 rounded bg-slate-900 px-2 py-1 text-[10px] text-white group-hover:block">{620 + i * 41}</span></div></div>)}</div><div className="mt-3 flex justify-between pl-3 text-[10px] font-semibold text-slate-400">{["Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed"].map((d) => <span key={d}>{d}</span>)}</div></Card><Card className="p-6"><p className="font-extrabold text-slate-900">Network health</p><div className="mt-6 space-y-5"><Health label="Booking API" value="99.99%" /><Health label="Live tracking" value="99.92%" /><Health label="Payment service" value="99.98%" /><Health label="Notification service" value="98.86%" tone="amber" /></div><div className="mt-6 rounded-xl bg-emerald-50 p-4"><p className="flex items-center gap-2 text-sm font-bold text-emerald-800"><Icon name="check" className="h-4 w-4" />All core systems operational</p></div></Card></div><div className="mt-6 grid gap-6 xl:grid-cols-[1.35fr_0.65fr]"><Card className="overflow-hidden"><div className="flex items-center justify-between border-b border-slate-200 p-5"><p className="font-extrabold text-slate-900">Recent bookings</p><button className="text-sm font-bold text-blue-700">View all</button></div><div className="overflow-x-auto"><Table headers={["Reference", "Passenger", "Route", "Date", "Status", "Total"]} rows={[["FF-824160", "Alex Morgan", "Harbor → North", "Jun 18", <Badge>Confirmed</Badge>, "$24.00"], ["FF-824159", "Jamie Lee", "Bayview → Harbor", "Jun 18", <Badge>Confirmed</Badge>, "$36.00"], ["FF-824158", "Sam Rivera", "North → Bayview", "Jun 19", <Badge tone="blue">Pending</Badge>, "$64.00"], ["FF-824157", "Taylor Chen", "Harbor → North", "Jun 18", <Badge tone="red">Refunded</Badge>, "$24.00"]]} /></div></Card><Card className="p-6"><div className="flex items-center justify-between"><p className="font-extrabold text-slate-900">Quick management</p><Icon name="settings" className="text-slate-400" /></div><div className="mt-5 space-y-2">{[["users", "Manage users", "24,680 records"], ["ferry", "Fleet management", "14 ferries"], ["route", "Routes & terminals", "8 active routes"], ["calendar", "Schedules", "32 today"], ["warning", "Service alerts", "3 active"]].map(([icon, title, sub]) => <button key={title} className="flex w-full items-center gap-3 rounded-xl border border-slate-100 p-3 text-left transition hover:border-blue-200 hover:bg-blue-50"><span className="grid h-9 w-9 place-items-center rounded-lg bg-slate-100 text-slate-600"><Icon name={icon as IconName} className="h-4 w-4" /></span><span className="flex-1"><span className="block text-sm font-bold text-slate-800">{title}</span><span className="block text-xs text-slate-400">{sub}</span></span><Icon name="chevron" className="h-4 w-4 text-slate-400" /></button>)}</div></Card></div><Card className="mt-6 overflow-hidden"><div className="flex items-center justify-between border-b border-slate-200 p-5"><div><p className="font-extrabold text-slate-900">Recent alerts</p><p className="text-xs text-slate-400">Latest network notices</p></div><button onClick={() => go("manage-alerts")} className="text-sm font-bold text-blue-700">Manage alerts</button></div><div className="divide-y divide-slate-100"><div className="flex items-center gap-4 p-5"><span className="grid h-10 w-10 place-items-center rounded-lg bg-amber-50 text-amber-700"><Icon name="clock" /></span><div className="min-w-0 flex-1"><p className="font-bold text-slate-800">12 minute service delay</p><p className="truncate text-sm text-slate-500">Bay Runner · Bayview to Harbor City</p></div><Badge tone="amber">Active</Badge><span className="hidden text-xs text-slate-400 sm:block">8:58 AM</span></div><div className="flex items-center gap-4 p-5"><span className="grid h-10 w-10 place-items-center rounded-lg bg-blue-50 text-blue-700"><Icon name="compass" /></span><div className="min-w-0 flex-1"><p className="font-bold text-slate-800">Strong wind advisory</p><p className="truncate text-sm text-slate-500">All North Island routes</p></div><Badge tone="blue">Monitoring</Badge><span className="hidden text-xs text-slate-400 sm:block">7:30 AM</span></div></div></Card></DashboardShell>;
}

function PassengerBookingsDashboard({
  go,
  selectedBooking,
  setSelectedBooking,
}: {
  go: (p: Page) => void;
  selectedBooking: any;
  setSelectedBooking: (booking: any) => void;
}) {
  const trips = [
    { reference: "FF-824160", date: "Wednesday, June 18", ferry: "Ocean Star", from: "Harbor City", to: "North Island", depart: "08:30", arrive: "09:15", tone: "green" as const },
    { reference: "FF-831092", date: "Saturday, July 04", ferry: "Coastal Spirit", from: "North Island", to: "Bayview Terminal", depart: "14:20", arrive: "15:30", tone: "blue" as const },
  ];
  return <DashboardShell role="Passenger" active="Upcoming bookings" go={go}><ManagementHeader title="Upcoming bookings" description="View and manage your confirmed ferry journeys." action="Book another trip" onAction={() => go("search")} /><div className="space-y-5">{trips.map((trip, index) => <Card key={trip.reference} className="overflow-hidden"><div className={`h-1.5 ${index === 0 ? "bg-blue-700" : "bg-cyan-600"}`} /><div className="p-6"><div className="flex flex-wrap items-start justify-between gap-4"><div><div className="flex items-center gap-3"><Badge tone={trip.tone}>{index === 0 ? "Confirmed" : "Upcoming"}</Badge><span className="text-xs font-bold text-slate-400">{trip.reference}</span></div><p className="mt-3 text-sm font-bold text-slate-800">{trip.date} · {trip.ferry}</p></div><span className="text-sm font-semibold text-slate-500">1 Adult</span></div><div className="mt-7 grid max-w-3xl grid-cols-[auto_1fr_auto] items-center gap-5"><div><p className="text-3xl font-black text-slate-900">{trip.depart}</p><p className="text-sm font-semibold text-slate-600">{trip.from}</p></div><div><p className="mb-2 text-center text-xs text-slate-400">{index === 0 ? "45 min" : "1 hr 10 min"}</p><RouteLine from={trip.from} to={trip.to} /></div><div className="text-right"><p className="text-3xl font-black text-slate-900">{trip.arrive}</p><p className="text-sm font-semibold text-slate-600">{trip.to}</p></div></div><div className="mt-7 flex flex-wrap gap-3 border-t border-slate-100 pt-5">{index === 0 && <Button onClick={() => go("passenger-live")}><Icon name="map" />Track ferry</Button>}<Button variant="secondary"><Icon name="ticket" />View ticket</Button><Button
  variant="ghost"
  onClick={() => setSelectedBooking(trip)}
>
  Manage booking
</Button></div></div></Card>)}</div>{selectedBooking && (
  <Card className="mt-6 p-6 border border-blue-200">
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-xl font-bold text-slate-900">
        Manage Booking
      </h2>
      <Button
        variant="ghost"
        onClick={() => setSelectedBooking(null)}
      >
        Close
      </Button>
    </div>

    <p className="text-sm text-slate-600 mb-4">
      Booking Reference: {selectedBooking.reference}
    </p>

    <div className="grid gap-3 sm:grid-cols-3">
      <Button
        variant="secondary"
        onClick={() =>
          alert(
            `Ferry: ${selectedBooking.ferry}\nFrom: ${selectedBooking.from}\nTo: ${selectedBooking.to}\nDeparture: ${selectedBooking.depart}`
          )
        }
      >
        View Details
      </Button>

      <Button
        variant="secondary"
        onClick={() => alert("Rescheduling will be available next.")}
      >
        Reschedule
      </Button>

      <Button
        variant="danger"
        onClick={() => alert("Cancellation will be available next.")}
      >
        Cancel Booking
      </Button>
    </div>
  </Card>
)}</DashboardShell>;
}

function PassengerHistoryDashboard({ go }: { go: (p: Page) => void }) {
  return <DashboardShell role="Passenger" active="Booking history" go={go}><ManagementHeader title="Booking history" description="Review your completed, cancelled and refunded journeys." /><div className="grid gap-4 sm:grid-cols-3"><Metric label="Completed trips" value="12" note="Across 4 routes" icon="check" tone="green" /><Metric label="Total passengers" value="21" note="Since January 2025" icon="passengers" tone="purple" /><Metric label="Travel credits" value="$18" note="Expires Dec 2026" icon="ticket" tone="amber" /></div><Card className="mt-6 overflow-hidden"><div className="grid gap-3 border-b border-slate-200 p-5 sm:grid-cols-[1fr_180px]"><Input icon="search" placeholder="Search booking history..." /><Select><option>All statuses</option><option>Completed</option><option>Cancelled</option></Select></div><div className="overflow-x-auto"><Table headers={["Booking", "Route", "Travel date", "Passengers", "Status", "Amount", "Receipt"]} rows={[["FF-791204", "North Island → Harbor City", "May 28, 2026", "2 Adults", <Badge tone="slate">Completed</Badge>, "$48.00", <button className="font-bold text-blue-700">Download</button>], ["FF-768112", "Bayview → Harbor City", "Apr 12, 2026", "1 Adult", <Badge tone="slate">Completed</Badge>, "$18.00", <button className="font-bold text-blue-700">Download</button>], ["FF-742095", "Harbor City → North Island", "Mar 03, 2026", "1 Adult", <Badge tone="red">Cancelled</Badge>, "$24.00", <button className="font-bold text-blue-700">View</button>], ["FF-718422", "North Island → Bayview", "Jan 18, 2026", "3 Adults", <Badge tone="slate">Completed</Badge>, "$96.00", <button className="font-bold text-blue-700">Download</button>]]} /></div></Card></DashboardShell>;
}

function PassengerLiveDashboard({ go }: { go: (p: Page) => void }) {
  return <DashboardShell role="Passenger" active="Live status" go={go}><ManagementHeader title="Live ferry status" description="Track Ocean Star and receive real-time journey information." /><div className="grid gap-6 xl:grid-cols-[1.4fr_0.75fr]"><Card className="p-3"><MapPanel detailed /></Card><div className="space-y-5"><Card className="p-6"><div className="flex items-center justify-between"><div><p className="font-extrabold text-slate-900">Ocean Star · FV-204</p><p className="text-xs text-slate-400">Harbor City → North Island</p></div><Badge>On time</Badge></div><div className="mt-6"><RouteLine /></div><div className="mt-5 grid grid-cols-2 gap-4"><div><p className="text-xs font-semibold text-slate-400">DEPARTED</p><p className="mt-1 text-xl font-black text-slate-900">08:32</p></div><div className="text-right"><p className="text-xs font-semibold text-slate-400">EST. ARRIVAL</p><p className="mt-1 text-xl font-black text-slate-900">09:17</p></div></div></Card><Card className="p-6"><p className="font-extrabold text-slate-900">Journey progress</p><div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full w-[62%] rounded-full bg-blue-700" /></div><div className="mt-3 flex justify-between text-xs text-slate-500"><span>28 km travelled</span><span>18 km remaining</span></div><div className="mt-5 grid grid-cols-3 gap-3"><Stat icon="clock" label="Elapsed" value="27 min" /><Stat icon="compass" label="Speed" value="24 kn" /><Stat icon="warning" label="Delay" value="+2 min" /></div></Card></div></div></DashboardShell>;
}

function PassengerAlertsDashboard({ go }: { go: (p: Page) => void }) {
  const alerts = [
    ["amber", "Minor arrival adjustment", "Ocean Star · FV-204", "Estimated arrival is 2 minutes later due to harbor traffic.", "Just now"],
    ["blue", "Boarding at Pier 4", "Harbor City terminal", "Please arrive at least 20 minutes before your scheduled departure.", "18 min ago"],
    ["blue", "Summer timetable available", "All regional services", "Additional weekday sailings are now available for booking.", "Yesterday"],
  ];
  return <DashboardShell role="Passenger" active="Alerts" go={go}><ManagementHeader title="Travel alerts" description="Service updates and notices relevant to your booked journeys." /><div className="grid gap-6 lg:grid-cols-[1fr_280px]"><Card className="overflow-hidden"><div className="border-b border-slate-200 p-5"><p className="font-extrabold text-slate-900">Recent notifications</p></div><div className="divide-y divide-slate-100">{alerts.map(([tone, title, service, text, time]) => <div key={title} className="flex gap-4 p-5"><span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${tone === "amber" ? "bg-amber-50 text-amber-700" : "bg-blue-50 text-blue-700"}`}><Icon name={tone === "amber" ? "warning" : "bell"} /></span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-start justify-between gap-2"><div><p className="font-bold text-slate-900">{title}</p><p className="text-xs font-semibold text-blue-700">{service}</p></div><span className="text-xs text-slate-400">{time}</span></div><p className="mt-2 text-sm leading-relaxed text-slate-500">{text}</p></div></div>)}</div></Card><Card className="h-fit p-6"><p className="font-extrabold text-slate-900">Notification settings</p><p className="mt-1 text-sm text-slate-500">Choose how you receive travel updates.</p><div className="mt-5 space-y-4">{["Email notifications", "Push notifications", "SMS for urgent alerts"].map((label, index) => <label key={label} className="flex items-center justify-between gap-3 text-sm font-semibold text-slate-700"><span>{label}</span><input type="checkbox" defaultChecked={index < 2} className="h-4 w-4 accent-blue-700" /></label>)}</div><Button variant="secondary" className="mt-6 w-full">Save preferences</Button></Card></div></DashboardShell>;
}

function OperatorFerriesDashboard({ go }: { go: (p: Page) => void }) {
  return <DashboardShell role="Operator" active="Assigned ferries" go={go}><ManagementHeader title="Assigned ferries" description="Vessels assigned to your operating team today." /><div className="grid gap-4 sm:grid-cols-3"><Metric label="Assigned vessels" value="4" note="3 currently in service" icon="ferry" /><Metric label="Total capacity" value="810" note="Passenger seats" icon="passengers" tone="purple" /><Metric label="Ready for service" value="3" note="1 inspection pending" icon="check" tone="green" /></div><Card className="mt-6 overflow-hidden"><div className="overflow-x-auto"><Table headers={["Ferry", "Registration", "Capacity", "Current assignment", "Status", "Next action"]} rows={[["Ocean Star", "FV-204", "240 passengers", "Harbor → North", <Badge>In transit</Badge>, <button onClick={() => go("operator-status")} className="font-bold text-blue-700">View status</button>], ["Bay Runner", "FV-118", "190 passengers", "Bayview → Harbor", <Badge tone="amber">Delayed</Badge>, <button onClick={() => go("operator-update")} className="font-bold text-blue-700">Update</button>], ["Coastal Spirit", "FV-309", "220 passengers", "Harbor → North", <Badge tone="blue">Boarding</Badge>, <button onClick={() => go("operator-status")} className="font-bold text-blue-700">View status</button>], ["Island Link", "FV-412", "160 passengers", "North → Bayview", <Badge tone="slate">Scheduled</Badge>, <button onClick={() => go("operator-status")} className="font-bold text-blue-700">View status</button>]]} /></div></Card></DashboardShell>;
}

function OperatorSchedulesDashboard({ go }: { go: (p: Page) => void }) {
  return <DashboardShell role="Operator" active="Today's schedules" go={go}><ManagementHeader title="Today's schedules" description="Departure plan for Wednesday, June 18, 2026." /><Card className="p-5"><div className="grid gap-4 sm:grid-cols-[200px_1fr_auto]"><Field label="Schedule date"><Input type="date" defaultValue="2026-06-18" /></Field><Field label="Assigned ferry"><Select><option>All assigned ferries</option><option>Ocean Star</option><option>Bay Runner</option></Select></Field><Button variant="secondary" className="mt-auto h-12">Apply filters</Button></div></Card><Card className="mt-6 overflow-hidden"><div className="overflow-x-auto"><Table headers={["Time", "Ferry", "Route", "Terminal", "Crew", "Passengers", "Status"]} rows={[["08:30", "Ocean Star", "Harbor → North", "Pier 4", "12 assigned", "202 / 240", <Badge>Departed</Badge>], ["09:15", "Bay Runner", "Bayview → Harbor", "Pier 2", "9 assigned", "164 / 190", <Badge tone="amber">Delayed</Badge>], ["10:00", "Coastal Spirit", "Harbor → North", "Pier 3", "11 assigned", "118 / 220", <Badge tone="blue">Boarding</Badge>], ["10:20", "Island Link", "North → Bayview", "Main terminal", "8 assigned", "86 / 160", <Badge tone="slate">Scheduled</Badge>]]} /></div></Card></DashboardShell>;
}

function OperatorStatusDashboard({ go }: { go: (p: Page) => void }) {
  return <DashboardShell role="Operator" active="Current status" go={go}><ManagementHeader title="Current ferry status" description="Live operational data for Ocean Star · FV-204." /><div className="grid gap-6 xl:grid-cols-[1.35fr_0.75fr]"><Card className="p-3"><MapPanel detailed /></Card><div className="space-y-5"><Card className="p-6"><div className="flex items-center justify-between"><p className="font-extrabold text-slate-900">Current journey</p><Badge>In transit</Badge></div><div className="mt-6 grid grid-cols-3 gap-3"><Stat icon="clock" label="Departure" value="08:32" /><Stat icon="compass" label="Speed" value="24 kn" /><Stat icon="passengers" label="Load" value="202 / 240" /></div><div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full w-[62%] rounded-full bg-blue-700" /></div><p className="mt-2 text-xs text-slate-500">62% completed · ETA 09:17</p></Card><Card className="p-6"><p className="font-extrabold text-slate-900">Journey controls</p><div className="mt-5 grid gap-3"><Button><Icon name="logout" />Confirm departure</Button><Button variant="secondary"><Icon name="location" />Confirm arrival</Button><Button variant="danger"><Icon name="warning" />Hold service</Button></div></Card></div></div></DashboardShell>;
}

function OperatorUpdateDashboard({ go }: { go: (p: Page) => void }) {
  const [saved, setSaved] = useState("");
  return <DashboardShell role="Operator" active="Status & delay" go={go}><ManagementHeader title="Update status and delay" description="Publish operational changes to passenger-facing channels." />{saved && <div className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800"><Icon name="check" />{saved}</div>}<div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]"><Card className="p-6"><p className="font-extrabold text-slate-900">Service update</p><div className="mt-5 grid gap-5 sm:grid-cols-2"><Field label="Assigned ferry"><Select><option>Bay Runner · FV-118</option><option>Ocean Star · FV-204</option><option>Coastal Spirit · FV-309</option></Select></Field><Field label="Current status"><Select><option>Delayed</option><option>On time</option><option>Boarding</option><option>In transit</option><option>Cancelled</option></Select></Field><Field label="Delay duration"><Select><option>12 minutes</option><option>20 minutes</option><option>30 minutes</option><option>60+ minutes</option></Select></Field><Field label="Reason"><Select><option>Tidal conditions</option><option>Weather</option><option>Harbor traffic</option><option>Technical inspection</option></Select></Field><Field label="Passenger message" className="sm:col-span-2"><textarea className="min-h-28 w-full rounded-lg border border-slate-300 p-3 text-sm outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-100" defaultValue="Service is delayed due to tidal conditions. Thank you for your patience." /></Field></div><Button className="mt-6" onClick={() => setSaved("Status and delay update published successfully.")}>Publish update</Button></Card><Card className="h-fit p-6"><p className="font-extrabold text-slate-900">Passenger channels</p><p className="mt-1 text-sm text-slate-500">This update will be distributed to:</p><div className="mt-5 space-y-3">{["Website live status", "Passenger dashboard", "Email notifications", "Terminal display boards"].map((label) => <div key={label} className="flex items-center gap-3 rounded-lg bg-slate-50 p-3 text-sm font-semibold text-slate-700"><span className="grid h-6 w-6 place-items-center rounded-full bg-emerald-100 text-emerald-700"><Icon name="check" className="h-3.5 w-3.5" /></span>{label}</div>)}</div></Card></div></DashboardShell>;
}

function ManagementHeader({ title, description, action, onAction }: { title: string; description: string; action?: string; onAction?: () => void }) {
  return <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-3xl font-black tracking-tight text-slate-900">{title}</p><p className="mt-2 text-slate-500">{description}</p></div>{action && <Button onClick={onAction}><Icon name="edit" />{action}</Button>}</div>;
}

function RowActions({ onEdit, onDelete }: { onEdit: () => void; onDelete: () => void }) {
  return <div className="flex items-center gap-1"><button onClick={onEdit} className="grid h-9 w-9 place-items-center rounded-lg text-slate-500 hover:bg-blue-50 hover:text-blue-700" aria-label="Edit"><Icon name="edit" className="h-4 w-4" /></button><button onClick={onDelete} className="grid h-9 w-9 place-items-center rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-700" aria-label="Delete"><Icon name="close" className="h-4 w-4" /></button></div>;
}

function EditorPanel({ title, description, children, onClose, onSave, saveLabel = "Save changes" }: { title: string; description: string; children: ReactNode; onClose: () => void; onSave: () => void; saveLabel?: string }) {
  return <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/30 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={title}><button onClick={onClose} className="absolute inset-0 cursor-default" aria-label="Close dialog" /><div className="relative h-full w-full max-w-md overflow-y-auto bg-white p-6 shadow-2xl sm:p-8"><div className="flex items-start justify-between gap-4"><div><p className="text-xl font-black text-slate-900">{title}</p><p className="mt-1 text-sm text-slate-500">{description}</p></div><button onClick={onClose} className="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-slate-500 hover:bg-slate-100" aria-label="Close"><Icon name="close" /></button></div><div className="mt-8 space-y-5">{children}</div><div className="mt-8 flex gap-3 border-t border-slate-200 pt-6"><Button variant="secondary" className="flex-1" onClick={onClose}>Cancel</Button><Button className="flex-1" onClick={onSave}>{saveLabel}</Button></div></div></div>;
}

function ManageFerries({ go }: { go: (p: Page) => void }) {
  const [editor, setEditor] = useState(false);
  const [ferries, setFerries] = useState([
    { id: "FV-204", name: "Ocean Star", capacity: 240, status: "In transit" },
    { id: "FV-118", name: "Bay Runner", capacity: 190, status: "Delayed" },
    { id: "FV-309", name: "Coastal Spirit", capacity: 220, status: "Boarding" },
    { id: "FV-412", name: "Island Link", capacity: 160, status: "Maintenance" },
    { id: "FV-511", name: "Harbor Express", capacity: 280, status: "Available" },
  ]);
  const remove = (id: string) => setFerries((items) => items.filter((item) => item.id !== id));
  const save = () => { if (!ferries.some((item) => item.id === "FV-620")) setFerries((items) => [...items, { id: "FV-620", name: "Coastal Voyager", capacity: 210, status: "Available" }]); setEditor(false); };
  return <DashboardShell role="Administrator" active="Ferries" go={go}><ManagementHeader title="Manage ferries" description="Maintain vessel details, passenger capacity and operating status." action="Add ferry" onAction={() => setEditor(true)} /><div className="grid gap-4 sm:grid-cols-3"><Metric label="Total ferries" value={String(ferries.length)} note="Across the network" icon="ferry" /><Metric label="In service" value={String(ferries.filter((f) => f.status !== "Maintenance").length)} note="Available or operating" icon="check" tone="green" /><Metric label="Total capacity" value="1,090" note="Passenger seats" icon="passengers" tone="purple" /></div><Card className="mt-6 overflow-hidden"><div className="flex items-center justify-between border-b border-slate-200 p-5"><div><p className="font-extrabold text-slate-900">Fleet registry</p><p className="text-xs text-slate-400">Current vessel inventory</p></div><Input className="hidden w-56 sm:block" placeholder="Search ferries..." /></div><div className="overflow-x-auto"><Table headers={["Ferry ID", "Ferry name", "Capacity", "Current status", "Last inspection", "Actions"]} rows={ferries.map((ferry) => [ferry.id, <span className="flex items-center gap-2"><span className="grid h-8 w-8 place-items-center rounded-lg bg-blue-50 text-blue-700"><Icon name="ferry" className="h-4 w-4" /></span>{ferry.name}</span>, `${ferry.capacity} passengers`, <Badge tone={ferry.status === "Delayed" ? "amber" : ferry.status === "Maintenance" ? "red" : ferry.status === "Boarding" ? "blue" : "green"}>{ferry.status}</Badge>, "May 28, 2026", <RowActions onEdit={() => setEditor(true)} onDelete={() => remove(ferry.id)} />])} /></div></Card>{editor && <EditorPanel title="Ferry details" description="Add a new vessel or update its registry information." onClose={() => setEditor(false)} onSave={save}><Field label="Ferry name"><Input defaultValue="Coastal Voyager" /></Field><Field label="Registration ID"><Input defaultValue="FV-620" /></Field><Field label="Passenger capacity"><Input type="number" defaultValue="210" /></Field><Field label="Current status"><Select defaultValue="Available"><option>Available</option><option>In transit</option><option>Boarding</option><option>Maintenance</option></Select></Field><Field label="Home terminal"><Select><option>Harbor City</option><option>Bayview Terminal</option><option>North Island</option></Select></Field></EditorPanel>}</DashboardShell>;
}

function ManageRoutes({ go }: { go: (p: Page) => void }) {
  const [editor, setEditor] = useState(false);
  const [routes, setRoutes] = useState([
    { id: "RT-101", from: "Harbor City", to: "North Island", duration: "45 min", status: "Active" },
    { id: "RT-102", from: "Bayview Terminal", to: "Harbor City", duration: "35 min", status: "Active" },
    { id: "RT-103", from: "North Island", to: "Bayview Terminal", duration: "1 hr 10 min", status: "Weather watch" },
    { id: "RT-104", from: "East Harbor", to: "South Point", duration: "55 min", status: "Suspended" },
  ]);
  const save = () => { if (!routes.some((r) => r.id === "RT-105")) setRoutes((items) => [...items, { id: "RT-105", from: "Harbor City", to: "South Point", duration: "1 hr", status: "Active" }]); setEditor(false); };
  return <DashboardShell role="Administrator" active="Routes" go={go}><ManagementHeader title="Manage routes" description="Configure terminals, journey times and route availability." action="Add route" onAction={() => setEditor(true)} /><Card className="overflow-hidden"><div className="flex items-center justify-between border-b border-slate-200 p-5"><div><p className="font-extrabold text-slate-900">Route directory</p><p className="text-xs text-slate-400">{routes.length} routes configured</p></div><Badge>{routes.filter((r) => r.status === "Active").length} active</Badge></div><div className="overflow-x-auto"><Table headers={["Route ID", "Origin", "Destination", "Crossing time", "Route status", "Actions"]} rows={routes.map((route) => [route.id, <span className="flex items-center gap-2"><Icon name="location" className="h-4 w-4 text-blue-600" />{route.from}</span>, route.to, route.duration, <Badge tone={route.status === "Active" ? "green" : route.status === "Weather watch" ? "amber" : "red"}>{route.status}</Badge>, <RowActions onEdit={() => setEditor(true)} onDelete={() => setRoutes((items) => items.filter((item) => item.id !== route.id))} />])} /></div></Card>{editor && <EditorPanel title="Route details" description="Define the terminals and operating information for this route." onClose={() => setEditor(false)} onSave={save}><Field label="Origin"><Select><option>Harbor City</option><option>Bayview Terminal</option><option>North Island</option></Select></Field><Field label="Destination"><Select defaultValue="South Point"><option>South Point</option><option>North Island</option><option>Bayview Terminal</option></Select></Field><Field label="Estimated duration"><Input defaultValue="1 hr" /></Field><Field label="Route status"><Select><option>Active</option><option>Weather watch</option><option>Suspended</option></Select></Field><Field label="Standard fare"><Input type="number" defaultValue="28" /></Field></EditorPanel>}</DashboardShell>;
}

function ManageSchedules({ go }: { go: (p: Page) => void }) {
  const [editor, setEditor] = useState(false);
  const [date, setDate] = useState("2026-06-18");
  const schedules = [
    ["SC-3012", "Ocean Star", "Harbor → North", "08:30", "09:15", <Badge>In transit</Badge>],
    ["SC-3013", "Bay Runner", "Bayview → Harbor", "09:15", "09:50", <Badge tone="amber">Delayed</Badge>],
    ["SC-3014", "Coastal Spirit", "Harbor → North", "10:00", "10:50", <Badge tone="blue">Boarding</Badge>],
    ["SC-3015", "Island Link", "North → Bayview", "10:20", "11:30", <Badge tone="slate">Scheduled</Badge>],
    ["SC-3016", "Ocean Star", "North → Harbor", "11:00", "11:45", <Badge tone="slate">Scheduled</Badge>],
  ];
  return <DashboardShell role="Administrator" active="Schedules" go={go}><ManagementHeader title="Manage schedules" description="Plan ferry assignments, routes and sailing times." action="Add schedule" onAction={() => setEditor(true)} /><Card className="p-5"><div className="grid gap-4 sm:grid-cols-[1fr_1fr_auto]"><Field label="Schedule date" icon="calendar"><Input icon="calendar" type="date" value={date} onChange={(e) => setDate(e.target.value)} /></Field><Field label="Route"><Select><option>All routes</option><option>Harbor City → North Island</option><option>Bayview → Harbor City</option></Select></Field><Button variant="secondary" className="mt-auto h-12"><Icon name="search" />Apply filters</Button></div></Card><Card className="mt-6 overflow-hidden"><div className="border-b border-slate-200 p-5"><p className="font-extrabold text-slate-900">Wednesday, June 18</p><p className="text-xs text-slate-400">32 scheduled sailings</p></div><div className="overflow-x-auto"><Table headers={["Schedule", "Ferry", "Route", "Departure", "Arrival", "Status", "Actions"]} rows={schedules.map((row) => [...row, <RowActions onEdit={() => setEditor(true)} onDelete={() => undefined} />])} /></div></Card>{editor && <EditorPanel title="Schedule details" description="Assign a vessel and set its departure and arrival times." onClose={() => setEditor(false)} onSave={() => setEditor(false)}><Field label="Ferry"><Select><option>Ocean Star · FV-204</option><option>Bay Runner · FV-118</option><option>Coastal Spirit · FV-309</option></Select></Field><Field label="Route"><Select><option>Harbor City → North Island</option><option>Bayview → Harbor City</option></Select></Field><Field label="Date"><Input type="date" defaultValue="2026-06-18" /></Field><div className="grid grid-cols-2 gap-4"><Field label="Departure"><Input type="time" defaultValue="14:00" /></Field><Field label="Arrival"><Input type="time" defaultValue="14:45" /></Field></div><Field label="Status"><Select><option>Scheduled</option><option>Boarding</option><option>Delayed</option><option>Cancelled</option></Select></Field></EditorPanel>}</DashboardShell>;
}

function ManageBookings({ go }: { go: (p: Page) => void }) {
  const [status, setStatus] = useState("All statuses");
  const rows = [
    ["FF-824160", "Alex Morgan", "Ocean Star", "Jun 18, 2026", "1", <Badge>Confirmed</Badge>],
    ["FF-824159", "Jamie Lee", "Bay Runner", "Jun 18, 2026", "2", <Badge>Confirmed</Badge>],
    ["FF-824158", "Sam Rivera", "Coastal Spirit", "Jun 19, 2026", "2", <Badge tone="blue">Pending</Badge>],
    ["FF-824157", "Taylor Chen", "Ocean Star", "Jun 18, 2026", "1", <Badge tone="red">Cancelled</Badge>],
    ["FF-824156", "Jordan Patel", "Island Link", "Jun 20, 2026", "4", <Badge>Confirmed</Badge>],
  ];
  return <DashboardShell role="Administrator" active="Bookings" go={go}><ManagementHeader title="Manage bookings" description="Review passenger reservations and booking status across all services." /><div className="grid gap-4 sm:grid-cols-3"><Metric label="Today's bookings" value="836" note="+12% from yesterday" icon="ticket" /><Metric label="Passengers booked" value="1,284" note="Across 32 sailings" icon="passengers" tone="purple" /><Metric label="Pending review" value="12" note="Requires attention" icon="clock" tone="amber" /></div><Card className="mt-6 overflow-hidden"><div className="grid gap-3 border-b border-slate-200 p-5 sm:grid-cols-[1fr_180px_160px]"><Input icon="search" placeholder="Search ID or passenger..." /><Select value={status} onChange={(e) => setStatus(e.target.value)}><option>All statuses</option><option>Confirmed</option><option>Pending</option><option>Cancelled</option></Select><Input type="date" defaultValue="2026-06-18" /></div><div className="overflow-x-auto"><Table headers={["Booking ID", "Passenger", "Ferry", "Travel date", "Passengers", "Booking status", "Actions"]} rows={rows.map((row) => [...row, <button className="font-bold text-blue-700">View details</button>])} /></div><div className="flex items-center justify-between border-t border-slate-200 px-5 py-4 text-xs text-slate-500"><span>Showing 1–5 of 836 bookings</span><div className="flex gap-2"><Button variant="secondary" className="min-h-9 px-3">Previous</Button><Button variant="secondary" className="min-h-9 px-3">Next</Button></div></div></Card></DashboardShell>;
}

function ManageAlerts({ go }: { go: (p: Page) => void }) {
  const [editor, setEditor] = useState(false);
  const [kind, setKind] = useState("Delay alert");
  const [published, setPublished] = useState("");
  const publish = () => { setPublished(`${kind} published to passenger channels.`); setEditor(false); };
  return <DashboardShell role="Administrator" active="Alerts" go={go}><ManagementHeader title="Manage alerts" description="Create and monitor time-sensitive passenger service updates." action="Create alert" onAction={() => setEditor(true)} />{published && <div className="mb-5 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800"><span className="flex items-center gap-2"><Icon name="check" />{published}</span><button onClick={() => setPublished("")} aria-label="Dismiss"><Icon name="close" /></button></div>}<div className="grid gap-4 md:grid-cols-3">{[["amber", "Delay alert", "Notify passengers when a sailing is running behind schedule.", "clock"], ["red", "Cancellation alert", "Publish urgent cancellation and rebooking guidance.", "warning"], ["blue", "Weather / service", "Share weather advisories or general terminal updates.", "compass"]].map(([tone, title, text, icon]) => <button key={title} onClick={() => { setKind(title); setEditor(true); }} className="rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"><span className={`grid h-11 w-11 place-items-center rounded-xl ${tone === "amber" ? "bg-amber-50 text-amber-700" : tone === "red" ? "bg-red-50 text-red-700" : "bg-blue-50 text-blue-700"}`}><Icon name={icon as IconName} /></span><p className="mt-4 font-extrabold text-slate-900">{title}</p><p className="mt-1 text-sm leading-relaxed text-slate-500">{text}</p><span className="mt-4 flex items-center gap-1 text-sm font-bold text-blue-700">Create alert <Icon name="arrow" className="h-4 w-4" /></span></button>)}</div><Card className="mt-6 overflow-hidden"><div className="flex items-center justify-between border-b border-slate-200 p-5"><div><p className="font-extrabold text-slate-900">Recent alerts</p><p className="text-xs text-slate-400">Published across passenger channels</p></div><Select className="w-36"><option>All alerts</option><option>Active</option><option>Resolved</option></Select></div><div className="overflow-x-auto"><Table headers={["Alert", "Service / route", "Published", "Audience", "Status", "Actions"]} rows={[["12 minute service delay", "Bay Runner · FV-118", "8:58 AM", "164 passengers", <Badge tone="amber">Active</Badge>, <button className="font-bold text-blue-700">Resolve</button>], ["Strong wind advisory", "North Island routes", "7:30 AM", "All passengers", <Badge tone="blue">Monitoring</Badge>, <button className="font-bold text-blue-700">Edit</button>], ["East entrance now open", "Harbor City terminal", "Yesterday", "All passengers", <Badge tone="slate">Resolved</Badge>, <button className="font-bold text-blue-700">View</button>]]} /></div></Card>{editor && <EditorPanel title={kind} description="This message will appear on the website, dashboards and passenger notifications." onClose={() => setEditor(false)} onSave={publish} saveLabel="Publish alert"><Field label="Alert type"><Select value={kind} onChange={(e) => setKind(e.target.value)}><option>Delay alert</option><option>Cancellation alert</option><option>Weather / service</option></Select></Field><Field label="Ferry or route"><Select><option>Bay Runner · FV-118</option><option>Ocean Star · FV-204</option><option>All North Island routes</option><option>Entire network</option></Select></Field>{kind === "Delay alert" && <Field label="Expected delay"><Select><option>12 minutes</option><option>20 minutes</option><option>30 minutes</option><option>60+ minutes</option></Select></Field>}<Field label="Alert title"><Input defaultValue={kind === "Delay alert" ? "Minor service delay" : kind === "Cancellation alert" ? "Service cancelled" : "Weather advisory"} /></Field><Field label="Passenger message"><textarea className="min-h-32 w-full rounded-lg border border-slate-300 p-3 text-sm outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-100" defaultValue="We are monitoring conditions and will provide another update shortly. Thank you for your patience." /></Field><label className="flex items-start gap-3 rounded-xl bg-blue-50 p-4 text-sm text-blue-900"><input type="checkbox" defaultChecked className="mt-0.5 h-4 w-4 accent-blue-700" />Send email and push notifications to affected passengers</label></EditorPanel>}</DashboardShell>;
}

function Health({ label, value, tone = "green" }: { label: string; value: string; tone?: "green" | "amber" }) {
  return <div><div className="mb-2 flex justify-between text-sm"><span className="font-semibold text-slate-600">{label}</span><span className={`font-bold ${tone === "green" ? "text-emerald-700" : "text-amber-700"}`}>{value}</span></div><div className="h-1.5 rounded-full bg-slate-100"><div className={`h-full rounded-full ${tone === "green" ? "w-[99%] bg-emerald-500" : "w-[92%] bg-amber-500"}`} /></div></div>;
}

function Footer({ go }: { go: (p: Page) => void }) {
  return <footer className="bg-[#052847] text-white"><div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-8"><div><Logo /><p className="mt-5 max-w-xs text-sm leading-relaxed text-blue-200">Safe, reliable and accessible ferry travel for our coastal communities.</p></div>{[["Travel", ["Find ferries", "Live status", "Manage booking"]], ["Support", ["Help center", "Accessibility", "Contact us"]], ["About", ["Our service", "Safety", "Careers"]]].map(([title, links]) => <div key={title as string}><p className="text-sm font-bold">{title}</p><div className="mt-4 space-y-3">{(links as string[]).map((link) => <button key={link} onClick={() => link === "Find ferries" ? go("search") : undefined} className="block text-sm text-blue-200 hover:text-white">{link}</button>)}</div></div>)}</div><div className="border-t border-white/10"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-5 py-5 text-xs text-blue-300 sm:flex-row lg:px-8"><span>© 2026 Regional Maritime Authority</span><span>Privacy · Terms · Accessibility</span></div></div></footer>;
}

export default function App() {
  const [ferries, setFerries] = useState<any[]>([]);
  const [routes, setRoutes] = useState<any[]>([]);
  const [schedules, setSchedules] = useState<any[]>([]);
  useEffect(() => {
  fetch("https://ferryflow-backend.onrender.com/api/ferries")
    .then((res) => res.json())
    .then((data) => {
      setFerries(data.ferries || []);
    })
    .catch((error) => {
      console.error("Error fetching ferries:", error);
    });
}, []);
useEffect(() => {
  fetch("https://ferryflow-backend.onrender.com/api/routes")
    .then((res) => {
      if (!res.ok) throw new Error("Failed to fetch routes");
      return res.json();
    })
    .then((data) => {
      setRoutes(data.routes || []);
    })
    .catch((error) => {
      console.error("Error fetching routes:", error);
    });
}, []);
useEffect(() => {
  fetch("https://ferryflow-backend.onrender.com/api/schedules")
    .then((res) => {
      if (!res.ok) throw new Error("Failed to fetch schedules");
      return res.json();
    })
    .then((data) => {
      setSchedules(data.schedules || []);
    })
    .catch((error) => {
      console.error("Error fetching schedules:", error);
    });
}, []);
  const [page, setPage] = useState<Page>("home");
  const [selectedFerry, setSelectedFerry] = useState<any>(null);
  const [selectedBooking, setSelectedBooking] = useState<any>(null);
  const go = (next: Page) => { setPage(next); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const dashboard = ["passenger", "passenger-bookings", "passenger-history", "passenger-live", "passenger-alerts", "operator", "operator-ferries", "operator-schedules", "operator-status", "operator-update", "admin", "manage-ferries", "manage-routes", "manage-schedules", "manage-bookings", "manage-alerts"].includes(page);
  return <div className="min-h-screen text-slate-800">{!dashboard && <Header page={page} go={go} />}{page === "home" && <Home go={go} ferries={ferries} routes={routes}/>}{page === "search" && <SearchPage go={go} ferries={ferries} routes={routes} schedules={schedules} setSelectedFerry={setSelectedFerry} />}{page === "details" && <DetailsPage go={go} />}{page === "status" && <StatusPage />}{page === "booking" && <BookingPage go={go} selectedFerry={selectedFerry}/>}{page === "login" && <AuthPage mode="login" go={go} />}{page === "register" && <AuthPage mode="register" go={go} />}{page === "passenger" && <PassengerDashboard go={go} />}{page === "passenger-bookings" && <PassengerBookingsDashboard
  go={go}
  selectedBooking={selectedBooking}
  setSelectedBooking={setSelectedBooking}
/> }{page === "passenger-history" && <PassengerHistoryDashboard go={go} />}{page === "passenger-live" && <PassengerLiveDashboard go={go} />}{page === "passenger-alerts" && <PassengerAlertsDashboard go={go} />}{page === "operator" && <OperatorDashboard go={go} />}{page === "operator-ferries" && <OperatorFerriesDashboard go={go} />}{page === "operator-schedules" && <OperatorSchedulesDashboard go={go} />}{page === "operator-status" && <OperatorStatusDashboard go={go} />}{page === "operator-update" && <OperatorUpdateDashboard go={go} />}{page === "admin" && <AdminDashboard go={go} />}{page === "manage-ferries" && <ManageFerries go={go} />}{page === "manage-routes" && <ManageRoutes go={go} />}{page === "manage-schedules" && <ManageSchedules go={go} />}{page === "manage-bookings" && <ManageBookings go={go} />}{page === "manage-alerts" && <ManageAlerts go={go} />}{!dashboard && <Footer go={go} />}<div className="fixed bottom-4 right-4 z-50 hidden gap-1 rounded-xl border border-slate-200 bg-white/95 p-1 shadow-xl backdrop-blur xl:flex"><button onClick={() => go("passenger")} className="rounded-lg px-3 py-2 text-xs font-bold text-slate-500 hover:bg-slate-100">Passenger</button><button onClick={() => go("operator")} className="rounded-lg px-3 py-2 text-xs font-bold text-slate-500 hover:bg-slate-100">Operator</button><button onClick={() => go("admin")} className="rounded-lg px-3 py-2 text-xs font-bold text-slate-500 hover:bg-slate-100">Admin</button></div></div>;
}
