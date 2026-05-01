/**
 * Google Gemini AI Automation Agent
 * Powered by: grow83348-oss
 */

const API_KEY = "AIzaSyDroFwVS75T3s6Oz7eo5P3fl89o8-kWPeY";
const MODEL = "gemini-1.5-flash"; // দ্রুত এবং শক্তিশালী মডেল

async function runAutomationAgent(userInput) {
    console.log("🤖 এজেন্ট সক্রিয় হচ্ছে...");

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`;

    const data = {
        contents: [{
            parts: [{ text: `তুমি একজন অটোমেশন এক্সপার্ট। নিচের কাজটি করার জন্য সেরা লজিক বা কোড দাও: ${userInput}` }]
        }]
    };

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const result = await response.json();
        const aiResponse = result.candidates[0].content.parts[0].text;

        console.log("\n🚀 এজেন্টের উত্তর:");
        console.log(aiResponse);
        return aiResponse;

    } catch (error) {
        console.error("❌ সমস্যা হয়েছে:", error);
    }
}

// আপনার এজেন্টের কাজ এখানে লিখুন
runAutomationAgent("আমার একটি টেলিগ্রাম বট দরকার যা অটোমেটিক রিপ্লাই দেবে। কিভাবে করবো?");