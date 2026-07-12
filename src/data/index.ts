import type { ClassificationRule, Provider, TaskCategory } from "../core/types";
import chatgpt from "./providers/chatgpt.json";
import claude from "./providers/claude.json";
import gemini from "./providers/gemini.json";
import categoriesJson from "./categories.json";
import rulesJson from "./rules.json";

export const providers: Provider[] = [chatgpt, claude, gemini] as Provider[];
export const categories: TaskCategory[] = categoriesJson as TaskCategory[];
export const rules: ClassificationRule[] = rulesJson as ClassificationRule[];
