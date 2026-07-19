import { Link } from 'react-router-dom';
import { ArrowRight, CalendarCheck2, Compass, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  { title: 'Create Events', description: 'Launch polished experiences in minutes with rich details and media.' },
  { title: 'Manage Events', description: 'Keep capacity, schedules, and attendee flows under control.' },
  { title: 'Register Easily', description: 'Guests can discover and book their next experience in a few clicks.' },
  { title: 'Track Insights', description: 'Use live dashboards and analytics to see momentum at a glance.' },
];

const testimonials = [
  { quote: 'The perfect blend of elegance and simplicity for our annual summit.', name: 'Mina R.' },
  { quote: 'Our team launched a high-converting event portal in record time.', name: 'Jared P.' },
];

export default function HomePage() {
  return (
    <div className="space-y-16">
      <section className="grid items-center gap-8 rounded-[32px] border border-slate-200 bg-gradient-to-br from-blue-600 via-blue-500 to-teal-500 p-8 text-white shadow-2xl lg:grid-cols-[1.2fr_0.8fr] lg:p-12">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm backdrop-blur">
            <Sparkles size={16} /> Premium event operations
          </div>
          <h1 className="max-w-2xl text-4xl font-semibold leading-tight sm:text-5xl">Host, manage, and grow unforgettable experiences.</h1>
          <p className="mt-4 max-w-xl text-lg text-blue-50">A modern event management experience for organizers, attendees, and teams who want elegant control without friction.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/events" className="rounded-full bg-white px-5 py-3 font-medium text-blue-700 transition hover:scale-[1.02]">Browse events</Link>
            <Link to="/register" className="rounded-full border border-white/40 px-5 py-3 font-medium text-white transition hover:bg-white/10">Create account</Link>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45 }} className="rounded-[28px] bg-white/10 p-6 backdrop-blur">
          <div className="rounded-[24px] bg-slate-950/70 p-6 text-slate-100">
            <div className="flex items-center justify-between text-sm text-slate-300">
              <span>Upcoming agenda</span>
              <span>Live</span>
            </div>
            <div className="mt-6 space-y-4">
              <div className="rounded-2xl border border-white/10 p-4">
                <p className="text-sm text-teal-300">Sep 20</p>
                <p className="mt-1 font-semibold">Future Forward Summit</p>
                <p className="mt-2 text-sm text-slate-400">Austin • 250 seats • 48 registered</p>
              </div>
              <div className="rounded-2xl border border-white/10 p-4">
                <p className="text-sm text-teal-300">Aug 15</p>
                <p className="mt-1 font-semibold">Design Systems Meetup</p>
                <p className="mt-2 text-sm text-slate-400">Seattle • 120 seats • 31 registered</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {features.map((feature) => (
          <div key={feature.title} className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 inline-flex rounded-2xl bg-blue-50 p-3 text-blue-600"><Compass size={18} /></div>
            <h3 className="text-lg font-semibold">{feature.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{feature.description}</p>
          </div>
        ))}
      </section>

      <section className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Popular events</p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-900">Discover what’s trending now</h2>
          </div>
          <Link to="/events" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600">See all <ArrowRight size={16} /></Link>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-[24px] border border-slate-200 p-5">
            <div className="flex items-center justify-between text-sm text-slate-500"><span>Technology</span><span>Sep 20</span></div>
            <h3 className="mt-3 text-xl font-semibold">Future Forward Summit</h3>
            <p className="mt-2 text-sm text-slate-600">An immersive gathering of product leaders navigating AI and growth.</p>
          </div>
          <div className="rounded-[24px] border border-slate-200 p-5">
            <div className="flex items-center justify-between text-sm text-slate-500"><span>Design</span><span>Aug 15</span></div>
            <h3 className="mt-3 text-xl font-semibold">Design Systems Meetup</h3>
            <p className="mt-2 text-sm text-slate-600">A practical hands-on workshop for building scalable internal design systems.</p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
        <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
          <h3 className="text-2xl font-semibold">What organizers love</h3>
          <div className="mt-6 space-y-4">
            {['Create polished experiences in minutes', 'Track live registrations and capacity', 'Keep attendees engaged with shared updates'].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                <CalendarCheck2 className="text-blue-600" size={18} />
                <span className="text-sm text-slate-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[32px] border border-slate-200 bg-slate-900 p-8 text-white shadow-sm">
          <h3 className="text-2xl font-semibold">Testimonials</h3>
          <div className="mt-6 space-y-4">
            {testimonials.map((item) => (
              <div key={item.name} className="rounded-[24px] border border-white/10 bg-white/10 p-4">
                <p className="text-sm text-slate-200">“{item.quote}”</p>
                <p className="mt-3 font-semibold text-teal-300">{item.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
