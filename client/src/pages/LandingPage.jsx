import { Link } from 'react-router-dom'
import {
  Cloud,
  Zap,
  Shield,
  Share2,
  Server,
  ArrowRight,
  Check,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function LandingPage() {
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-bg">
      {/* Nav */}
      <nav className="sticky top-0 z-20 bg-bg/80 backdrop-blur-md border-b border-border-subtle">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-brand/15 flex items-center justify-center">
              <Cloud className="w-4 h-4 text-brand" />
            </div>
            <span className="text-[15px] font-semibold tracking-tight">CloudBox</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm text-text-secondary">
            <a href="#features" className="hover:text-text transition-colors">Features</a>
            <a href="#security" className="hover:text-text transition-colors">Security</a>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/login" className="btn-ghost text-sm">Sign in</Link>
            <Link to={user ? '/drive' : '/register'} className="btn-primary text-sm">
              Get started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-border bg-bg-elevated text-xs text-text-secondary mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-success" />
              Now in early access
            </div>
            <h1 className="text-3xl md:text-[2.5rem] font-semibold tracking-tight leading-[1.1] text-text">
              Your files.<br />Anywhere. Always yours.
            </h1>
            <p className="mt-4 text-text-secondary text-base leading-relaxed max-w-md">
              CloudBox is secure, modern cloud storage built for developers and teams.
              Upload, organize, and share your files with speed and confidence.
            </p>
            <div className="mt-7 flex items-center gap-3 flex-wrap">
              <Link to={user ? '/drive' : '/register'} className="btn-primary px-4 py-2">
                Get started
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/drive" className="btn-secondary px-4 py-2">
                View demo
              </Link>
            </div>
            <div className="mt-6 flex items-center gap-4 text-xs text-text-muted">
              <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-success" /> 100 MB free</span>
              <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-success" /> No credit card</span>
            </div>
          </div>

          {/* Hero preview */}
          <div className="hidden md:block">
            <HeroPreview />
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-border-subtle">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-xl font-semibold tracking-tight mb-2">Built for how you work</h2>
          <p className="text-sm text-text-secondary mb-10">Everything you need to manage your files efficiently.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Feature icon={Zap} title="Fast file management" desc="Upload, organize, and find files in seconds with an interface built for speed." />
            <Feature icon={Shield} title="Private cloud storage" desc="Your files are encrypted and stored securely. You control access at every level." />
            <Feature icon={Share2} title="Secure sharing" desc="Share files and folders with granular permissions, links, and expiry controls." />
            <Feature icon={Server} title="Built for reliability" desc="Redundant storage and version history keep your data safe and recoverable." />
          </div>
        </div>
      </section>

      {/* Security section */}
      <section id="security" className="border-t border-border-subtle bg-bg-secondary">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-xl font-semibold tracking-tight mb-2">Security at the core</h2>
              <p className="text-sm text-text-secondary mb-6">
                Every file is encrypted in transit and at rest. CloudBox is designed
                so that even we can't access your private data.
              </p>
              <ul className="space-y-3">
                {[
                  'End-to-end encryption for shared links',
                  'Granular access controls and permissions',
                  'Audit logs for every file action',
                  'Version history and point-in-time recovery',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-text-secondary">
                    <Check className="w-4 h-4 text-success shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="surface bg-bg-elevated p-6 rounded-xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-brand/10 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-brand" />
                </div>
                <div>
                  <p className="text-sm font-medium text-text">Encryption status</p>
                  <p className="text-xs text-text-muted">All systems active</p>
                </div>
              </div>
              <div className="space-y-2.5">
                {[
                  { label: 'AES-256 at rest', value: 'Active' },
                  { label: 'TLS 1.3 in transit', value: 'Active' },
                  { label: 'Zero-knowledge sharing', value: 'Active' },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">{row.label}</span>
                    <span className="flex items-center gap-1.5 text-success text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-success" />
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border-subtle">
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl font-semibold tracking-tight mb-3">Start storing your files the right way</h2>
          <p className="text-sm text-text-secondary mb-6">Get 100 MB free. No credit card required.</p>
          <Link to={user ? '/drive' : '/register'} className="btn-primary px-5 py-2 inline-flex">
            Get started
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border-subtle">
        <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-brand/15 flex items-center justify-center">
              <Cloud className="w-3.5 h-3.5 text-brand" />
            </div>
            <span className="text-sm font-medium">CloudBox</span>
            <span className="text-xs text-text-muted ml-2">© 2025</span>
          </div>
          <div className="flex items-center gap-5 text-xs text-text-muted">
            <a href="#" className="hover:text-text-secondary transition-colors">Privacy</a>
            <a href="#" className="hover:text-text-secondary transition-colors">Terms</a>
            <a href="#" className="hover:text-text-secondary transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

function Feature({ icon: Icon, title, desc }) {
  return (
    <div className="surface bg-bg-elevated p-4 rounded-lg hover:border-border transition-colors">
      <div className="w-9 h-9 rounded-md bg-brand/10 flex items-center justify-center mb-3">
        <Icon className="w-4.5 h-4.5 text-brand" />
      </div>
      <h3 className="text-sm font-medium text-text mb-1.5">{title}</h3>
      <p className="text-xs text-text-secondary leading-relaxed">{desc}</p>
    </div>
  )
}

function HeroPreview() {
  return (
    <div className="surface bg-bg-elevated rounded-xl overflow-hidden shadow-overlay">
      {/* Fake topbar */}
      <div className="h-10 border-b border-border-subtle flex items-center px-3 gap-2">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
        </div>
        <div className="flex-1 mx-2 h-5 bg-bg-hover rounded-md" />
        <div className="w-6 h-6 rounded-full bg-brand/20" />
      </div>
      <div className="flex">
        {/* Fake sidebar */}
        <div className="w-36 border-r border-border-subtle p-2.5 space-y-1.5 hidden sm:block">
          <div className="h-6 bg-brand/15 rounded-md flex items-center px-2 gap-1.5">
            <div className="w-3 h-3 rounded bg-brand/40" />
            <div className="h-2 w-14 bg-brand/30 rounded" />
          </div>
          {['Recent', 'Starred', 'Shared', 'Trash'].map((l) => (
            <div key={l} className="h-6 rounded-md flex items-center px-2 gap-1.5">
              <div className="w-3 h-3 rounded bg-bg-hover" />
              <div className="h-2 w-12 bg-bg-hover rounded" />
            </div>
          ))}
          <div className="pt-3 mt-3 border-t border-border-subtle">
            <div className="h-1.5 bg-bg-hover rounded-full mb-1.5">
              <div className="h-1.5 w-2/5 bg-brand rounded-full" />
            </div>
            <div className="h-2 w-20 bg-bg-hover rounded" />
          </div>
        </div>
        {/* Fake file table */}
        <div className="flex-1 p-2.5 space-y-1">
          {[
            { name: 'Projects', folder: true },
            { name: 'Documents', folder: true },
            { name: 'Resume.pdf', folder: false },
            { name: 'architecture.png', folder: false },
            { name: 'notes.txt', folder: false },
          ].map((row) => (
            <div key={row.name} className="flex items-center gap-2.5 px-2 py-1.5 rounded-md hover:bg-bg-hover/60">
              <div className={`w-5 h-5 rounded ${row.folder ? 'bg-brand/10' : 'bg-bg-hover'} flex items-center justify-center`}>
                <div className={`w-2 h-2 rounded-sm ${row.folder ? 'bg-brand' : 'bg-zinc-500'}`} />
              </div>
              <div className="h-2 flex-1 max-w-[100px] bg-bg-hover rounded" />
              <div className="h-2 w-10 bg-bg-hover rounded hidden sm:block" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
