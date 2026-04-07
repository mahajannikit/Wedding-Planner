import { get } from "lodash";
import { MESSAGES } from "../lib/messages.constant";

export const resolveMessage = (path, variables = {}) => {
  let message = get(MESSAGES, path, path); // Fallback to the path if not found

  // Handle variable replacement, pluralization, and conditionals here
  Object.entries(variables).forEach(([varName, varValue]) => {
    // Simple pluralization example (could be expanded or externalized)
    if (varName.endsWith("Count") && typeof varValue === "number") {
      const singular = varName.replace("Count", "");
      const plural = `${singular}s`; // Simple rule, might need localization
      message = message.replace(
        `{${singular}}`,
        varValue === 1 ? singular : plural
      );
    } else {
      message = message.replace(`{${varName}}`, varValue);
    }

    // Conditional example
    if (varName === "condition" && typeof varValue === "boolean") {
      message = varValue
        ? message.replace("{ifCondition}", "Yes")
        : message.replace("{ifCondition}", "No");
    }
  });

  return message;
};
