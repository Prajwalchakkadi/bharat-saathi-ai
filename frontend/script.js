const micButton = document.getElementById("micButton");
const sendButton = document.getElementById("sendButton");
const userInput = document.getElementById("userInput");
const responseBox = document.getElementById("response");
const statusText = document.getElementById("status");
const languageSelect = document.getElementById("language");

const languages = {
  "en-IN": "en-IN",
  "kn-IN": "kn-IN",
  "hi-IN": "hi-IN"
};

let activeService = "general";

function shortLanguage() {
  return getLanguage().slice(0, 2);
}

const serviceReplies = {
  student: {
    en: "Welcome to Student Saathi! I can help with study plans, learning topics, exam preparation and educational guidance.",
    kn: "ವಿದ್ಯಾರ್ಥಿ ಸಾಥಿಗೆ ಸ್ವಾಗತ! ಓದು, ಪರೀಕ್ಷಾ ತಯಾರಿ ಮತ್ತು ಕಲಿಕೆಯಲ್ಲಿ ನಾನು ಸಹಾಯ ಮಾಡಬಹುದು.",
    hi: "स्टूडेंट साथी में आपका स्वागत है! मैं पढ़ाई, परीक्षा की तैयारी और सीखने में मदद कर सकता हूँ।"
  },
  bank: {
    en: "Welcome to Bank Saathi! I can explain basic banking concepts, UPI safety and digital banking steps. Never share your PIN or OTP.",
    kn: "ಬ್ಯಾಂಕ್ ಸಾಥಿಗೆ ಸ್ವಾಗತ! ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು UPI ಸುರಕ್ಷತೆಯ ಬಗ್ಗೆ ತಿಳಿಸಬಹುದು. ನಿಮ್ಮ PIN ಅಥವಾ OTP ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",
    hi: "बैंक साथी में आपका स्वागत है! मैं बैंकिंग और UPI सुरक्षा समझा सकता हूँ। अपना PIN या OTP किसी से साझा न करें।"
  },
  drishti: {
    en: "Welcome to Drishti Saathi! I can guide you with accessible information and reading support. Document reading will be added to the prototype.",
    kn: "ದೃಷ್ಟಿ ಸಾಥಿಗೆ ಸ್ವಾಗತ! ಸುಲಭವಾಗಿ ಮಾಹಿತಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುತ್ತೇನೆ. ದಾಖಲೆ ಓದುವ ವೈಶಿಷ್ಟ್ಯವನ್ನು ಮುಂದಿನ ಹಂತದಲ್ಲಿ ಸೇರಿಸಲಾಗುತ್ತದೆ.",
    hi: "दृष्टि साथी में आपका स्वागत है! मैं जानकारी समझने और पढ़ने में सहायता कर सकता हूँ। दस्तावेज़ पढ़ने की सुविधा आगे जोड़ी जाएगी।"
  },
  shopping: {
    en: "Welcome to Shopping Saathi! I can help you compare products, understand prices and shop more safely.",
    kn: "ಶಾಪಿಂಗ್ ಸಾಥಿಗೆ ಸ್ವಾಗತ! ಉತ್ಪನ್ನಗಳು ಮತ್ತು ಬೆಲೆಗಳನ್ನು ಹೋಲಿಸಲು ಸಹಾಯ ಮಾಡಬಹುದು.",
    hi: "शॉपिंग साथी में आपका स्वागत है! मैं उत्पादों और कीमतों की तुलना करने में मदद कर सकता हूँ।"
  },
  story: {
    en: "Welcome to Story Saathi! Ask me for a short story, a moral story or a bedtime story.",
    kn: "ಸ್ಟೋರಿ ಸಾಥಿಗೆ ಸ್ವಾಗತ! ಕಥೆ ಅಥವಾ ನೀತಿ ಕಥೆ ಕೇಳಿ.",
    hi: "स्टोरी साथी में आपका स्वागत है! आप कहानी या नैतिक कहानी सुन सकते हैं।"
  },
  health: {
    en: "Welcome to Health Saathi! I can share general health information. I cannot diagnose illnesses or replace a medical professional.",
    kn: "ಹೆಲ್ತ್ ಸಾಥಿಗೆ ಸ್ವಾಗತ! ಸಾಮಾನ್ಯ ಆರೋಗ್ಯ ಮಾಹಿತಿಯನ್ನು ನೀಡಬಹುದು. ವೈದ್ಯರ ಸಲಹೆಗೆ ಇದು ಪರ್ಯಾಯವಲ್ಲ.",
    hi: "हेल्थ साथी में आपका स्वागत है! मैं सामान्य स्वास्थ्य जानकारी दे सकता हूँ। यह डॉक्टर की सलाह का विकल्प नहीं है।"
  },
  janseva: {
    en: "Welcome to Jan Seva Saathi! I can guide you towards information about public services and government schemes. Always verify details on official portals.",
    kn: "ಜನಸೇವಾ ಸಾಥಿಗೆ ಸ್ವಾಗತ! ಸರ್ಕಾರಿ ಸೇವೆಗಳು ಮತ್ತು ಯೋಜನೆಗಳ ಬಗ್ಗೆ ಮಾಹಿತಿ ಹುಡುಕಲು ಸಹಾಯ ಮಾಡಬಹುದು. ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.",
    hi: "जन सेवा साथी में आपका स्वागत है! मैं सरकारी सेवाओं और योजनाओं की जानकारी खोजने में मदद कर सकता हूँ। आधिकारिक पोर्टल पर पुष्टि करें।"
  },
  family: {
    en: "Welcome to Family Saathi! I can help with everyday questions, reminders and useful family information.",
    kn: "ಕುಟುಂಬ ಸಾಥಿಗೆ ಸ್ವಾಗತ! ದೈನಂದಿನ ಪ್ರಶ್ನೆಗಳು ಮತ್ತು ಕುಟುಂಬದ ಮಾಹಿತಿಯಲ್ಲಿ ಸಹಾಯ ಮಾಡಬಹುದು.",
    hi: "फैमिली साथी में आपका स्वागत है! मैं रोज़मर्रा के सवालों और परिवार की उपयोगी जानकारी में मदद कर सकता हूँ।"
  }
};

const keywords = {
  student: ["student", "study", "exam", "homework", "college", "ಪರೀಕ್ಷೆ", "ಓದು", "ವಿದ್ಯಾರ್ಥಿ", "पढ़ाई", "परीक्षा", "छात्र"],
  bank: ["bank", "upi", "payment", "atm", "ಬ್ಯಾಂಕ್", "ಹಣ", "ಪಾವತಿ", "बैंक", "पैसे", "भुगतान"],
  drishti: ["read", "blind", "document", "accessibility", "ಓದಿ", "ದಾಖಲೆ", "दस्तावेज़", "पढ़ो"],
  shopping: ["shopping", "buy", "price", "product", "ಖರೀದಿ", "ಬೆಲೆ", "खरीदारी", "कीमत"],
  story: ["story", "stories", "ಕಥೆ", "ಕತೆ", "कहानी"],
  health: ["health", "doctor", "medicine", "ಆರೋಗ್ಯ", "ವೈದ್ಯ", "ಆರೋಗ್ಯ", "स्वास्थ्य", "डॉक्टर", "दवा"],
  janseva: ["government", "scheme", "service", "ಯೋಜನೆ", "ಸರ್ಕಾರ", "ಸೇವೆ", "सरकार", "योजना"],
  family: ["family", "reminder", "ಕುಟುಂಬ", "ನೆನಪಿಸಿ", "परिवार", "याद दिलाओ"]
};

function getLanguage() {
  return languageSelect.value;
}

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = languages[getLanguage()] || "en-IN";
  window.speechSynthesis.speak(utterance);
}

function cleanResponse(text) {
  return String(text ?? "")
    .replace(/\r\n/g, "\n")
    .replace(/^\s*[-*_]{3,}\s*$/gm, "")
    .replace(/^#{1,6}\s*/gm, "")
    .replace(/^\s*\*\s+/gm, "• ")
    .replace(/\*\*(.*?)\*\*/gs, "$1")
    .replace(/__(.*?)__/gs, "$1")
    .replace(/(?<!\*)\*(?!\s)([^*\n]+?)\*(?!\*)/g, "$1")
    .replace(/(?<!_)_([^_\n]+?)_(?!_)/g, "$1")
    .replace(/\*{2,}/g, "")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function createShortNotesImage(text) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  const W = 1080;
  const left = 76;
  const contentWidth = 928;
  const right = left + contentWidth;

  canvas.width = W;

  const source = String(text || "")
    .replace(/\$\$/g, "")
    .replace(/\$/g, "")
    .replace(/\\\[/g, "")
    .replace(/\\\]/g, "")
    .replace(/\\\(/g, "")
    .replace(/\\\)/g, "")
    .replace(/\\times/g, "×")
    .replace(/\\div/g, "÷")
    .replace(/\\neq/g, "≠")
    .replace(/\\leq/g, "≤")
    .replace(/\\geq/g, "≥")
    .replace(/\\pm/g, "±")
    .replace(/\\sqrt\{([^}]+)\}/g, "√($1)")
    .replace(/\\pi/g, "π")
    .replace(/\\infty/g, "∞")
    .replace(/\\alpha/g, "α")
    .replace(/\\beta/g, "β")
    .replace(/\\theta/g, "θ")
    .replace(/\\Delta/g, "Δ")
    .replace(/\\cdot/g, "·")
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "($1)/($2)")
    .replace(/\\text\{([^}]+)\}/g, "$1")
    .replace(/\\begin\{[^}]+\}|\\end\{[^}]+\}/g, "")
    .replace(/\\\\/g, " ")
    .replace(/[{}]/g, "")
    .trim();

  const paragraphs = source.split("\n").map(line => line.trim()).filter(Boolean);
  const title = (paragraphs.shift() || "Your Quick Revision Notes")
    .replace(/^[#*\d.)\s]+/, "")
    .slice(0, 65);

  const sections = [];
  let current = { heading: "IMPORTANT POINTS", items: [] };

  paragraphs.forEach(line => {
    const isHeading =
      (/^(step|chapter|section|conclusion|definition|example|formula|important|key points|remember|summary|advantages|disadvantages|applications|properties|working|solution|answer)\b/i.test(line) &&
       line.length < 100) ||
      (/^\d+[.)]\s/.test(line) && line.length < 95);

    if (isHeading) {
      if (current.items.length) sections.push(current);
      current = {
        heading: line.replace(/^[#*\s]+/, "").replace(/\*\*/g, ""),
        items: []
      };
    } else {
      current.items.push(line.replace(/^[•*+\-]\s*/, ""));
    }
  });

  if (current.items.length) sections.push(current);
  if (!sections.length) {
    sections.push({ heading: "IMPORTANT POINTS", items: ["Review the explanation above."] });
  }

  function wrap(text, font, maxWidth) {
    ctx.font = font;
    const words = String(text).split(/\s+/);
    const result = [];
    let line = "";

    words.forEach(word => {
      let test = line ? line + " " + word : word;
      if (ctx.measureText(test).width > maxWidth && line) {
        result.push(line);
        line = word;
      } else {
        line = test;
      }
    });

    if (line) result.push(line);
    return result;
  }

  const layout = [];
  let totalHeight = 340;

  sections.forEach(section => {
    const items = [];
    section.items.forEach(item => {
      const formula = /[=≠≤≥√∫∑π∞]|\\frac|\\begin/.test(item);
      const bullet = /^[•*-]/.test(item);
      const lines = wrap(item, formula ? "bold 29px Arial" : "27px Arial", 820);
      items.push({ lines, formula, bullet });
      totalHeight += lines.length * 43 + (formula ? 28 : 13);
    });

    layout.push({
      heading: section.heading,
      items
    });
    totalHeight += 105;
  });

  canvas.height = Math.max(900, totalHeight + 150);

  const gradient = ctx.createLinearGradient(0, 0, W, canvas.height);
  gradient.addColorStop(0, "#ecfdf5");
  gradient.addColorStop(1, "#ffffff");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, W, canvas.height);

  // Decorative header
  ctx.fillStyle = "#064e3b";
  ctx.fillRect(0, 0, W, 250);

  ctx.fillStyle = "#10b981";
  ctx.beginPath();
  ctx.arc(970, 65, 100, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#d1fae5";
  ctx.font = "bold 25px Arial";
  ctx.fillText("BHARAT SAATHI AI", left, 62);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 49px Arial";
  const titleLines = wrap(title, "bold 49px Arial", 850);
  titleLines.slice(0, 2).forEach((line, i) => {
    ctx.fillText(line, left, 135 + i * 57);
  });

  ctx.fillStyle = "#a7f3d0";
  ctx.font = "23px Arial";
  ctx.fillText("SMART STUDY NOTES  •  QUICK REVISION", left, 215);

  let y = 295;
  let sectionNumber = 0;

  layout.forEach(section => {
    sectionNumber++;

    // Section heading
    ctx.fillStyle = "#d1fae5";
    ctx.beginPath();
    ctx.roundRect(left, y, contentWidth, 66, 15);
    ctx.fill();

    ctx.fillStyle = "#047857";
    ctx.font = "bold 27px Arial";
    ctx.fillText(String(sectionNumber).padStart(2, "0"), left + 20, y + 42);

    ctx.fillStyle = "#10251f";
    const heading = wrap(section.heading, "bold 27px Arial", 790);
    ctx.fillText(heading[0] || "KEY NOTES", left + 85, y + 42);
    y += 88;

    section.items.forEach(item => {
      const boxHeight = item.lines.length * 43 + 28;

      if (item.formula) {
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#6ee7b7";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(left + 10, y, contentWidth - 20, boxHeight, 13);
        ctx.fill();
        ctx.stroke();
      }

      ctx.fillStyle = item.formula ? "#047857" : "#10b981";
      if (!item.formula) {
        ctx.beginPath();
        ctx.arc(left + 25, y + 27, 6, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = item.formula ? "#047857" : "#263c35";
      ctx.font = item.formula ? "bold 29px Arial" : "27px Arial";

      item.lines.forEach((line, i) => {
        ctx.fillText(line, left + (item.formula ? 30 : 48), y + 40 + i * 43);
      });

      y += boxHeight + (item.formula ? 15 : 7);
    });

    y += 18;
  });

  // Footer
  ctx.fillStyle = "#064e3b";
  ctx.fillRect(0, canvas.height - 105, W, 105);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 25px Arial";
  ctx.fillText("ಭಾರತ ಸಾಥಿ AI", left, canvas.height - 58);

  ctx.fillStyle = "#a7f3d0";
  ctx.font = "21px Arial";
  ctx.fillText("India Speaks. AI Understands.  •  Learn Better. Revise Smarter.", left, canvas.height - 25);

  return canvas.toDataURL("image/png");
}

function addShortNotesCard(text) {
  const section = document.createElement("div");
  section.className = "short-notes-card";

  const heading = document.createElement("h3");
  heading.textContent = "📝 Your Short Notes Image";
  section.appendChild(heading);

  const preview = document.createElement("img");
  preview.className = "short-notes-preview";
  preview.alt = "Generated Bharat Saathi AI short notes";
  preview.src = createShortNotesImage(text);
  section.appendChild(preview);

  const download = document.createElement("a");
  download.href = preview.src;
  download.download = "Bharat-Saathi-Short-Notes.png";
  download.className = "short-notes-download";
  download.textContent = "⬇ Download Notes PNG";
  section.appendChild(download);

  const share = document.createElement("button");
  share.type = "button";
  share.textContent = "Share Notes";
  share.addEventListener("click", async () => {
    try {
      const blob = await (await fetch(preview.src)).blob();
      const file = new File([blob], "Bharat-Saathi-Notes.png", {
        type: "image/png"
      });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: "Bharat Saathi Notes" });
      } else {
        download.click();
      }
    } catch (error) {
      console.error("Notes sharing failed:", error);
    }
  });
  section.appendChild(share);

  responseBox.appendChild(section);
}

function showResponse(text, images = [], userMessage = '') {
  const cleanText = cleanResponse(text);
  responseBox.replaceChildren();

  const answer = document.createElement("div");
  answer.className = "answer-text";
  answer.textContent = cleanText;
  responseBox.appendChild(answer);

  if (window.MathJax && window.MathJax.typesetPromise) {
    window.MathJax.typesetPromise([answer]).catch(error => {
      console.error("MathJax rendering error:", error);
    });
  }

  if (/\b(notes?|summaries|revision notes)\b/i.test(userMessage)) {
    addShortNotesCard(cleanText);
  }

  if (Array.isArray(images) && images.length) {
    const gallery = document.createElement("div");
    gallery.className = "answer-photo-gallery";

    const heading = document.createElement("h3");
    heading.textContent = "📷 Related Photos";
    gallery.appendChild(heading);

    images.forEach(photo => {
      if (
        !photo ||
        typeof photo.url !== "string" ||
        !(photo.url.startsWith("https://upload.wikimedia.org/") || photo.url.startsWith("https://thumb.wikimedia.org/")) ||
        typeof photo.source !== "string" ||
        !photo.source.startsWith("https://commons.wikimedia.org/")
      ) return;

      const card = document.createElement("div");
      card.className = "answer-photo-card";

      const image = document.createElement("img");
      image.src = photo.url;
      image.alt = photo.title || "Related photo";
      image.loading = "lazy";
      card.appendChild(image);

      const title = document.createElement("p");
      title.textContent = photo.title || "Wikimedia Commons photo";
      card.appendChild(title);

      const credit = document.createElement("small");
      credit.textContent = "Author: " + (photo.artist || "See source") +
        " · Licence: " + (photo.license || "See source");
      card.appendChild(credit);

      const link = document.createElement("a");
      link.href = photo.source;
      link.textContent = "View original and licence";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      card.appendChild(link);

      gallery.appendChild(card);
    });

    if (gallery.querySelector(".answer-photo-card")) {
      responseBox.appendChild(gallery);
    }
  }

  responseBox.style.display = "block";
  speak(cleanText);
}


// Bharat Saathi AI: Local Chat History
const CHAT_HISTORY_KEY = "bharat_saathi_chat_history";

function getChatHistory() {
  try {
    return JSON.parse(localStorage.getItem(CHAT_HISTORY_KEY) || "[]");
  } catch {
    return [];
  }
}

function renderChatHistory() {
  const list = document.getElementById("historyList");
  if (!list) return;

  list.replaceChildren();
  const history = getChatHistory();

  if (!history.length) {
    const empty = document.createElement("p");
    empty.textContent = "Your conversations will appear here.";
    list.appendChild(empty);
    return;
  }

  history.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "history-item";

    const question = document.createElement("p");
    question.textContent = "You: " + cleanResponse(item.question);

    const answer = document.createElement("p");
    answer.textContent = "Bharat Saathi AI: " + cleanResponse(item.answer);

    const date = document.createElement("small");
    date.textContent = new Date(item.time).toLocaleString();

    const view = document.createElement("button");
    view.type = "button";
    view.textContent = "View conversation";
    view.addEventListener("click", () => {
      showResponse("You: " + cleanResponse(item.question) + "\n\nBharat Saathi AI: " + cleanResponse(item.answer));
    });

    card.append(question, answer, date, view);
    list.appendChild(card);
  });
}

function saveChatHistory(question, answer, service) {
  try {
    const history = getChatHistory();
    history.unshift({
      question,
      answer: String(answer),
      service,
      time: new Date().toISOString()
    });

    localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(history.slice(0, 100)));
    renderChatHistory();
  } catch (error) {
    console.error("Could not save chat history:", error);
  }
}

const clearHistoryButton = document.getElementById("clearHistory");

if (clearHistoryButton) {
  clearHistoryButton.addEventListener("click", () => {
    if (confirm("Are you sure you want to clear all chat history?")) {
      localStorage.removeItem(CHAT_HISTORY_KEY);
      renderChatHistory();
    }
  });
}

renderChatHistory();

function detectService(message) {
  const lower = message.toLowerCase();
  for (const [service, words] of Object.entries(keywords)) {
    if (words.some(word => lower.includes(word))) return service;
  }
  return null;
}


// Shared attachment support for all Bharat Saathi services
let sharedAttachmentFile = null;

const attachmentButton = document.getElementById("attachmentButton");
const attachmentMenu = document.getElementById("attachmentMenu");
const chooseAttachment = document.getElementById("chooseAttachment");
const captureAttachment = document.getElementById("captureAttachment");
const sharedAttachmentInput = document.getElementById("sharedAttachmentInput");
const sharedCameraInput = document.getElementById("sharedCameraInput");
const attachmentStatus = document.getElementById("attachmentStatus");

function selectSharedAttachment(file) {
  if (!file) return;

  const allowedTypes = [
    "image/jpeg", "image/png", "image/webp", "application/pdf"
  ];

  if (!allowedTypes.includes(file.type)) {
    attachmentStatus.textContent = "Please select a JPG, PNG, WebP or PDF file.";
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    attachmentStatus.textContent = "File is too large. Maximum size is 5 MB.";
    return;
  }

  sharedAttachmentFile = file;
  attachmentStatus.textContent = "📎 " + file.name + " ready to send. Tap Send or a service action.";
}

function fileToGeminiImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      const result = String(reader.result || "");
      const base64Data = result.split(",")[1];

      if (!base64Data) {
        reject(new Error("Could not read the selected file."));
        return;
      }

      resolve({
        mimeType: file.type,
        data: base64Data
      });
    };

    reader.onerror = () => reject(new Error("Could not read the selected file."));
    reader.readAsDataURL(file);
  });
}

if (attachmentButton && attachmentMenu) {
  attachmentButton.addEventListener("click", () => {
    attachmentMenu.hidden = !attachmentMenu.hidden;
  });
}

if (chooseAttachment && sharedAttachmentInput) {
  chooseAttachment.addEventListener("click", () => {
    attachmentMenu.hidden = true;
    sharedAttachmentInput.click();
  });
}

if (captureAttachment && sharedCameraInput) {
  captureAttachment.addEventListener("click", () => {
    attachmentMenu.hidden = true;
    sharedCameraInput.click();
  });
}

if (sharedAttachmentInput) {
  sharedAttachmentInput.addEventListener("change", () => {
    selectSharedAttachment(sharedAttachmentInput.files[0]);
    sharedAttachmentInput.value = "";
  });
}

if (sharedCameraInput) {
  sharedCameraInput.addEventListener("change", () => {
    selectSharedAttachment(sharedCameraInput.files[0]);
    sharedCameraInput.value = "";
  });
}

async function handleMessage(message, selectedService = "general", image = null) {
  const cleanMessage = message.trim();

  if (!cleanMessage) {
    statusText.textContent = "Please enter or speak something.";
    return;
  }

  setOrbState("processing");
  statusText.textContent = "ಭಾರತ ಸಾಥಿ AI is thinking...";

  try {
    const requestBody = {
      message: cleanMessage,
      language: getLanguage(),
      service: selectedService
    };

    if (image) {
      requestBody.image = image;
    } else if (sharedAttachmentFile) {
      requestBody.image = await fileToGeminiImage(sharedAttachmentFile);
    }

    const API_BASE_URL = window.BHARAT_SAATHI_API_URL ||
      "https://bharat-saathi-ai.onrender.com";

    const result = await fetch(`${API_BASE_URL}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(requestBody)
    });

    const data = await result.json();

    if (!result.ok) {
      throw new Error(
      data.details
        ? `${data.error || "Backend request failed"}: ${data.details}`
        : (data.error || "Backend request failed")
    );
    }

    showResponse(data.reply, data.images || [], cleanMessage);
    if (!image && sharedAttachmentFile) {
      sharedAttachmentFile = null;
      attachmentStatus.textContent = "Attachment sent successfully.";
    }
    saveChatHistory(cleanMessage, data.reply, selectedService);
    statusText.textContent = "Response received from backend";

  } catch (error) {
    console.error("Backend connection error:", error);
    showResponse("DEBUG ERROR: " + String(error.message || error).slice(0, 500));
    statusText.textContent = "Debugging backend connection";
    return;

    if (image) {
      showResponse("Image analysis failed: " + String(error.message || error).slice(0, 500));
    } else {
      const service = detectService(cleanMessage);
      const lang = shortLanguage();

      if (service) {
        showResponse(serviceReplies[service][lang]);
      } else {
        const fallback = {
          en: "I could not connect to the AI backend. Please check that the server is running.",
          kn: "AI ಬ್ಯಾಕೆಂಡ್‌ಗೆ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಸರ್ವರ್ ಚಾಲನೆಯಲ್ಲಿದೆಯೇ ಪರಿಶೀಲಿಸಿ.",
          hi: "AI बैकएंड से कनेक्ट नहीं हो पाया। कृपया सर्वर चालू है या नहीं जाँचें।"
        };
        showResponse(fallback[lang]);
      }
    }

    statusText.textContent = "Using local demo response";
  } finally {
    setOrbState("idle");
  }
}

sendButton.addEventListener("click", () => {
  handleMessage(userInput.value);
});

userInput.addEventListener("keydown", event => {
  if (event.key === "Enter") handleMessage(userInput.value);
});

document.querySelectorAll("[data-service]").forEach(card => {
  card.addEventListener("click", () => {
    const service = card.dataset.service.toLowerCase().replace(/\s+/g, "");
    const lang = shortLanguage();

    activeService = service;

    ["studentPanel", "bankPanel", "shoppingPanel", "drishtiPanel", "familyPanel", "healthPanel", "storyPanel"].forEach(id => {
      const panel = document.getElementById(id);
      if (panel) panel.hidden = true;
    });

    if (service === "student") {
      const bankPanel = document.getElementById("bankPanel");
      if (bankPanel) bankPanel.hidden = true;

      const panel = document.getElementById("studentPanel");
      if (panel) {
        panel.hidden = false;
        panel.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      showResponse(serviceReplies.student[lang]);
      statusText.textContent = "Student Saathi is ready";
      return;
    }

    if (service === "bank") {
      const studentPanel = document.getElementById("studentPanel");
      const bankPanel = document.getElementById("bankPanel");

      if (studentPanel) studentPanel.hidden = true;
      if (bankPanel) {
        bankPanel.hidden = false;
        bankPanel.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      showResponse(serviceReplies.bank[lang]);
      statusText.textContent = "Bank Saathi is ready";
      return;
    }

    if (["shopping", "drishti", "family", "health", "story"].includes(service)) {
      const panelIds = {
        shopping: "shoppingPanel",
        drishti: "drishtiPanel",
        family: "familyPanel",
        health: "healthPanel",
        story: "storyPanel"
      };

      const panel = document.getElementById(panelIds[service]);

      if (panel) {
        panel.hidden = false;
        panel.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      const welcome = serviceReplies[service];
      if (welcome && welcome[lang]) {
        showResponse(welcome[lang]);
      }

      const serviceNames = {
        shopping: "Shopping",
        drishti: "Drishti",
        family: "Family",
        health: "Health",
        story: "Story"
      };

      statusText.textContent = serviceNames[service] + " Saathi is ready";
      return;
    }

    if (serviceReplies[service]) {
      showResponse(serviceReplies[service][lang]);
      statusText.textContent = "Opened " + card.textContent.trim();
    }
  });
});


// Three-dot services menu
const servicesMenuButton = document.getElementById("servicesMenuButton");
const servicesMenu = document.getElementById("servicesMenu");
const historyMenuButton = document.getElementById("historyMenuButton");
const historyNavButton = document.getElementById("historyNavButton");

function closeServicesMenu() {
  if (servicesMenu) servicesMenu.hidden = true;
  if (servicesMenuButton) servicesMenuButton.setAttribute("aria-expanded", "false");
}

if (servicesMenuButton && servicesMenu) {
  servicesMenuButton.addEventListener("click", () => {
    servicesMenu.hidden = !servicesMenu.hidden;
    servicesMenuButton.setAttribute("aria-expanded", String(!servicesMenu.hidden));
  });

  servicesMenu.addEventListener("click", event => {
    if (event.target.closest("[data-service]")) closeServicesMenu();
  });
}

if (historyMenuButton && historyNavButton) {
  historyMenuButton.addEventListener("click", () => {
    closeServicesMenu();
    historyNavButton.click();
  });
}

document.querySelectorAll("[data-bank-action]").forEach(button => {
  button.addEventListener("click", () => {
    const action = button.dataset.bankAction;

    const prompts = {
      upi: "Explain how UPI works, how to make safe payments and how to handle failed transactions.",
      atm: "Explain ATM usage, debit card safety, ATM cash withdrawal failures and what to do if a card is blocked.",
      loan: "Explain loans, EMI, interest rates and how to calculate monthly loan repayments. Ask for amount, interest rate and tenure if needed.",
      fd: "Explain fixed deposits, tenure, maturity amount, interest and premature withdrawal. Ask for principal, rate and tenure if calculation is needed.",
      fraud: "Explain what to do immediately if I suspect banking or UPI fraud in India. Include contacting my bank and calling 1930 or reporting at cybercrime.gov.in."
    };

    activeService = "bank";
    handleMessage(prompts[action], "bank");
    statusText.textContent = "Bank Saathi is preparing your guidance...";
  });
});

const bankTopicInput = document.getElementById("bankTopic");
if (bankTopicInput) {
  bankTopicInput.addEventListener("keydown", event => {
    if (event.key === "Enter" && bankTopicInput.value.trim()) {
      activeService = "bank";
      handleMessage(bankTopicInput.value.trim(), "bank");
      bankTopicInput.value = "";
    }
  });
}

function runStudentAction(action) {
  const subject = document.getElementById("studentSubject").value;
  const topic = document.getElementById("studentTopic").value.trim();

  if (!topic && action !== "planner") {
    statusText.textContent = "Please enter a topic or chapter first.";
    document.getElementById("studentTopic").focus();
    return;
  }

  const prompts = {
    tutor: `Teach me ${topic} in ${subject} from beginner level. Explain step by step with simple examples and, if relevant, formulas and a solved example.`,
    quiz: `Create 5 multiple-choice questions about ${topic} in ${subject}. Give four options for each question, the correct answer and a short explanation.`,
    planner: `Help me create a realistic study plan for ${subject}${topic ? " covering " + topic : ""}. Ask me for my exam date, available daily study hours and remaining topics if these details are missing.`,
    notes: `Prepare clear revision notes about ${topic} in ${subject}. Include key concepts, definitions, formulas, examples and quick revision points.`
  };

  activeService = "student";
  userInput.value = prompts[action];
  handleMessage(prompts[action], "student");
}

document.querySelectorAll("[data-learning-action]").forEach(button => {
  button.addEventListener("click", () => {
    runStudentAction(button.dataset.learningAction);
  });
});

function setOrbState(state) {
  const orb = document.querySelector(".ai-orb-scene");
  if (!orb) return;

  orb.classList.remove("is-listening", "is-processing");
  if (state === "listening") orb.classList.add("is-listening");
  if (state === "processing") orb.classList.add("is-processing");
}

micButton.addEventListener("click", () => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    statusText.textContent = "Voice recognition is not supported here. Please use Chrome or type your message.";
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = languages[getLanguage()] || "en-IN";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  statusText.textContent = "Listening... Speak now";
  setOrbState("listening");

  recognition.onresult = event => {
    const transcript = event.results[0][0].transcript;
    userInput.value = transcript;
    setOrbState("processing");
    handleMessage(transcript);
  };

  recognition.onerror = event => {
    statusText.textContent = "Microphone error: " + event.error;
    setOrbState("idle");
  };

  recognition.onend = () => {
    setOrbState("idle");
    if (statusText.textContent === "Listening... Speak now") {
      statusText.textContent = "Voice input ended";
    }
  };

  recognition.start();
});

languageSelect.addEventListener("change", () => {
  statusText.textContent = "Language changed";
});

responseBox.style.display = "none";
statusText.textContent = "Choose a language and start speaking";

// Bank Saathi: EMI Calculator
const calculateEmiButton = document.getElementById("calculateEmi");

if (calculateEmiButton) {
  calculateEmiButton.addEventListener("click", () => {
    const amount = Number(document.getElementById("emiAmount").value);
    const annualRate = Number(document.getElementById("emiRate").value);
    const months = Number(document.getElementById("emiMonths").value);
    const result = document.getElementById("emiResult");

    if (!Number.isFinite(amount) || !Number.isFinite(annualRate) ||
        !Number.isInteger(months) || amount <= 0 ||
        annualRate < 0 || annualRate > 100 || months < 1 || months > 600) {
      result.textContent = "Please enter a valid loan amount, interest rate (0–100%) and tenure (1–600 months).";
      return;
    }

    const monthlyRate = annualRate / 12 / 100;
    const emi = monthlyRate === 0
      ? amount / months
      : amount * monthlyRate * Math.pow(1 + monthlyRate, months) /
        (Math.pow(1 + monthlyRate, months) - 1);

    const totalPayment = emi * months;
    const totalInterest = totalPayment - amount;

    result.textContent =
      "Monthly EMI: " + emi.toLocaleString("en-IN", { style: "currency", currency: "INR" }) +
      " | Total interest: " + totalInterest.toLocaleString("en-IN", { style: "currency", currency: "INR" }) +
      " | Total repayment: " + totalPayment.toLocaleString("en-IN", { style: "currency", currency: "INR" });
  });
}

// Bank Saathi: Fixed Deposit Calculator
const calculateFdButton = document.getElementById("calculateFd");

if (calculateFdButton) {
  calculateFdButton.addEventListener("click", () => {
    const amount = Number(document.getElementById("fdAmount").value);
    const annualRate = Number(document.getElementById("fdRate").value);
    const years = Number(document.getElementById("fdYears").value);
    const frequency = Number(document.getElementById("fdFrequency").value);
    const result = document.getElementById("fdResult");

    if (
      !Number.isFinite(amount) ||
      !Number.isFinite(annualRate) ||
      !Number.isFinite(years) ||
      amount <= 0 ||
      annualRate < 0 || annualRate > 100 ||
      years <= 0 || years > 50 ||
      ![1, 2, 4, 12].includes(frequency)
    ) {
      result.textContent = "Please enter valid deposit details.";
      return;
    }

    const rate = annualRate / 100;
    const maturity = amount * Math.pow(1 + rate / frequency, frequency * years);
    const interest = maturity - amount;

    result.textContent =
      "Estimated maturity amount: " +
      maturity.toLocaleString("en-IN", { style: "currency", currency: "INR" }) +
      " | Interest earned: " +
      interest.toLocaleString("en-IN", { style: "currency", currency: "INR" });
  });
}

// Separate Chat History page navigation

const backToAssistantButton = document.getElementById("backToAssistant");
const historyPage = document.getElementById("historyPanel");
const mainContainer = document.querySelector("main.container");

let previousPageVisibility = [];

if (historyNavButton && historyPage && mainContainer) {
  historyNavButton.addEventListener("click", () => {
    previousPageVisibility = Array.from(mainContainer.children).map(section => ({
      section,
      wasHidden: section.hidden
    }));

    Array.from(mainContainer.children).forEach(section => {
      section.hidden = section !== historyPage;
    });

    renderChatHistory();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

if (backToAssistantButton && historyPage) {
  backToAssistantButton.addEventListener("click", () => {
    previousPageVisibility.forEach(item => {
      item.section.hidden = item.wasHidden;
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Shopping Saathi: Gemini-powered shopping assistance
document.querySelectorAll("[data-shopping-action]").forEach(button => {
  button.addEventListener("click", () => {
    const action = button.dataset.shoppingAction;
    const category = document.getElementById("shoppingCategory").value;
    const budget = document.getElementById("shoppingBudget").value.trim();
    const needs = document.getElementById("shoppingNeeds").value.trim();

    const prompts = {
      recommend: `Act as my Indian shopping advisor. Recommend suitable ${category}. My budget is ${budget ? "₹" + budget : "not specified"}. My requirements: ${needs || "Please ask me what I need"}. Explain important specifications, advantages, disadvantages and value for money. Do not invent live prices or availability.`,
      compare: `Help me compare ${category}. My budget is ${budget ? "₹" + budget : "not specified"}. My requirements: ${needs || "not specified"}. Ask me for exact product names if necessary. Compare specifications, pros, cons and value for money. Do not invent live prices.`,
      guide: `Give me a practical Indian online shopping safety guide for ${category}. Explain how to identify fake websites, counterfeit products, misleading discounts, unsafe payment requests and return-policy problems.`
    };

    activeService = "shopping";
    handleMessage(prompts[action], "shopping");
    statusText.textContent = "Shopping Saathi is preparing your recommendations...";
  });
});

const shoppingQuestion = document.getElementById("shoppingQuestion");
if (shoppingQuestion) {
  shoppingQuestion.addEventListener("keydown", event => {
    if (event.key === "Enter" && shoppingQuestion.value.trim()) {
      activeService = "shopping";
      handleMessage(shoppingQuestion.value.trim(), "shopping");
      shoppingQuestion.value = "";
    }
  });
}


/* Drishti photo, camera and PDF upload handler */
const drishtiImageInput = document.getElementById("drishtiImage");
const drishtiCameraInput = document.getElementById("drishtiCamera");
const openDrishtiCamera = document.getElementById("openDrishtiCamera");
const drishtiPreview = document.getElementById("drishtiPreview");
const analyzeDrishtiButton = document.getElementById("analyzeDrishtiImage");

let selectedDrishtiFile = null;
let drishtiPreviewUrl = null;

if (openDrishtiCamera && drishtiCameraInput) {
  openDrishtiCamera.addEventListener("click", () => drishtiCameraInput.click());
}

function previewDrishtiFile(file) {
  if (!file || !drishtiPreview) return;

  const allowedTypes = ["image/jpeg", "image/png", "image/webp", "application/pdf"];

  if (!allowedTypes.includes(file.type)) {
    statusText.textContent = "Choose a JPEG, PNG, WebP image or PDF document.";
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    statusText.textContent = "File is too large. Please choose a file under 5 MB.";
    return;
  }

  selectedDrishtiFile = file;

  if (drishtiPreviewUrl) URL.revokeObjectURL(drishtiPreviewUrl);
  drishtiPreviewUrl = URL.createObjectURL(file);
  drishtiPreview.replaceChildren();

  if (file.type === "application/pdf") {
    const link = document.createElement("a");
    link.href = drishtiPreviewUrl;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "📄 Open selected PDF: " + file.name;
    drishtiPreview.appendChild(link);
  } else {
    const preview = document.createElement("img");
    preview.src = drishtiPreviewUrl;
    preview.alt = "Selected photo preview";
    preview.style.maxWidth = "100%";
    preview.style.maxHeight = "260px";
    preview.style.borderRadius = "14px";
    drishtiPreview.appendChild(preview);
  }

  statusText.textContent = "File ready for Drishti Saathi.";
}

if (drishtiImageInput) {
  drishtiImageInput.addEventListener("change", () => {
    const file = drishtiImageInput.files[0];
    if (file) {
      if (drishtiCameraInput) drishtiCameraInput.value = "";
      previewDrishtiFile(file);
    }
  });
}

if (drishtiCameraInput) {
  drishtiCameraInput.addEventListener("change", () => {
    const file = drishtiCameraInput.files[0];
    if (file) {
      if (drishtiImageInput) drishtiImageInput.value = "";
      previewDrishtiFile(file);
    }
  });
}

if (analyzeDrishtiButton) {
  analyzeDrishtiButton.addEventListener("click", () => {
    const file = selectedDrishtiFile;

    if (!file) {
      statusText.textContent = "Please choose a photo, PDF or take a photo first.";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      const base64Data = String(reader.result).split(",")[1];
      const task = document.getElementById("drishtiTask").value;
      const question = document.getElementById("drishtiQuestion").value.trim();
      const message = task + (question ? " Additional question: " + question : "");

      handleMessage(message, "drishti", {
        mimeType: file.type,
        data: base64Data
      });
    };

    reader.onerror = () => {
      statusText.textContent = "Could not read this file. Please try another.";
    };

    reader.readAsDataURL(file);
  });
}

/* Family Saathi: Gemini actions */
document.querySelectorAll("[data-family-action]").forEach(button => {
  button.addEventListener("click", () => {
    const action = button.dataset.familyAction;
    const topic = document.getElementById("familyTopic").value;
    const question = document.getElementById("familyQuestion").value.trim();

    const prompt = action === "activities"
      ? `Suggest 8 enjoyable and affordable family activities in India. Topic: ${topic}. Family requirements: ${question || "Suitable for different ages and budgets"}. Include indoor and outdoor ideas.`
      : `I need practical family guidance about ${topic}. My situation or question: ${question || "Please explain useful guidance and ask what details you need."} Give respectful, practical suggestions without judging anyone.`;

    activeService = "family";
    handleMessage(prompt, "family");
    statusText.textContent = "Family Saathi is preparing your guidance...";
  });
});

/* Health Saathi: General health and wellness actions */
document.querySelectorAll("[data-health-action]").forEach(button => {
  button.addEventListener("click", () => {
    const action = button.dataset.healthAction;
    const topic = document.getElementById("healthTopic").value;
    const question = document.getElementById("healthQuestion").value.trim();

    const prompt = action === "tips"
      ? `Give me 10 practical, safe and affordable daily wellness tips related to ${topic}. Include general advice about food, activity, sleep and hydration where relevant.`
      : `Explain ${topic} in simple language. My question: ${question || "Give me a beginner-friendly overview with practical general information."} Do not diagnose or prescribe medicines. Explain when professional medical advice is important.`;

    activeService = "health";
    handleMessage(prompt, "health");
    statusText.textContent = "Health Saathi is preparing general health information...";
  });
});

/* Story Saathi: Multilingual story generator */
const generateStoryButton = document.getElementById("generateStory");

if (generateStoryButton) {
  generateStoryButton.addEventListener("click", () => {
    const type = document.getElementById("storyType").value;
    const age = document.getElementById("storyAge").value;
    const length = document.getElementById("storyLength").value;
    const topic = document.getElementById("storyTopic").value.trim();

    const prompt = `Create an original ${length.toLowerCase()} ${type.toLowerCase()} for ${age}. Story theme: ${topic || "Choose an interesting and suitable theme yourself"}. Write the complete story in ${getLanguage()}. Give it an attractive title. Use age-appropriate language, an engaging beginning, a meaningful middle and a satisfying ending. If it is a moral story, finish with a clear moral.`;

    activeService = "story";
    handleMessage(prompt, "story");
    statusText.textContent = "Story Saathi is creating your story...";
  });
}
