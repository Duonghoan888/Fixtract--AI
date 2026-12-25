const corsHeaders = (origin) => ({
  "Access-Control-Allow-Origin": origin,
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Vary": "Origin"
});

function json(data, status, origin) {
  return new Response(JSON.stringify(data), { status, headers: { ...corsHeaders(origin), "Content-Type": "application/json; charset=utf-8" } });
}

function extractText(response) {
  if (response.output_text) return response.output_text;
  const chunks = [];
  for (const item of response.output || []) {
    if (item.type === "message") {
      for (const part of item.content || []) if (part.type === "output_text" && part.text) chunks.push(part.text);
    }
  }
  return chunks.join("\n\n").trim();
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = (env.ALLOWED_ORIGIN || "").split(",").map(x => x.trim()).filter(Boolean);
    if (request.method === "OPTIONS") {
      if (allowed.length && !allowed.includes(origin)) return new Response("Forbidden", { status: 403 });
      return new Response(null, { status: 204, headers: corsHeaders(origin || "null") });
    }
    if (allowed.length && !allowed.includes(origin)) return json({ error: "Origin không được phép." }, 403, origin || "null");
    const url = new URL(request.url);
    if (request.method !== "POST" || url.pathname !== "/diagnose") return json({ error: "Không tìm thấy endpoint." }, 404, origin || "null");
    if (!env.OPENAI_API_KEY) return json({ error: "Máy chủ chưa cấu hình OPENAI_API_KEY." }, 503, origin || "null");
    try {
      const body = await request.json();
      const fields = ["device", "brand", "model", "errorCode", "symptoms", "measurements"];
      const details = fields.map(k => `${k}: ${String(body[k] || "Chưa cung cấp").slice(0, 3000)}`).join("\n");
      const citizenMode = body.audience === "citizen";
      const instructions = citizenMode ? `Bạn là trợ lý kỹ thuật gia đình FixTrack AI tại Việt Nam. Trả lời tiếng Việt phổ thông, dễ hiểu, ưu tiên thao tác người dùng có thể làm an toàn. Không hướng dẫn tháo vỏ, đo điện lưới, sửa bo mạch, xả môi chất lạnh hoặc can thiệp thiết bị nguy hiểm. Khi có nguy cơ điện giật, cháy, rò gas/nước, yêu cầu dừng sử dụng, ngắt nguồn nếu an toàn và gọi thợ có chuyên môn. Nêu rõ đây là đánh giá sơ bộ, không kết luận chắc chắn khi thiếu dữ liệu. Trình bày: hiện tượng có thể liên quan; 2-4 kiểm tra bên ngoài an toàn; dấu hiệu cần ngừng sử dụng; thông tin/model cần cung cấp. Không bịa thông số hoặc mã lỗi.` : `Bạn là trợ lý kỹ thuật điện lạnh và điện tử phục vụ thợ sửa chữa tại Việt Nam. Trả lời bằng tiếng Việt, rõ ràng, có cấu trúc.

Nguyên tắc bắt buộc:\n- Không khẳng định linh kiện hỏng nếu chưa có phép đo xác nhận. Phân biệt giả thuyết, dấu hiệu và kết luận.\n- Ưu tiên kiểm tra an toàn, nguồn cấp, giắc/dây, cơ khí, cảm biến, tải, mạch điều khiển theo trình tự hợp lý.\n- Không tự bịa thông số điện trở, điện áp, mã linh kiện hoặc sơ đồ theo model. Nếu thiếu service manual, nói rõ cần tra tài liệu đúng model.\n- Với điện lưới, tụ cao áp, inverter và môi chất lạnh, nêu cảnh báo an toàn thích hợp.\n- Đưa ra: (1) Tóm tắt hiện tượng; (2) 3-5 nguyên nhân theo mức ưu tiên và lý do; (3) từng bước kiểm tra kèm dụng cụ/điều kiện đo; (4) kết quả nào xác nhận hoặc loại trừ từng giả thuyết; (5) dữ liệu cần bổ sung.\n- Nếu ảnh mờ hoặc không đủ chi tiết, yêu cầu chụp lại; không đoán mã linh kiện.`;
      const content = [{ type: "input_text", text: `Thông tin ca sửa chữa:\n${details}\n\nHãy phân tích hướng kiểm tra thực tế.` }];
      if (typeof body.image === "string" && body.image.startsWith("data:image/")) {
        if (body.image.length > 7_000_000) return json({ error: "Ảnh sau nén vẫn quá lớn. Hãy chọn ảnh nhỏ hơn." }, 413, origin || "null");
        content.push({ type: "input_image", image_url: body.image, detail: "high" });
      }
      const apiResponse = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: { "Authorization": `Bearer ${env.OPENAI_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ model: env.OPENAI_MODEL || "gpt-6.3-astra", instructions, input: [{ role: "user", content }], store: false })
      });
      const result = await apiResponse.json();
      if (!apiResponse.ok) return json({ error: result.error?.message || `OpenAI API lỗi ${apiResponse.status}` }, 502, origin || "null");
      const analysis = extractText(result);
      if (!analysis) return json({ error: "AI không trả về nội dung văn bản." }, 502, origin || "null");
      return json({ analysis, model: result.model || env.OPENAI_MODEL || "configured-model" }, 200, origin || "null");
    } catch (error) {
      return json({ error: error.message || "Lỗi xử lý yêu cầu." }, 400, origin || "null");
    }
  }
};
