
"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";

import {
  LayoutDashboard,
  Search,
  Ticket,
  MapPin,
  Heart,
  Settings,
  LogOut,
  Bell,
  ChevronLeft,
  ChevronRight,
  Plane,
  CalendarDays,
  Users,
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Compass,
  Menu,
  X,
  Clock3,
  Plus,
} from "lucide-react";

const navigation = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { name: "Search Flights", href: "/flights", icon: Search },
  { name: "My Bookings", href: "/bookings", icon: Ticket },
  { name: "Destinations", href: "/destinations", icon: MapPin },
  { name: "Saved Flights", href: "/saved", icon: Heart },
];

const destinations = [
  {
    name: "Dubai",
    country: "United Arab Emirates",
    tag: "CITY ESCAPE",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=85",
  },
  {
    name: "Paris",
    country: "France",
    tag: "CULTURE",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=85",
  },
  {
    name: "Singapore",
    country: "Singapore",
    tag: "CITY & LIFESTYLE",
    image:
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=800&q=85",
  },
];

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const [tripType, setTripType] = useState("round-trip");
  const [from, setFrom] = useState("Coimbatore (CJB)");
  const [to, setTo] = useState("");
  const [departure, setDeparture] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [travellers, setTravellers] = useState("1 Adult");
  const [searchMessage, setSearchMessage] = useState("");

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!from.trim() || !to.trim() || !departure) {
      setSearchMessage(
        "Please enter your origin, destination and departure date."
      );
      return;
    }

    setSearchMessage(
      "Search details are ready. Connect your flight API to retrieve available flights."
    );
  };

  const handleSwap = () => {
    setFrom(to);
    setTo(from);
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#080D17] text-white">

      {/* YOUR DYNAMIC ISLAND NAVBAR */}
      <Navbar />

      {/* MOBILE SIDEBAR OVERLAY */}
      {mobileSidebarOpen && (
        <button
          aria-label="Close sidebar"
          onClick={() => setMobileSidebarOpen(false)}
          className="fixed inset-0 z-[55] bg-black/70 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          fixed left-4 top-[112px] z-[60]
          flex h-[calc(100vh-128px)] flex-col
          rounded-2xl border border-white/[0.09]
          bg-[#0B121F]/95 shadow-2xl backdrop-blur-2xl
          transition-all duration-300

          ${sidebarOpen ? "w-[245px]" : "w-[76px]"}

          ${mobileSidebarOpen
            ? "translate-x-0"
            : "-translate-x-[120%] lg:translate-x-0"}
        `}
      >

        {/* SIDEBAR HEADER */}
        <div className="flex h-[66px] items-center justify-between border-b border-white/[0.07] px-3">

          {sidebarOpen && (
            <div className="flex items-center gap-2 px-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-400/10 text-blue-300">
                <Plane size={16} />
              </div>

              <div>
                <p className="text-xs font-semibold tracking-wide">
                  WORKSPACE
                </p>
                <p className="text-[8px] tracking-[0.2em] text-white/35">
                  YOUR TRAVEL SPACE
                </p>
              </div>
            </div>
          )}

          {!sidebarOpen && (
            <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-lg bg-blue-400/10 text-blue-300">
              <Plane size={17} />
            </div>
          )}

          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
            className="hidden h-8 w-8 items-center justify-center rounded-lg text-white/40 transition hover:bg-white/[0.07] hover:text-white lg:flex"
          >
            {sidebarOpen ? (
              <ChevronLeft size={17} />
            ) : (
              <ChevronRight size={17} />
            )}
          </button>

          <button
            onClick={() => setMobileSidebarOpen(false)}
            aria-label="Close mobile sidebar"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-white/50 hover:bg-white/10 lg:hidden"
          >
            <X size={17} />
          </button>

        </div>

        {/* NAVIGATION */}
        <div className="flex-1 overflow-y-auto px-3 py-6">

          {sidebarOpen && (
            <p className="mb-4 px-3 text-[9px] font-medium tracking-[0.25em] text-white/30">
              MAIN MENU
            </p>
          )}

          <nav className="space-y-2">
            {navigation.map((item, index) => {
              const Icon = item.icon;
              const active = index === 0;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  title={!sidebarOpen ? item.name : undefined}
                  onClick={() => setMobileSidebarOpen(false)}
                  className={`
                    group flex h-11 items-center gap-3 rounded-xl
                    transition-all duration-200
                    ${sidebarOpen ? "px-3" : "justify-center"}
                    ${
                      active
                        ? "border border-blue-300/15 bg-blue-400/[0.10] text-blue-200"
                        : "text-white/45 hover:bg-white/[0.05] hover:text-white"
                    }
                  `}
                >
                  <Icon
                    size={18}
                    strokeWidth={1.7}
                    className={
                      active
                        ? "shrink-0 text-blue-300"
                        : "shrink-0 text-white/45 group-hover:text-white"
                    }
                  />

                  {sidebarOpen && (
                    <>
                      <span className="text-[11px] font-medium">
                        {item.name}
                      </span>

                      {active && (
                        <span className="ml-auto h-1.5 w-1.5 rounded-full bg-blue-400" />
                      )}
                    </>
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="my-7 border-t border-white/[0.07]" />

          {sidebarOpen && (
            <p className="mb-4 px-3 text-[9px] font-medium tracking-[0.25em] text-white/30">
              PREFERENCES
            </p>
          )}

          <Link
            href="/settings"
            title={!sidebarOpen ? "Settings" : undefined}
            className={`flex h-11 items-center gap-3 rounded-xl text-white/45 transition hover:bg-white/[0.05] hover:text-white ${
              sidebarOpen ? "px-3" : "justify-center"
            }`}
          >
            <Settings size={18} strokeWidth={1.7} />

            {sidebarOpen && (
              <span className="text-[11px]">Settings</span>
            )}
          </Link>

          {/* AI FEATURE */}
          {sidebarOpen && (
            <div className="mt-9 rounded-xl border border-blue-300/10 bg-gradient-to-br from-[#172A42] to-[#101A29] p-4">
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-blue-400/10 text-blue-300">
                <Sparkles size={16} />
              </div>

              <p className="text-xs font-medium">
                Intelligent travel.
              </p>

              <p className="mt-2 text-[10px] leading-5 text-white/40">
                Discover journeys shaped around your preferences.
              </p>

              <Link
                href="/flights"
                className="mt-4 flex items-center gap-2 text-[9px] font-medium tracking-wider text-blue-300 hover:text-white"
              >
                EXPLORE
                <ArrowUpRight size={12} />
              </Link>
            </div>
          )}

        </div>

        {/* PROFILE */}
        <div className="border-t border-white/[0.07] p-3">
          <button
            title={!sidebarOpen ? "Guest User" : undefined}
            className={`flex w-full items-center gap-3 rounded-xl p-2 transition hover:bg-white/[0.05] ${
              sidebarOpen ? "" : "justify-center"
            }`}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-blue-300/20 bg-blue-400/10 text-xs text-blue-200">
              G
            </div>

            {sidebarOpen && (
              <>
                <div className="min-w-0 flex-1 text-left">
                  <p className="truncate text-[11px] font-medium">
                    Guest User
                  </p>
                  <p className="mt-1 text-[9px] text-white/35">
                    Personal Account
                  </p>
                </div>

                <LogOut size={14} className="text-white/35" />
              </>
            )}
          </button>
        </div>

      </aside>

      {/* MAIN APPLICATION AREA */}
      <div
        className={`min-h-screen pt-[125px] transition-all duration-300 ${
          sidebarOpen ? "lg:pl-[277px]" : "lg:pl-[108px]"
        }`}
      >

        {/* TOP CONTENT BAR */}
        <div className="flex h-[58px] items-center justify-between border-b border-white/[0.06] px-5 sm:px-8 lg:px-10">

          <div className="flex items-center gap-3">

            <button
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Open sidebar"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-white/65 transition hover:bg-white/10 lg:hidden"
            >
              <Menu size={17} />
            </button>

            <div>
              <p className="text-[9px] tracking-[0.2em] text-white/35">
                SKY-LANE / WORKSPACE
              </p>
              <p className="mt-1 text-[11px] font-medium text-white/80">
                Overview
              </p>
            </div>

          </div>

          <div className="flex items-center gap-3 sm:gap-5">

            <div className="hidden items-center gap-2 rounded-full border border-emerald-400/10 bg-emerald-400/[0.05] px-3 py-2 sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className="text-[9px] tracking-wider text-emerald-300/80">
                SYSTEM ONLINE
              </span>
            </div>

            <button
              aria-label="Notifications"
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] text-white/60 transition hover:bg-white/[0.05] hover:text-white"
            >
              <Bell size={16} />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-blue-400" />
            </button>

            <div className="flex items-center gap-2 border-l border-white/[0.08] pl-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#294D72] to-[#14263D] text-xs">
                G
              </div>

              <span className="hidden text-[10px] text-white/70 sm:block">
                Guest User
              </span>
            </div>

          </div>
        </div>

        {/* DASHBOARD CONTENT */}
        <div className="mx-auto max-w-[1550px] px-5 py-9 sm:px-8 lg:px-10">

          {/* WELCOME */}
          <section className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-3 flex items-center gap-2 text-[10px] tracking-[0.25em] text-blue-300">
                <Sparkles size={13} />
                WELCOME TO SKY-LANE
              </p>

              <h1 className="font-[family-name:var(--font-outfit)] text-3xl font-medium tracking-tight sm:text-4xl lg:text-[42px]">
                Where to next?
              </h1>

              <p className="mt-3 max-w-lg text-xs leading-6 text-white/45 sm:text-sm">
                Your next journey begins with a better way to discover
                flights. Let&apos;s make it extraordinary.
              </p>
            </div>

            <div className="flex items-center gap-2 text-[9px] tracking-wider text-white/40">
              <Clock3 size={14} />
              YOUR TRAVEL DASHBOARD
            </div>
          </section>

          {/* FLIGHT SEARCH */}
          <section className="relative overflow-hidden rounded-2xl border border-blue-300/[0.15] bg-gradient-to-br from-[#14253B] via-[#101C2D] to-[#0D1624] p-5 sm:p-7 lg:p-8">

            <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-blue-400/[0.08] blur-[100px]" />

            <div className="relative z-10">

              <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="mb-2 flex items-center gap-2">
                    <Plane size={16} className="text-blue-300" />
                    <p className="text-[10px] tracking-[0.25em] text-blue-200">
                      FLIGHT DISCOVERY
                    </p>
                  </div>

                  <h2 className="text-xl font-medium">
                    Find your next flight
                  </h2>
                </div>

                <div className="flex rounded-full border border-white/10 bg-black/10 p-1">
                  <button
                    type="button"
                    onClick={() => setTripType("round-trip")}
                    className={`rounded-full px-4 py-2 text-[10px] transition ${
                      tripType === "round-trip"
                        ? "bg-blue-400/20 text-blue-200"
                        : "text-white/45 hover:text-white"
                    }`}
                  >
                    Round trip
                  </button>

                  <button
                    type="button"
                    onClick={() => setTripType("one-way")}
                    className={`rounded-full px-4 py-2 text-[10px] transition ${
                      tripType === "one-way"
                        ? "bg-blue-400/20 text-blue-200"
                        : "text-white/45 hover:text-white"
                    }`}
                  >
                    One way
                  </button>
                </div>
              </div>

              <form onSubmit={handleSearch}>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-5">

                  <div className="rounded-xl border border-white/[0.10] bg-[#0B1523]/75 p-4 focus-within:border-blue-300/50">
                    <label className="mb-3 block text-[9px] tracking-[0.2em] text-white/40">
                      FROM
                    </label>

                    <div className="flex items-center gap-3">
                      <MapPin size={16} className="shrink-0 text-blue-300" />
                      <input
                        value={from}
                        onChange={(e) => setFrom(e.target.value)}
                        placeholder="Departure city"
                        className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-white/30"
                      />
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/[0.10] bg-[#0B1523]/75 p-4 focus-within:border-blue-300/50">
                    <label className="mb-3 block text-[9px] tracking-[0.2em] text-white/40">
                      TO
                    </label>

                    <div className="flex items-center gap-3">
                      <MapPin size={16} className="shrink-0 text-blue-300" />
                      <input
                        value={to}
                        onChange={(e) => setTo(e.target.value)}
                        placeholder="Destination city"
                        className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-white/30"
                      />
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/[0.10] bg-[#0B1523]/75 p-4 focus-within:border-blue-300/50">
                    <label className="mb-3 block text-[9px] tracking-[0.2em] text-white/40">
                      DEPARTURE
                    </label>

                    <div className="flex items-center gap-3">
                      <CalendarDays size={16} className="shrink-0 text-blue-300" />
                      <input
                        type="date"
                        value={departure}
                        onChange={(e) => setDeparture(e.target.value)}
                        min={new Date().toISOString().split("T")[0]}
                        className="w-full min-w-0 bg-transparent text-xs outline-none [color-scheme:dark]"
                      />
                    </div>
                  </div>

                  <div className={`rounded-xl border border-white/[0.10] bg-[#0B1523]/75 p-4 focus-within:border-blue-300/50 ${
                    tripType === "one-way" ? "opacity-40" : ""
                  }`}>
                    <label className="mb-3 block text-[9px] tracking-[0.2em] text-white/40">
                      RETURN
                    </label>

                    <div className="flex items-center gap-3">
                      <CalendarDays size={16} className="shrink-0 text-blue-300" />
                      <input
                        type="date"
                        value={returnDate}
                        onChange={(e) => setReturnDate(e.target.value)}
                        min={departure || new Date().toISOString().split("T")[0]}
                        disabled={tripType === "one-way"}
                        className="w-full min-w-0 bg-transparent text-xs outline-none [color-scheme:dark] disabled:cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/[0.10] bg-[#0B1523]/75 p-4 focus-within:border-blue-300/50">
                    <label className="mb-3 block text-[9px] tracking-[0.2em] text-white/40">
                      TRAVELLERS
                    </label>

                    <div className="flex items-center gap-3">
                      <Users size={16} className="shrink-0 text-blue-300" />
                      <select
                        value={travellers}
                        onChange={(e) => setTravellers(e.target.value)}
                        className="w-full min-w-0 bg-transparent text-xs outline-none [color-scheme:dark]"
                      >
                        <option className="bg-[#101C2D]">1 Adult</option>
                        <option className="bg-[#101C2D]">2 Adults</option>
                        <option className="bg-[#101C2D]">3 Adults</option>
                        <option className="bg-[#101C2D]">4 Adults</option>
                        <option className="bg-[#101C2D]">5 Adults</option>
                      </select>
                    </div>
                  </div>

                </div>

                <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                  <button
                    type="button"
                    onClick={handleSwap}
                    className="flex items-center gap-2 self-start text-[10px] tracking-wider text-white/45 transition hover:text-blue-300"
                  >
                    <ArrowLeftRight size={14} />
                    SWAP LOCATIONS
                  </button>

                  <button
                    type="submit"
                    className="group flex items-center justify-center gap-3 rounded-xl bg-[#367CB8] px-8 py-4 text-[10px] font-semibold tracking-[0.18em] transition hover:bg-[#478FCB]"
                  >
                    SEARCH FLIGHTS
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                  </button>

                </div>

                {searchMessage && (
                  <p role="status" className="mt-4 rounded-lg border border-blue-300/10 bg-blue-300/[0.05] px-4 py-3 text-xs leading-5 text-blue-200">
                    {searchMessage}
                  </p>
                )}

              </form>
            </div>
          </section>

          {/* STATISTICS */}
          <section className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              {
                label: "UPCOMING JOURNEYS",
                value: "0",
                description: "Your next adventure awaits",
                icon: Plane,
              },
              {
                label: "SAVED FLIGHTS",
                value: "0",
                description: "Flights saved for later",
                icon: Heart,
              },
              {
                label: "BOOKED JOURNEYS",
                value: "0",
                description: "Your travel history",
                icon: Ticket,
              },
            ].map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/[0.07] bg-[#0D1420] p-5 transition hover:border-blue-300/20"
                >
                  <div className="flex items-start justify-between">
                    <p className="text-[9px] tracking-[0.18em] text-white/40">
                      {stat.label}
                    </p>
                    <Icon size={17} className="text-blue-300/70" />
                  </div>

                  <div className="mt-5 flex items-end justify-between gap-2">
                    <p className="text-3xl font-light">{stat.value}</p>
                    <p className="pb-1 text-[10px] text-white/35">
                      {stat.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </section>

          {/* JOURNEYS AND ACTIVITY */}
          <section className="mt-12 grid grid-cols-1 gap-7 xl:grid-cols-[1.2fr_0.8fr]">

            <div>
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-[9px] tracking-[0.25em] text-blue-300">
                    YOUR TRAVEL
                  </p>
                  <h2 className="mt-2 text-lg font-medium">
                    Upcoming journeys
                  </h2>
                </div>

                <Link href="/bookings" className="flex items-center gap-2 text-[10px] text-white/45 hover:text-blue-300">
                  VIEW ALL
                  <ArrowUpRight size={13} />
                </Link>
              </div>

              <div className="flex min-h-[230px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/[0.12] bg-[#0C131F] px-6 py-9 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-300/10 bg-blue-300/[0.06] text-blue-300">
                  <Plane size={23} strokeWidth={1.4} />
                </div>

                <h3 className="mt-5 text-sm font-medium">
                  No journeys planned yet
                </h3>

                <p className="mt-2 max-w-xs text-[11px] leading-6 text-white/40">
                  Your upcoming flights will appear here once you make a booking.
                </p>

                <Link
                  href="/flights"
                  className="mt-5 flex items-center gap-2 rounded-lg border border-blue-300/20 bg-blue-400/[0.08] px-5 py-3 text-[10px] tracking-wider text-blue-200 transition hover:bg-blue-400/15"
                >
                  <Plus size={14} />
                  PLAN A JOURNEY
                </Link>
              </div>
            </div>

            <div>
              <div className="mb-5">
                <p className="text-[9px] tracking-[0.25em] text-blue-300">
                  YOUR ACTIVITY
                </p>
                <h2 className="mt-2 text-lg font-medium">
                  Travel snapshot
                </h2>
              </div>

              <div className="flex min-h-[230px] flex-col justify-center rounded-2xl border border-white/[0.07] bg-[#0D1420] p-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-400/[0.08] text-blue-300">
                    <Compass size={19} />
                  </div>

                  <div>
                    <p className="text-xs font-medium">
                      Your travel journey starts here
                    </p>
                    <p className="mt-1 text-[10px] text-white/40">
                      Your activity will appear as you explore Sky-lane.
                    </p>
                  </div>
                </div>

                <div className="my-6 border-t border-white/[0.07]" />

                {[
                  ["Flights searched", "0"],
                  ["Destinations explored", "0"],
                  ["Bookings completed", "0"],
                ].map(([label, value]) => (
                  <div key={label}>
                    <div className="flex items-center justify-between py-3">
                      <span className="text-[11px] text-white/45">
                        {label}
                      </span>
                      <span className="text-xs text-white/70">
                        {value}
                      </span>
                    </div>
                    {label !== "Bookings completed" && (
                      <div className="border-t border-white/[0.06]" />
                    )}
                  </div>
                ))}
              </div>
            </div>

          </section>

          {/* DESTINATIONS */}
          <section className="mt-14" id="destinations">

            <div className="mb-6 flex items-end justify-between">
              <div>
                <p className="text-[9px] tracking-[0.25em] text-blue-300">
                  CURATED INSPIRATION
                </p>
                <h2 className="mt-2 text-xl font-medium">
                  Explore destinations
                </h2>
                <p className="mt-2 text-xs text-white/40">
                  A little inspiration for your next journey.
                </p>
              </div>

              <Link
                href="/destinations"
                className="hidden items-center gap-2 text-[10px] text-white/45 transition hover:text-blue-300 sm:flex"
              >
                EXPLORE ALL
                <ArrowUpRight size={13} />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {destinations.map((destination) => (
                <Link
                  href="/destinations"
                  key={destination.name}
                  className="group relative h-[220px] overflow-hidden rounded-xl border border-white/[0.07] bg-[#111A27]"
                >
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="text-[8px] tracking-[0.25em] text-blue-300">
                      {destination.tag}
                    </p>

                    <div className="mt-2 flex items-end justify-between">
                      <div>
                        <h3 className="text-xl font-medium">
                          {destination.name}
                        </h3>
                        <p className="mt-1 text-[10px] text-white/55">
                          {destination.country}
                        </p>
                      </div>

                      <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/10 transition group-hover:border-blue-300 group-hover:bg-blue-500">
                        <ArrowUpRight size={15} />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* FOOTER */}
          <footer className="mt-16 flex flex-col justify-between gap-4 border-t border-white/[0.07] py-7 sm:flex-row sm:items-center">
            <p className="text-[10px] tracking-wider text-white/30">
              © 2026 SKY-LANE. ALL RIGHTS RESERVED.
            </p>

            <div className="flex items-center gap-5 text-[10px] text-white/35">
              <Link href="/privacy" className="hover:text-white">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-white">
                Terms
              </Link>
              <Link href="/" className="hover:text-white">
                Website
              </Link>
            </div>
          </footer>

        </div>
      </div>
    </main>
  );
}
