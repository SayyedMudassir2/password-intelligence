/**
 * Hashes a plaintext string using SHA-1 via Web Crypto API.
 */
async function sha1(str: string): Promise<string> {
  const buffer = new TextEncoder().encode(str);
  const hashBuffer = await crypto.subtle.digest("SHA-1", buffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();
}

export interface PwnedResult {
  pwned: boolean;
  count: number;
}

/**
 * Checks if a password has been leaked using k-Anonymity via HIBP API.
 *
 * @param password The plaintext password to analyze.
 * @returns Object indicating if pwned and the frequency count.
 */
export async function checkPwnedPassword(
  password: string,
): Promise<PwnedResult> {
  if (!password) return { pwned: false, count: 0 };

  try {
    // 1. Hash the password using SHA-1 locally
    const hash = await sha1(password);

    // 2. Split hash into a 5-char prefix and 35-char suffix
    const prefix = hash.slice(0, 5);
    const suffix = hash.slice(5);

    // 3. Query HIBP API with only the prefix (k-Anonymity)
    const response = await fetch(
      `https://api.pwnedpasswords.com/range/${prefix}`,
      {
        // Optional: Request padding to prevent response size side-channel analysis
        headers: {
          "Add-Padding": "true",
        },
      },
    );

    if (!response.ok) {
      throw new Error(`HIBP API responded with status ${response.status}`);
    }

    const data = await response.text();

    // 4. Parse the response line-by-line (Format: "SUFFIX:COUNT")
    const lines = data.split("\n");
    for (const line of lines) {
      const [lineSuffix, countStr] = line.trim().split(":");
      if (lineSuffix === suffix) {
        return {
          pwned: true,
          count: parseInt(countStr, 10) || 0,
        };
      }
    }

    // Hash suffix not found in the prefix group
    return { pwned: false, count: 0 };
  } catch (error) {
    console.error("Error performing k-anonymity breach lookup:", error);
    // Fail gracefully: don't break the UX if the network request fails
    return { pwned: false, count: 0 };
  }
}
