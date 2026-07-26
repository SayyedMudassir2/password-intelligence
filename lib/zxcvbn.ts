import { ZxcvbnFactory, type ZxcvbnResult } from "@zxcvbn-ts/core";
import * as zxcvbnCommonPackage from "@zxcvbn-ts/language-common";

// 1. Initialize options object using common language components
const options = {
  dictionary: {
    ...zxcvbnCommonPackage.dictionary,
  },
  graphs: zxcvbnCommonPackage.adjacencyGraphs,
};

// 2. Instantiate the modern checker factory
const zxcvbn = new ZxcvbnFactory(options);

export interface ExtendedZxcvbnResult {
  score: number; // 0 (worst) to 4 (strongest)
  crackTimeDisplay: string; // Human-readable crack time (e.g. "3 hundred centuries")
  warning: string;
  suggestions: string[];
  rawResult: ZxcvbnResult;
}

/**
 * Evaluates password entropy and pattern matching synchronously.
 *
 * @param password Plaintext string to evaluate
 * @param userInputs Contextual data to check against (e.g. [email, username, name])
 */
export function analyzePassword(
  password: string,
  userInputs: string[] = [],
): ExtendedZxcvbnResult {
  // If the password field is completely empty
  if (!password) {
    return {
      score: 0,
      crackTimeDisplay: "0 seconds",
      warning: "",
      suggestions: [],
      rawResult: null as unknown as ZxcvbnResult,
    };
  }

  // Sanitize user inputs to prevent false matches on empty strings
  const sanitizedInputs = userInputs.filter((i) =>
    Boolean(i && i.trim().length > 0),
  );

  // 3. Call the modern `.check` method on the factory instance
  const result = zxcvbn.check(password, sanitizedInputs);

  // Safe type-fallback block to read the modern flat target string key
  // explicitly supporting both v3 and v4 key variances cleanly.
  const targetDisplayMap =
    (result as Record<string, any>).crackTimesDisplay || {};
  const crackTimeDisplayString =
    targetDisplayMap.offlineSlowHashing1e4PerSecond ||
    targetDisplayMap.offlineSlowHashing1e4Sec ||
    "less than a second";

  return {
    score: result.score,
    crackTimeDisplay: crackTimeDisplayString,
    warning: result.feedback?.warning || "",
    suggestions: result.feedback?.suggestions || [],
    rawResult: result,
  };
}
