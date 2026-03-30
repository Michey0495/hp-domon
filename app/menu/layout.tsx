import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "お品書き",
  description:
    "土紋のお品書き。いがめんち、にしんの切り込み、たらたまなど津軽郷土料理と、弘前の銘酒「豊盃」全種類。",
};

export default function MenuLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
