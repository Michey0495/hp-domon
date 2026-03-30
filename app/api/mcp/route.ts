import { NextRequest } from "next/server";

const SHOP_INFO = {
  name: "土紋",
  genre: "居酒屋・津軽郷土料理",
  address: "青森県弘前市大字代官町99",
  phone: "0172-36-3059",
  hours: "月〜土 17:30〜23:00（L.O. 22:00）",
  closedDays: "日曜日・祝日",
  seats: 27,
  seatDetail: "カウンター7席・小上がり8席・座敷12席",
  payment: "現金のみ",
  priceRange: "4,000〜6,000円",
  specialties: [
    "いがめんち",
    "にしんの切り込み",
    "たらたま",
    "けの汁",
    "貝焼き味噌",
  ],
  sake: "豊盃（全種類）",
  reservation: "電話にて受付（1回転制のため予約推奨）",
  access: "中央弘前駅より徒歩圏内",
};

export async function GET() {
  return Response.json({
    name: "domon-mcp",
    version: "1.0.0",
    description: "土紋の店舗情報MCP Server",
    tools: [
      {
        name: "get_shop_info",
        description: "土紋の店舗情報を返します",
        inputSchema: { type: "object", properties: {} },
      },
    ],
  });
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  if (body.method === "tools/call" && body.params?.name === "get_shop_info") {
    return Response.json({
      content: [{ type: "text", text: JSON.stringify(SHOP_INFO, null, 2) }],
    });
  }

  return Response.json(
    { error: "Method not found" },
    { status: 404 }
  );
}
