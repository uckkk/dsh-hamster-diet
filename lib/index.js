import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "仓鼠饮食";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "hamster_diet",
    description: "仓鼠饮食：按参数返回小宠养护方案。",
    parameters: {"type":{"type":"string","description":"阶段（日常/幼鼠/孕期或哺乳/老年），默认日常"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const type = a.type || "日常";
  const rows = {
    "日常": { food: "仓鼠粮（谷物为主）", add: "每周2-3次蔬菜（胡萝卜/西兰花）", avoid: "洋葱/大蒜/巧克力/人食", tip: "水果少量（糖高），瓜子坚果限量" },
    "幼鼠": { food: "高蛋白幼鼠粮", add: "煮鸡蛋清/面包虫少量", avoid: "生蛋白/牛奶（乳糖不耐）", tip: "幼鼠4周断奶，8周成年" },
    "孕期/哺乳": { food: "增加蛋白质", add: "水煮鸡胸/面包虫/奶酪", avoid: "剧烈换粮（肠胃敏感）", tip: "孕鼠补充蛋白，笼子安静" },
    "老年": { food: "易嚼鼠粮（泡软）", add: "软蔬果（蒸南瓜）", avoid: "硬壳坚果", tip: "老仓鼠牙口差，食物泡软" },
  };
  const r = rows[type] || rows["日常"];
  return { output: { type, food: r.food, add: r.add, avoid: r.avoid, tip: r.tip, note: "仓鼠饮食铁律：鼠粮为主、零食限量、水要新鲜、勿喂人食（盐糖超标）。" } };
})(args),
  }));
}

export { apply, inject, name };
