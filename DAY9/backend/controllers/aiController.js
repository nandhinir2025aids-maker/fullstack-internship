
import ai from "../config/gemini.js";

export const chatWithAI = async (req, res) => {
  try {
    const { message } = req.body;

    // Validate user message
    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid message.",
      });
    }

    if (message.length > 10000) {
      return res.status(400).json({
        success: false,
        message: "Message must be under 10000 characters.",
      });
    }

    // Send message to Gemini
    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: message.trim(),
    });

    return res.status(200).json({
      success: true,
      reply: response.text,
    });

  } catch (error) {
    console.error("========== GEMINI ERROR ==========");
    console.error("Status:", error.status);
    console.error("Message:", error.message);
    console.error("Details:", error.errorDetails);
    console.error("==================================");

    return res.status(500).json({
        success: false,
        message: "Gemini API request failed. Please try again."
    });
  }
};
