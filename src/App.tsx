import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Car, ShieldCheck, Banknote, Smartphone, ChevronRight, Apple, Play, MessageCircle, Send, Phone } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'driver'>('home');

  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-600 selection:text-white overflow-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-black/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <button onClick={() => setCurrentPage('home')} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center overflow-hidden ring-2 ring-purple-600/50">
              <img
                src="/logo.png"
                alt="KurdUber Logo"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                  if (fallback) fallback.style.display = 'flex';
                }}
              />
              <div className="w-full h-full bg-white flex items-center justify-center" style={{ display: 'none' }}>
                <span className="text-black font-bold text-xl">K</span>
              </div>
            </div>
            <span className="text-xl font-bold tracking-tight">KurdUber</span>
          </button>
          <div className="flex items-center gap-4 md:gap-6 text-sm font-medium text-white/70">
            <div className="hidden md:flex items-center gap-6">
              <button onClick={() => setCurrentPage('home')} className="hover:text-white transition-colors flex flex-col items-center">
                <span>Home</span>
                <span className="font-kurdish text-[10px] opacity-70" dir="rtl">سەرەکی</span>
              </button>
              {currentPage === 'home' && (
                <>
                  <a href="#features" className="hover:text-white transition-colors flex flex-col items-center">
                    <span>Features</span>
                    <span className="font-kurdish text-[10px] opacity-70" dir="rtl">تایبەتمەندییەکان</span>
                  </a>
                  <a href="#download" className="hover:text-white transition-colors flex flex-col items-center">
                    <span>Download</span>
                    <span className="font-kurdish text-[10px] opacity-70" dir="rtl">دابەزاندن</span>
                  </a>
                </>
              )}
            </div>
            <button
              onClick={() => setCurrentPage('driver')}
              className="px-4 py-2 md:px-5 md:py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors flex items-center gap-2"
            >
              <span className="hidden sm:inline">For Drivers</span>
              <span className="hidden sm:inline w-px h-4 bg-white/20"></span>
              <span className="font-kurdish" dir="rtl">بۆ شۆفێران</span>
            </button>
          </div>
        </div>
      </nav>

      {currentPage === 'home' ? (
        <main className="pt-32 pb-20">
          {/* Hero Section */}
          <section className="relative max-w-7xl mx-auto px-6 pt-10 lg:pt-20 flex flex-col lg:flex-row items-center gap-16">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />

            <div className="flex-1 text-center lg:text-left z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1]">
                  <span className="block text-white">Your City, Your Ride</span>
                  <span className="block mt-4 text-purple-500 font-kurdish" dir="rtl">شارەکەت، گەشتەکەت</span>
                </h1>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mt-8 text-lg md:text-xl text-white/60 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
              >
                KurdUber: Fast, safe, and reliable transport at your fingertips.
                <br />
                <span className="font-kurdish block mt-2" dir="rtl">
                  کوردئوبەر: گواستنەوەیەکی خێرا، سەلامەت و جێی متمانە لەبەر دەستت.
                </span>
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
              >
                <button className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-purple-600 hover:bg-purple-500 text-white font-medium transition-all shadow-[0_0_30px_rgba(147,51,234,0.3)] hover:shadow-[0_0_40px_rgba(147,51,234,0.5)]">
                  <Apple className="w-6 h-6" />
                  <div className="text-left">
                    <div className="text-[10px] uppercase tracking-wider opacity-80">Download on</div>
                    <div className="text-sm font-semibold leading-tight">App Store</div>
                  </div>
                </button>
                <button className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium transition-all">
                  <Play className="w-6 h-6" />
                  <div className="text-left">
                    <div className="text-[10px] uppercase tracking-wider opacity-80">Get it on</div>
                    <div className="text-sm font-semibold leading-tight">Google Play</div>
                  </div>
                </button>
              </motion.div>
            </div>

            {/* Visual Showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, x: 40 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="flex-1 relative z-10 w-full max-w-md mx-auto lg:max-w-none"
            >
              <div className="relative aspect-[9/16] max-h-[700px] mx-auto">
                {/* Phone Frame */}
                <div className="absolute inset-0 rounded-[3rem] border-[8px] border-zinc-900 bg-black overflow-hidden shadow-2xl ring-1 ring-white/10">
                  {/* Dynamic Island */}
                  <div className="absolute top-0 inset-x-0 h-7 flex justify-center z-20">
                    <div className="w-32 h-7 bg-black rounded-b-3xl"></div>
                  </div>

                  {/* App UI Mockup */}
                  <div className="absolute inset-0 bg-zinc-950 flex flex-col">
                    {/* Map Area */}
                    <div className="flex-1 relative bg-zinc-900 overflow-hidden">
                      {/* Fake Map Grid */}
                      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#9333EA 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

                      {/* Route Line */}
                      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <path d="M 20,80 Q 50,50 80,20" fill="none" stroke="#9333EA" strokeWidth="2" strokeDasharray="4 4" className="animate-[dash_20s_linear_infinite]" />
                      </svg>

                      {/* Car Marker */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-purple-600/20 rounded-full flex items-center justify-center animate-pulse">
                        <div className="w-4 h-4 bg-purple-500 rounded-full shadow-[0_0_15px_#9333EA]"></div>
                      </div>
                    </div>

                    {/* Bottom Sheet UI */}
                    <div className="h-64 bg-zinc-900 rounded-t-3xl p-6 border-t border-white/5 relative z-10 shadow-[0_-20px_40px_rgba(0,0,0,0.5)]">
                      <div className="w-12 h-1 bg-white/20 rounded-full mx-auto mb-6"></div>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-purple-500/30">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-purple-600/20 rounded-xl flex items-center justify-center">
                              <Car className="w-6 h-6 text-purple-400" />
                            </div>
                            <div>
                              <div className="font-semibold text-white">KurdUber X</div>
                              <div className="text-xs text-white/50">3 mins away</div>
                            </div>
                          </div>
                          <div className="font-bold text-lg text-white">IQD 4,000</div>
                        </div>
                        <button className="w-full py-4 bg-purple-600 rounded-xl font-semibold text-white shadow-[0_0_20px_rgba(147,51,234,0.4)]">
                          Confirm Ride
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* External Glow */}
                <div className="absolute -inset-4 bg-purple-600/20 rounded-[3.5rem] blur-2xl -z-10"></div>
              </div>
            </motion.div>
          </section>

          {/* Features Section */}
          <section id="features" className="max-w-7xl mx-auto px-6 mt-32">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold">
                <span className="block">Passenger-First Features</span>
                <span className="block mt-3 text-purple-500 font-kurdish text-2xl md:text-3xl" dir="rtl">تایبەتمەندییە سەرەکییەکان بۆ سەرنشین</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="p-8 rounded-3xl bg-zinc-900/50 border border-white/5 hover:border-purple-500/30 transition-colors group"
              >
                <div className="w-14 h-14 rounded-2xl bg-purple-600/10 flex items-center justify-center mb-6 group-hover:bg-purple-600/20 transition-colors">
                  <Smartphone className="w-7 h-7 text-purple-500" />
                </div>
                <h3 className="text-xl font-semibold mb-2">No More Waiting</h3>
                <p className="text-white/60 mb-4">Find a ride in seconds.</p>

                <div className="h-px w-full bg-white/5 my-4"></div>

                <h3 className="text-xl font-semibold font-kurdish mb-2 text-right" dir="rtl">کۆتایی بە چاوەڕوانی</h3>
                <p className="text-white/60 font-kurdish text-right" dir="rtl">لە چەند چرکەیەکدا ئۆتۆمبێل بدۆزەرەوە.</p>
              </motion.div>

              {/* Feature 2 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="p-8 rounded-3xl bg-zinc-900/50 border border-white/5 hover:border-purple-500/30 transition-colors group"
              >
                <div className="w-14 h-14 rounded-2xl bg-purple-600/10 flex items-center justify-center mb-6 group-hover:bg-purple-600/20 transition-colors">
                  <ShieldCheck className="w-7 h-7 text-purple-500" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Safety First</h3>
                <p className="text-white/60 mb-4">Verified drivers & real-time tracking.</p>

                <div className="h-px w-full bg-white/5 my-4"></div>

                <h3 className="text-xl font-semibold font-kurdish mb-2 text-right" dir="rtl">سەلامەتی لە پێشینەیە</h3>
                <p className="text-white/60 font-kurdish text-right" dir="rtl">شۆفێری ڕێپێدراو و چاودێریکردنی ڕاستەوخۆ.</p>
              </motion.div>

              {/* Feature 3 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="p-8 rounded-3xl bg-zinc-900/50 border border-white/5 hover:border-purple-500/30 transition-colors group"
              >
                <div className="w-14 h-14 rounded-2xl bg-purple-600/10 flex items-center justify-center mb-6 group-hover:bg-purple-600/20 transition-colors">
                  <Banknote className="w-7 h-7 text-purple-500" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Fair Pricing</h3>
                <p className="text-white/60 mb-4">Know your fare before you book.</p>

                <div className="h-px w-full bg-white/5 my-4"></div>

                <h3 className="text-xl font-semibold font-kurdish mb-2 text-right" dir="rtl">نرخی گونجاو</h3>
                <p className="text-white/60 font-kurdish text-right" dir="rtl">پێش داواکردن نرخەکە بزانە.</p>
              </motion.div>
            </div>
          </section>

          {/* Bottom CTA */}
          <section id="download" className="max-w-5xl mx-auto px-6 mt-32">
            <div className="relative rounded-[3rem] bg-zinc-900 border border-white/10 p-10 md:p-16 overflow-hidden text-center">
              <div className="absolute inset-0 bg-gradient-to-b from-purple-600/10 to-transparent pointer-events-none"></div>

              <h2 className="text-3xl md:text-5xl font-bold mb-6 relative z-10">
                Ready to ride?
                <span className="block mt-4 text-purple-400 font-kurdish" dir="rtl">ئامادەی بۆ گەشتەکەت؟</span>
              </h2>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 relative z-10">
                <button className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-purple-600 hover:bg-purple-500 text-white font-medium transition-all shadow-[0_0_20px_rgba(147,51,234,0.3)]">
                  <Apple className="w-6 h-6" />
                  <div className="text-left">
                    <div className="text-[10px] uppercase tracking-wider opacity-80">Download on</div>
                    <div className="text-sm font-semibold leading-tight">App Store</div>
                  </div>
                </button>
                <button className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-zinc-800 hover:bg-zinc-700 border border-white/10 text-white font-medium transition-all">
                  <Play className="w-6 h-6" />
                  <div className="text-left">
                    <div className="text-[10px] uppercase tracking-wider opacity-80">Get it on</div>
                    <div className="text-sm font-semibold leading-tight">Google Play</div>
                  </div>
                </button>
              </div>
            </div>
          </section>
        </main>
      ) : (
        <main className="pt-32 pb-20 min-h-[85vh] flex items-center justify-center">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-8 ring-4 ring-purple-600/30 overflow-hidden shadow-[0_0_30px_rgba(147,51,234,0.3)]">
                <img
                  src="/logo.png"
                  alt="KurdUber Logo"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                    if (fallback) fallback.style.display = 'flex';
                  }}
                />
                <div className="w-full h-full bg-white flex items-center justify-center" style={{ display: 'none' }}>
                  <span className="text-black font-bold text-4xl">K</span>
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
                Join the KurdUber Fleet
                <span className="block mt-4 text-purple-500 font-kurdish" dir="rtl">پەیوەندی بکە بە تیمی کوردئوبەر</span>
              </h1>
              <p className="text-white/60 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
                Ready to drive with us? Contact our support team via WhatsApp, Telegram, or Viber to get registered and start earning.
                <br />
                <span className="font-kurdish block mt-4" dir="rtl">
                  ئامادەی بۆ شۆفێری لەگەڵمان؟ پەیوەندی بە تیمی پاڵپشتییمانەوە بکە لە ڕێگەی واتسئەپ، تێلیگرام، یان ڤایبەر بۆ خۆتۆمارکردن و دەستکردن بە قازانج.
                </span>
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* WhatsApp */}
                <div className="group relative p-8 rounded-[2rem] bg-zinc-900/40 border border-[#25D366]/20 backdrop-blur-sm hover:border-[#25D366]/50 transition-all duration-500 hover:shadow-[0_0_40px_rgba(37,211,102,0.1)]">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#25D366]/5 rounded-full blur-3xl -z-10 group-hover:bg-[#25D366]/10 transition-colors"></div>
                  <div className="w-16 h-16 rounded-2xl bg-[#25D366]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                    <MessageCircle className="w-8 h-8 text-[#25D366]" />
                  </div>
                  <h3 className="text-2xl font-bold mb-6">WhatsApp</h3>
                  <div className="space-y-3">
                    <a
                      href="https://wa.me/9647709194459"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-3 w-full py-4 rounded-xl bg-[#25D366] hover:bg-[#22bf5b] text-white font-bold transition-all hover:shadow-[0_0_20px_rgba(37,211,102,0.4)] active:scale-95"
                    >
                      <span className="font-mono">0770 919 4459</span>
                    </a>
                    <a
                      href="https://wa.me/9647509194459"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-3 w-full py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-[#25D366]/30 text-white font-bold transition-all active:scale-95"
                    >
                      <span className="font-mono">0750 919 4459</span>
                    </a>
                  </div>
                </div>

                {/* Telegram */}
                <div className="group relative p-8 rounded-[2rem] bg-zinc-900/40 border border-[#229ED9]/20 backdrop-blur-sm hover:border-[#229ED9]/50 transition-all duration-500 hover:shadow-[0_0_40px_rgba(34,158,217,0.1)]">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#229ED9]/5 rounded-full blur-3xl -z-10 group-hover:bg-[#229ED9]/10 transition-colors"></div>
                  <div className="w-16 h-16 rounded-2xl bg-[#229ED9]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                    <Send className="w-8 h-8 text-[#229ED9]" />
                  </div>
                  <h3 className="text-2xl font-bold mb-6">Telegram</h3>
                  <div className="space-y-3">
                    <a
                      href="https://t.me/+9647709194459"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-3 w-full py-4 rounded-xl bg-[#229ED9] hover:bg-[#1f8fc4] text-white font-bold transition-all hover:shadow-[0_0_20px_rgba(34,158,217,0.4)] active:scale-95"
                    >
                      <span className="font-mono">0770 919 4459</span>
                    </a>
                    <a
                      href="https://t.me/+9647509194459"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-3 w-full py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-[#229ED9]/30 text-white font-bold transition-all active:scale-95"
                    >
                      <span className="font-mono">0750 919 4459</span>
                    </a>
                  </div>
                </div>

                {/* Viber */}
                <div className="group relative p-8 rounded-[2rem] bg-zinc-900/40 border border-[#7360F2]/20 backdrop-blur-sm hover:border-[#7360F2]/50 transition-all duration-500 hover:shadow-[0_0_40px_rgba(115,96,242,0.1)]">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#7360F2]/5 rounded-full blur-3xl -z-10 group-hover:bg-[#7360F2]/10 transition-colors"></div>
                  <div className="w-16 h-16 rounded-2xl bg-[#7360F2]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                    <Phone className="w-8 h-8 text-[#7360F2]" />
                  </div>
                  <h3 className="text-2xl font-bold mb-6">Viber</h3>
                  <div className="space-y-3">
                    <a
                      href="viber://chat?number=%2B9647709194459"
                      className="flex items-center justify-center gap-3 w-full py-4 rounded-xl bg-[#7360F2] hover:bg-[#6251d1] text-white font-bold transition-all hover:shadow-[0_0_20px_rgba(115,96,242,0.4)] active:scale-95"
                    >
                      <span className="font-mono">0770 919 4459</span>
                    </a>
                    <a
                      href="viber://chat?number=%2B9647509194459"
                      className="flex items-center justify-center gap-3 w-full py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-[#7360F2]/30 text-white font-bold transition-all active:scale-95"
                    >
                      <span className="font-mono">0750 919 4459</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </main>
      )}

      {/* Footer */}
      <footer className="border-t border-white/5 bg-black py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center overflow-hidden">
              <img
                src="/logo.png"
                alt="KurdUber Logo"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                  if (fallback) fallback.style.display = 'flex';
                }}
              />
              <div className="w-full h-full bg-white flex items-center justify-center" style={{ display: 'none' }}>
                <span className="text-black font-bold text-lg">K</span>
              </div>
            </div>
            <span className="font-semibold">KurdUber</span>
          </div>
          <div className="text-sm text-white/40 flex flex-col md:flex-row items-center gap-2 md:gap-6">
            <span>© 2026 KurdUber. All rights reserved.</span>
            <span className="font-kurdish" dir="rtl">هەموو مافێک پارێزراوە.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
