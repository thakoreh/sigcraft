'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [target]);
  return <>{count.toLocaleString()}{suffix}</>;
}

const testimonials = [
  { name: 'Alex Rivera', role: 'Startup Founder', text: 'SigCraft saved me hours. My team now has consistent, professional signatures across all our emails. The templates are gorgeous.', avatar: '👨‍💼' },
  { name: 'Emily Chen', role: 'Marketing Director', text: 'We switched from Wisestamp and haven\'t looked back. The one-click Gmail copy is a game changer. So much faster.', avatar: '👩‍💻' },
  { name: 'Marcus Johnson', role: 'Freelance Designer', text: 'I love how simple it is. No signup, no credit card — just build and copy. My clients always ask how I made my signature.', avatar: '👨‍🎨' },
  { name: 'Priya Sharma', role: 'Product Manager', text: 'The dark mode support and responsive design made this the clear winner. Plus the free tier is actually useful, not just a teaser.', avatar: '👩‍🔬' },
  { name: 'David Park', role: 'Sales Lead', text: 'Our email response rate went up 15% after we added professional signatures with SigCraft. Small change, big impact.', avatar: '👨‍💼' },
  { name: 'Sarah Williams', role: 'Consultant', text: 'I manage signatures for 50+ consultants. SigCraft Pro is worth every penny. Bulk generation saves me so much time.', avatar: '👩‍💼' },
];

const faqs = [
  { q: 'Is SigCraft really free?', a: 'Yes! Our free plan gives you 4 professional templates, full customization, and unlimited signature generation. No credit card required, no signup needed.' },
  { q: 'How do I add my signature to Gmail?', a: 'Click "Copy for Gmail" to copy as rich text, then go to Gmail Settings → See all settings → Signature → Paste. It takes about 30 seconds.' },
  { q: 'Does it work with Outlook, Apple Mail, and other clients?', a: 'Absolutely. We generate table-based HTML that\'s compatible with all major email clients including Gmail, Outlook, Apple Mail, Yahoo Mail, and Thunderbird.' },
  { q: 'What\'s included in Pro?', a: 'Pro unlocks 8 premium templates (Creative, Bold, Elegant, Startup), plus extra fields like department, address, and bio. One-time payment of $19 — no recurring charges.' },
  { q: 'Can I use my company logo?', a: 'Yes! Just paste your logo URL in the Photo URL field. We recommend a square image (at least 200x200px) for the best results.' },
  { q: 'Do you store my data?', a: 'No. SigCraft runs entirely in your browser. Your information never leaves your device. There\'s no server, no database, no tracking.' },
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Nav */}
      <nav className="border-b border-gray-100 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-sm">S</div>
            <span className="font-bold text-lg text-gray-900 dark:text-white">SigCraft</span>
          </div>
          <div className="hidden sm:flex items-center gap-6">
            <a href="#features" className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">Pricing</a>
            <a href="#faq" className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">FAQ</a>
            <Link
              href="/editor"
              className="bg-indigo-600 text-white text-sm font-medium px-5 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Create Signature Free
            </Link>
          </div>
          <Link
            href="/editor"
            className="sm:hidden bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-bg-light opacity-60" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24 pb-20 sm:pb-32 text-center">
          <div className="animate-slide-up">
            <div className="inline-flex items-center gap-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              12,000+ professionals already use SigCraft
            </div>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 dark:text-white tracking-tight leading-tight">
              Professional Email<br />
              <span className="gradient-text">Signatures in Seconds</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Create stunning email signatures for Gmail, Outlook, Apple Mail and more. No signup, no credit card. Just build, copy, and paste.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/editor"
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold px-8 py-4 rounded-xl text-lg hover:opacity-90 transition-opacity shadow-lg shadow-indigo-500/25"
              >
                Create Your Signature — Free
              </Link>
              <span className="text-sm text-gray-500 dark:text-gray-400">No signup required</span>
            </div>
            <div className="mt-12 flex justify-center gap-8 sm:gap-12 text-gray-500 dark:text-gray-400">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900 dark:text-white"><AnimatedCounter target={12000} suffix="+" /></div>
                <div className="text-sm">Users</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900 dark:text-white"><AnimatedCounter target={8} /></div>
                <div className="text-sm">Templates</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900 dark:text-white"><AnimatedCounter target={50} suffix="K+" /></div>
                <div className="text-sm">Signatures Created</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Email Preview Mock */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 -mt-8 mb-20">
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-800 overflow-hidden">
          <div className="bg-gray-50 dark:bg-gray-800 px-6 py-3 flex items-center gap-3 border-b border-gray-200 dark:border-gray-700">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <div className="flex-1 text-center text-sm text-gray-500 dark:text-gray-400">New Message — Gmail</div>
          </div>
          <div className="p-6 sm:p-8">
            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-4">
              <span className="font-medium text-gray-700 dark:text-gray-300">To:</span> client@company.com
            </div>
            <div className="border-t border-gray-100 dark:border-gray-800 pt-4">
              <div className="text-gray-700 dark:text-gray-300 text-sm mb-6">
                Hi there,<br /><br />
                Following up on our call yesterday. I&apos;ve attached the proposal for your review. Let me know if you have any questions!<br /><br />
                Best regards,
              </div>
              <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                <table cellPadding="0" cellSpacing="0" border={0} style={{ fontFamily: 'Arial, sans-serif', fontSize: '13px', color: '#333', maxWidth: '500px' }}>
                  <tbody>
                    <tr>
                      <td style={{ verticalAlign: 'top', paddingTop: '4px' }}>
                        <div style={{ fontSize: '17px', fontWeight: 'bold', color: '#111', marginBottom: '2px' }}>Sarah Chen</div>
                        <div style={{ color: '#6366f1', fontWeight: 600, marginBottom: '4px' }}>Senior Product Designer at Nexus Digital</div>
                        <div style={{ borderTop: '2px solid #6366f1', paddingTop: '6px', marginTop: '4px' }}>
                          <div style={{ marginBottom: '2px' }}>✉ sarah@nexusdigital.io</div>
                          <div style={{ marginBottom: '2px' }}>📱 +1 (415) 555-0192</div>
                          <div>🌐 nexusdigital.io</div>
                        </div>
                        <div style={{ marginTop: '8px', display: 'flex', gap: '6px' }}>
                          <span style={{ display: 'inline-block', width: '20px', height: '20px', lineHeight: '20px', textAlign: 'center', background: '#6366f1', color: '#fff', borderRadius: '3px', fontSize: '10px', fontWeight: 'bold' }}>in</span>
                          <span style={{ display: 'inline-block', width: '20px', height: '20px', lineHeight: '20px', textAlign: 'center', background: '#6366f1', color: '#fff', borderRadius: '3px', fontSize: '10px', fontWeight: 'bold' }}>𝕏</span>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">Everything you need</h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">Professional signatures without the complexity</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: '⚡', title: 'Instant Preview', desc: 'See your signature update in real-time as you type. No waiting, no refreshing.' },
              { icon: '📧', title: 'Gmail, Outlook & More', desc: 'One-click copy optimized for Gmail, Outlook, Apple Mail, and every major email client.' },
              { icon: '🎨', title: '8 Pro Templates', desc: 'From Classic to Creative to Bold — find the perfect style for your personal brand.' },
              { icon: '🔗', title: 'Social Links', desc: 'Add LinkedIn, Twitter, GitHub, Instagram, and more with stylish icon badges.' },
              { icon: '🔒', title: '100% Private', desc: 'Everything runs in your browser. Your data never leaves your device. No servers, no tracking.' },
              { icon: '📱', title: 'Mobile Responsive', desc: 'Build your signature on any device. Works perfectly on phones, tablets, and desktops.' },
              { icon: '🌐', title: 'Custom Colors & Fonts', desc: 'Match your brand with custom colors, font sizes, and professional font families.' },
              { icon: '📸', title: 'Photo Support', desc: 'Add your headshot or company logo for a polished, personal touch.' },
              { icon: '⬇️', title: 'Export Anywhere', desc: 'Download as HTML, copy plain text, or use the Gmail rich text paste — your choice.' },
            ].map((feature, i) => (
              <div key={i} className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 hover:shadow-lg transition-shadow">
                <div className="text-3xl mb-4">{feature.icon}</div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why SigCraft */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">Why switch from Wisestamp?</h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">We built what they wouldn&apos;t</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              { bad: 'Wisestamp requires signup', good: 'SigCraft works instantly — no account needed' },
              { bad: 'Free tier has Wisestamp branding', good: 'Our free tier is completely clean, no watermarks' },
              { bad: 'Recurring monthly charges ($6-8/mo)', good: 'One-time $19 Pro upgrade, no subscription ever' },
              { bad: 'Limited free template selection', good: '4 free templates + 4 premium, all fully customizable' },
              { bad: 'Your data stored on their servers', good: '100% client-side, zero data collection' },
              { bad: 'Clunky, outdated editor UI', good: 'Modern, responsive editor with live preview' },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50">
                <div className="shrink-0 mt-1">
                  <div className="w-6 h-6 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-red-500 text-xs">✕</div>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 line-through">{item.bad}</p>
                  <div className="flex items-start gap-2 mt-1">
                    <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-500 text-xs shrink-0 mt-0.5">✓</div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{item.good}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">Loved by professionals</h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">Join thousands who upgraded their email game</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-lg">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900 dark:text-white text-sm">{t.name}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{t.role}</div>
                  </div>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                <div className="mt-3 flex gap-0.5">
                  {[1,2,3,4,5].map(s => (
                    <span key={s} className="text-amber-400 text-sm">★</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">Simple, honest pricing</h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">Free to start. One-time upgrade. No surprises.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {/* Free */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-8">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Free</h3>
              <div className="mt-4 mb-6">
                <span className="text-4xl font-extrabold text-gray-900 dark:text-white">$0</span>
                <span className="text-gray-500 dark:text-gray-400 ml-1">forever</span>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  '4 professional templates',
                  'Unlimited signature generation',
                  'All social media links',
                  'Custom colors & fonts',
                  'Photo/logo support',
                  'HTML + plain text export',
                  'Gmail rich text copy',
                  'No watermark or branding',
                  'No signup required',
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <span className="text-green-500 mt-0.5">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="/editor"
                className="block w-full text-center py-3 px-6 rounded-xl font-semibold text-sm border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                Start Free — No Signup
              </Link>
            </div>

            {/* Pro */}
            <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-8 text-white relative overflow-hidden shadow-xl shadow-indigo-500/20">
              <div className="absolute top-4 right-4 bg-amber-400 text-amber-900 text-xs font-bold px-3 py-1 rounded-full">POPULAR</div>
              <h3 className="text-lg font-bold">Pro</h3>
              <div className="mt-4 mb-6">
                <span className="text-4xl font-extrabold">$19</span>
                <span className="text-indigo-200 ml-1">one-time</span>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  'Everything in Free, plus:',
                  '8 premium templates',
                  'Creative, Bold, Elegant, Startup',
                  'Department & address fields',
                  'Custom bio/tagline',
                  'Priority support',
                  'Future template updates',
                  'No recurring charges',
                  'Commercial use license',
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-indigo-100">
                    <span className="text-amber-300 mt-0.5">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="https://buy.stripe.com/your-checkout-link"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center py-3 px-6 rounded-xl font-semibold text-sm bg-white text-indigo-700 hover:bg-indigo-50 transition-colors"
              >
                Upgrade to Pro — $19 One-Time
              </a>
              <p className="text-xs text-indigo-200 mt-3 text-center">30-day money-back guarantee</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left"
                >
                  <span className="font-medium text-gray-900 dark:text-white text-sm pr-4">{faq.q}</span>
                  <span className={`text-gray-400 transition-transform shrink-0 ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-4 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">Ready to look professional?</h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
            Create your email signature in under 60 seconds. Free, no signup, no credit card.
          </p>
          <div className="mt-8">
            <Link
              href="/editor"
              className="inline-block bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold px-10 py-4 rounded-xl text-lg hover:opacity-90 transition-opacity shadow-lg shadow-indigo-500/25"
            >
              Create Your Signature Now
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 dark:border-gray-800 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-indigo-600 flex items-center justify-center text-white font-bold text-xs">S</div>
            <span className="font-semibold text-gray-900 dark:text-white text-sm">SigCraft</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-gray-500 dark:text-gray-400">
            <a href="mailto:hello@sigcraft.app" className="hover:text-gray-700 dark:hover:text-gray-200">Contact</a>
            <a href="/editor" className="hover:text-gray-700 dark:hover:text-gray-200">Editor</a>
            <span>© 2025 SigCraft</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
