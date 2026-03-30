import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "お問い合わせ",
  description:
    "土紋へのご予約・お問い合わせ。お電話 0172-36-3059。1回転制のため予約推奨。",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
