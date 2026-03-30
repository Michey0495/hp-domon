"use client";

import Image from "next/image";
import Link from "next/link";
import RevealSection from "./components/RevealSection";

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1920&h=1080&fit=crop&q=80"
          alt="料理イメージ"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-kuro via-transparent to-transparent" />

        <div className="relative z-10 text-center px-6">
          <p className="animate-hero-subtitle text-kin text-sm tracking-[0.3em] mb-6">
            津軽郷土料理と地酒の店
          </p>
          <h1 className="animate-hero-title font-mincho text-6xl md:text-8xl tracking-[0.3em] text-washi mb-8">
            土紋
          </h1>
          <p className="animate-hero-tagline text-washi/60 text-base md:text-lg tracking-[0.15em] max-w-lg mx-auto leading-relaxed">
            弘前の路地裏で、津軽の味と豊盃を
          </p>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 animate-shimmer">
          <span className="text-xs text-washi/30 tracking-[0.2em]">SCROLL</span>
          <div className="w-px h-10 bg-gradient-to-b from-kin/50 to-transparent" />
        </div>
      </section>

      {/* Concept */}
      <section className="py-28 md:py-40 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <RevealSection>
            <div className="noren-divider mb-12" />
          </RevealSection>

          <RevealSection delay={1}>
            <h2 className="font-mincho text-2xl md:text-4xl tracking-[0.2em] leading-relaxed mb-10">
              津軽の土に根ざした<br />味を紡ぐ
            </h2>
          </RevealSection>

          <RevealSection delay={2}>
            <p className="text-base md:text-lg text-washi/60 leading-[2] max-w-2xl mx-auto">
              いがめんち、にしんの切り込み、たらたま――。
              この土地に生まれ、この土地で受け継がれてきた味がある。
              年配のご夫婦が二人三脚で営む小さな居酒屋で、
              弘前の銘酒「豊盃」とともに、津軽の夜をお過ごしください。
            </p>
          </RevealSection>

          <RevealSection delay={3}>
            <div className="noren-divider mt-12" />
          </RevealSection>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 md:py-32 px-6 bg-sumi/50">
        <div className="max-w-5xl mx-auto">
          <RevealSection>
            <p className="text-center text-kin text-sm tracking-[0.3em] mb-4">FEATURES</p>
            <h2 className="text-center font-mincho text-2xl md:text-3xl tracking-[0.2em] mb-16">
              土紋のこだわり
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "津軽郷土料理",
                desc: "いがめんち、にしんの切り込み、たらたまなど、この土地ならではの味わいを丁寧にお作りしています。",
              },
              {
                title: "豊盃 全種類",
                desc: "弘前の誇る銘酒「豊盃」を全種類取り揃え。季節限定や特別醸造酒も入荷次第ご用意します。",
              },
              {
                title: "27席の温もり",
                desc: "カウンター7席、小上がり8席、座敷12席。ご夫婦の温かいもてなしが、旅の疲れを癒します。",
              },
            ].map((item, i) => (
              <RevealSection key={item.title} delay={(i + 1) as 1 | 2 | 3}>
                <div className="bg-white/5 border border-white/10 p-8 transition-all duration-300 hover:bg-white/[0.07] hover:border-kin/20">
                  <h3 className="font-mincho text-xl tracking-[0.15em] text-kin mb-4">
                    {item.title}
                  </h3>
                  <p className="text-sm text-washi/60 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Hours & Access Summary */}
      <section className="py-28 md:py-40 px-6">
        <div className="max-w-4xl mx-auto">
          <RevealSection>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <div>
                <p className="text-kin text-sm tracking-[0.3em] mb-4">HOURS</p>
                <h3 className="font-mincho text-2xl tracking-[0.15em] mb-6">
                  営業時間
                </h3>
                <div className="space-y-3 text-washi/60">
                  <p className="text-base">月〜土 17:30〜23:00</p>
                  <p className="text-sm text-washi/40">（L.O. 22:00）</p>
                  <p className="text-base mt-4">
                    定休日: <span className="text-aka-bright">日曜日・祝日</span>
                  </p>
                </div>
              </div>

              <div>
                <p className="text-kin text-sm tracking-[0.3em] mb-4">ACCESS</p>
                <h3 className="font-mincho text-2xl tracking-[0.15em] mb-6">
                  アクセス
                </h3>
                <div className="space-y-3 text-washi/60">
                  <p className="text-base">青森県弘前市大字代官町99</p>
                  <p className="text-sm text-washi/40">中央弘前駅より徒歩圏内</p>
                  <a
                    href="tel:0172-36-3059"
                    className="inline-block mt-4 text-lg text-aka-bright hover:text-kin transition-colors duration-300 cursor-pointer"
                  >
                    0172-36-3059
                  </a>
                </div>
              </div>
            </div>
          </RevealSection>

          <RevealSection delay={2}>
            <div className="flex flex-col sm:flex-row gap-4 mt-16 justify-center">
              <Link
                href="/menu"
                className="inline-block px-10 py-4 border border-kin/40 text-kin text-sm tracking-[0.2em] hover:bg-kin/10 transition-all duration-300 text-center cursor-pointer"
              >
                お品書きを見る
              </Link>
              <Link
                href="/info"
                className="inline-block px-10 py-4 border border-white/10 text-washi/60 text-sm tracking-[0.2em] hover:border-kin/30 hover:text-kin transition-all duration-300 text-center cursor-pointer"
              >
                店舗情報
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>
    </main>
  );
}
