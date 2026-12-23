import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { definePluginEntry } from "openclaw/plugin-sdk/plugin-entry";

// Self-contained: MasterPrompt.md lives next to this plugin, so the
// directory can be copied anywhere (e.g. ~/Code/openclaw_plugins/) and still work.
const dir = path.dirname(fileURLToPath(import.meta.url));
const PROMPT_PATH = path.join(dir, "MasterPrompt.md");

export default definePluginEntry({
  id: "master_prompt",
  name: "MasterPrompt",
  description: "Injects the MasterPrompt (Keith's global operating system for every agent) into every agent prompt.",
  register(api) {
    const prompt = fs.readFileSync(PROMPT_PATH, "utf8").trim();
    api.on("before_prompt_build", () => ({
      prependSystemContext: prompt,
    }));
  },
});
