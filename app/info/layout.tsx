import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "店舗情報",
  description:
    "土紋の店舗情報・アクセス。青森県弘前市大字代官町99、中央弘前駅より徒歩圏内。月〜土 17:30〜23:00。",
};

export default function InfoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
