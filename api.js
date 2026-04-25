/**
 * Build Engine — API Module (Step 6)
 *
 * Handles communication between the extension and the
 * backend server. Features request deduplication, timeout,
 * and descriptive error messages.
 */

const BuildEngineAPI = (() => {
  const BASE_URL = "http://localhost:3111";
  const TIMEOUT_MS = 30000; // 30 second timeout

  let requestInProgress = false;

  /**
   * Send a prompt to the backend for AI improvement.
   */
  async function improve(prompt) {
    if (requestInProgress) {
      throw new Error("A request is already in progress. Please wait.");
    }

    requestInProgress = true;
    BuildEngine.log("Sending prompt to backend");

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

    try {
      const response = await fetch(`${BASE_URL}/improve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: prompt.trim() }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const message = errorData.error || `Server returned ${response.status}`;
        throw new Error(message);
      }

      const data = await response.json();

      if (!data.improvedPrompt) {
        throw new Error("Server returned an empty response");
      }

      BuildEngine.log("Improved prompt received");
      return data;

    } catch (error) {
      clearTimeout(timeoutId);

      // Provide user-friendly error messages
      if (error.name === "AbortError") {
        throw new Error("Request timed out. The server may be slow or unavailable.");
      }
      if (error.message === "Failed to fetch") {
        throw new Error("Cannot reach the server. Make sure the backend is running on localhost:3111.");
      }
      throw error;

    } finally {
      requestInProgress = false;
    }
  }

  async function healthCheck() {
    try {
      const response = await fetch(`${BASE_URL}/health`, { method: "GET" });
      return response.ok;
    } catch {
      return false;
    }
  }

  function isBusy() {
    return requestInProgress;
  }

  return { improve, healthCheck, isBusy };
})();
