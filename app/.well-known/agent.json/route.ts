export async function GET() {
  const agentCard = {
    name: "土紋 HP",
    description:
      "青森県弘前市の居酒屋「土紋」のホームページ。津軽郷土料理と地酒「豊盃」の情報を提供。",
    url: "https://hp-domon.vercel.app",
    provider: {
      organization: "EZOAI",
      url: "https://ezoai.jp",
    },
    capabilities: {
      streaming: false,
      pushNotifications: false,
    },
    skills: [
      {
        id: "shop-info",
        name: "店舗情報取得",
        description: "土紋の営業時間、住所、座席数、メニュー情報を返します",
      },
    ],
  };

  return Response.json(agentCard);
}
