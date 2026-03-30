"use client";

import Image from "next/image";
import RevealSection from "../components/RevealSection";

interface MenuItem {
  name: string;
  price?: string;
  desc?: string;
}

interface MenuCategory {
  title: string;
  titleEn: string;
  items: MenuItem[];
  image?: string;
}

const MENU_CATEGORIES: MenuCategory[] = [
  {
    title: "津軽郷土料理",
    titleEn: "TSUGARU LOCAL",
    image:
      "https://images.unsplash.com/photo-1579027989536-b7b1f875659b?w=640&h=640&fit=crop&q=80",
    items: [
      { name: "いがめんち", price: "", desc: "津軽名物。イカのゲソを叩いて野菜と合わせ、揚げ焼きにした郷土の味" },
      { name: "にしんの切り込み", price: "", desc: "にしんを麹と唐辛子で漬け込んだ津軽の伝統珍味" },
      { name: "たらたま", price: "", desc: "たらの白子を卵でとじた、冬の贅沢な一品" },
      { name: "けの汁", price: "", desc: "山菜や野菜をたっぷり使った津軽の精進料理" },
      { name: "貝焼き味噌", price: "", desc: "ホタテの貝殻を器に、味噌と卵で仕上げる青森の家庭料理" },
    ],
  },
  {
    title: "焼き物・一品",
    titleEn: "GRILLED & SIDES",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=640&h=640&fit=crop&q=80",
    items: [
      { name: "本日の焼き魚", price: "", desc: "その日の仕入れで変わる旬の焼き魚" },
      { name: "季節の煮物", price: "" },
      { name: "手作り豆腐", price: "" },
      { name: "漬物盛り合わせ", price: "" },
      { name: "おにぎり", price: "" },
    ],
  },
  {
    title: "地酒「豊盃」",
    titleEn: "HOUHAI SAKE",
    image:
      "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=640&h=640&fit=crop&q=80",
    items: [
      { name: "豊盃 純米大吟醸", price: "" },
      { name: "豊盃 純米吟醸", price: "" },
      { name: "豊盃 特別純米", price: "" },
      { name: "豊盃 季節限定酒", price: "", desc: "入荷状況により変わります" },
      { name: "その他 青森の地酒", price: "" },
    ],
  },
  {
    title: "飲み物",
    titleEn: "DRINKS",
    image:
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=640&h=640&fit=crop&q=80",
    items: [
      { name: "生ビール", price: "" },
      { name: "焼酎各種", price: "" },
      { name: "ハイボール", price: "" },
      { name: "サワー各種", price: "" },
      { name: "ソフトドリンク", price: "" },
    ],
  },
];

export default function MenuPage() {
  return (
    <main className="pt-24 pb-20">
      {/* Hero */}
      <section className="py-20 md:py-28 px-6 text-center">
        <p className="text-kin text-sm tracking-[0.3em] mb-4">MENU</p>
        <h1 className="font-mincho text-4xl md:text-5xl tracking-[0.25em]">
          お品書き
        </h1>
        <div className="noren-divider mt-10" />
        <p className="text-washi/40 text-sm mt-8 max-w-md mx-auto leading-relaxed">
          価格はお気軽にお尋ねください。仕入れや季節により内容が変わる場合がございます。
        </p>
      </section>

      {/* Menu Categories */}
      <section className="px-6 max-w-5xl mx-auto">
        {MENU_CATEGORIES.map((cat, catIndex) => (
          <RevealSection key={cat.title} className="mb-24 last:mb-0">
            <div
              className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-start ${
                catIndex % 2 === 1 ? "md:direction-rtl" : ""
              }`}
            >
              {/* Image */}
              {cat.image && (
                <div
                  className={`relative aspect-square overflow-hidden ${
                    catIndex % 2 === 1 ? "md:order-2" : ""
                  }`}
                >
                  <Image
                    src={cat.image}
                    alt={`${cat.title}イメージ`}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-kuro/40 to-transparent" />
                </div>
              )}

              {/* Items */}
              <div className={catIndex % 2 === 1 ? "md:order-1" : ""}>
                <p className="text-kin/60 text-xs tracking-[0.3em] mb-2">
                  {cat.titleEn}
                </p>
                <h2 className="font-mincho text-2xl md:text-3xl tracking-[0.2em] mb-8">
                  {cat.title}
                </h2>

                <div className="space-y-5">
                  {cat.items.map((item) => (
                    <div
                      key={item.name}
                      className="group border-b border-white/5 pb-4"
                    >
                      <div className="flex justify-between items-baseline">
                        <h3 className="text-base text-washi/80 group-hover:text-kin transition-colors duration-300">
                          {item.name}
                        </h3>
                        {item.price && (
                          <span className="text-sm text-washi/40 ml-4 shrink-0">
                            {item.price}
                          </span>
                        )}
                      </div>
                      {item.desc && (
                        <p className="text-xs text-washi/35 mt-1.5 leading-relaxed">
                          {item.desc}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {catIndex < MENU_CATEGORIES.length - 1 && (
              <div className="gold-line mt-20" />
            )}
          </RevealSection>
        ))}
      </section>
    </main>
  );
}
