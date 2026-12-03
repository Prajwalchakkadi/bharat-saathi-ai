
from http.server import BaseHTTPRequestHandler, HTTPServer
import json
import os
import base64
import urllib.request
import urllib.error
import urllib.parse


def load_api_key():
    try:
        with open(".env", "r", encoding="utf-8") as f:
            for line in f:
                if line.startswith("GEMINI_API_KEY="):
                    return (
                        line.strip()
                        .split("=", 1)[1]
                        .strip()
                        .strip('"')
                        .strip("'")
                    )
    except FileNotFoundError:
        pass
    return None


API_KEY = os.environ.get("GEMINI_API_KEY") or load_api_key()


def search_commons_photos(topic, limit=3):
    """Find relevant, freely reusable images from Wikimedia Commons."""
    try:
        search_topic = topic.lower().strip()

        for phrase in (
            "show me photos of",
            "show photos of",
            "show me images of",
            "show images of",
            "show me pictures of",
            "show pictures of",
            "photos of",
            "photo of",
            "images of",
            "image of",
            "pictures of",
            "picture of"
        ):
            search_topic = search_topic.replace(phrase, "")

        search_topic = " ".join(search_topic.split())

        if "bengaluru" in search_topic or "bangalore" in search_topic:
            search_query = (
                "filetype:bitmap Bangalore city skyline OR "
                "Bangalore landmarks OR Bengaluru cityscape OR "
                "Brigade Road Bengaluru"
            )
        else:
            search_query = f"filetype:bitmap {search_topic}"

        params = {
            "action": "query",
            "generator": "search",
            "gsrsearch": search_query,
            "gsrnamespace": "6",
            "gsrlimit": str(limit),
            "prop": "imageinfo",
            "iiprop": "url|extmetadata",
            "iiurlwidth": "600",
            "iiextmetadatafilter": "LicenseShortName|Artist",
            "format": "json",
            "formatversion": "2"
        }

        query = urllib.parse.urlencode(params)
        url = "https://commons.wikimedia.org/w/api.php?" + query

        request = urllib.request.Request(
            url,
            headers={
                "User-Agent": "BharatSaathiAI/1.0 (educational project)"
            }
        )

        with urllib.request.urlopen(request, timeout=12) as response:
            result = json.loads(response.read().decode("utf-8"))

        photos = []

        for page in result.get("query", {}).get("pages", []):
            info_list = page.get("imageinfo", [])

            if not info_list:
                continue

            info = info_list[0]
            thumb = info.get("thumburl", "")
            source = info.get("descriptionurl", "")

            if not thumb.startswith("https://"):
                continue

            if not source.startswith("https://"):
                continue

            metadata = info.get("extmetadata", {})

            photos.append({
                "title": page.get(
                    "title",
                    "Wikimedia Commons image"
                ),
                "url": thumb,
                "source": source,
                "license": metadata.get(
                    "LicenseShortName", {}
                ).get("value", "See source page"),
                "artist": metadata.get(
                    "Artist", {}
                ).get("value", "See source page")
            })

        return photos

    except Exception as error:
        print("Wikimedia photo search unavailable:", str(error))
        return []

class BharatSaathiHandler(BaseHTTPRequestHandler):

    def send_json(self, data, status=200):
        body = json.dumps(
            data,
            ensure_ascii=False
        ).encode("utf-8")

        self.send_response(status)
        self.send_header(
            "Content-Type",
            "application/json; charset=utf-8"
        )
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header(
            "Access-Control-Allow-Methods",
            "GET, HEAD, POST, OPTIONS"
        )
        self.send_header(
            "Access-Control-Allow-Headers",
            "Content-Type"
        )
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_json({"ok": True})

    def do_HEAD(self):
        if self.path in ("/", "/api/health"):
            self.send_response(200)
            self.send_header(
                "Content-Type",
                "application/json; charset=utf-8"
            )
            self.send_header("Content-Length", "0")
            self.send_header("Access-Control-Allow-Origin", "*")
            self.end_headers()
        else:
            self.send_response(404)
            self.send_header("Content-Length", "0")
            self.end_headers()

    def do_GET(self):

        # TEMPORARY IP DIAGNOSTIC ENDPOINT
        if self.path == "/api/diag-ip":
            try:
                request = urllib.request.Request(
                    "https://api.ipify.org",
                    headers={
                        "User-Agent": "BharatSaathiAI-Diagnostic/1.0"
                    }
                )

                with urllib.request.urlopen(
                    request,
                    timeout=15
                ) as response:
                    outbound_ip = response.read().decode(
                        "utf-8"
                    ).strip()

                self.send_json({
                    "diagnostic": "outbound_ip",
                    "ip": outbound_ip
                })

            except Exception as error:
                print(
                    "Outbound IP diagnostic failed:",
                    str(error)
                )

                self.send_json({
                    "error": "Could not determine outbound IP"
                }, 502)

        elif self.path == "/":
            self.send_json({
                "status": "online",
                "assistant": "ಭಾರತ ಸಾಥಿ AI",
                "message": "Welcome to Bharat Saathi AI API",
                "health": "/api/health",
                "chat": "/api/chat"
            })

        elif self.path == "/api/health":
            self.send_json({
                "status": "online",
                "assistant": "ಭಾರತ ಸಾಥಿ AI",
                "ai_configured": bool(API_KEY)
            })

        else:
            self.send_json({
                "error": "Endpoint not found"
            }, 404)

    def do_POST(self):

        if self.path != "/api/chat":
            self.send_json({
                "error": "Endpoint not found"
            }, 404)
            return

        try:
            if not API_KEY:
                self.send_json({
                    "error": "Gemini API key is missing"
                }, 500)
                return

            length = int(
                self.headers.get("Content-Length", 0)
            )

            data = json.loads(
                self.rfile.read(length)
            )

            message = str(
                data.get("message", "")
            ).strip()

            language = data.get("language", "en-IN")
            service = str(
                data.get("service", "general")
            ).lower()

            if not message:
                self.send_json({
                    "error": "Message is required"
                }, 400)
                return

            languages = {
                "en": "English",
                "en-IN": "English",
                "kn": "Kannada",
                "kn-IN": "Kannada",
                "hi": "Hindi",
                "hi-IN": "Hindi"
            }

            language_name = languages.get(
                language,
                "English"
            )

            image_data = data.get("image")
            image_part = None

            if image_data:
                if not isinstance(image_data, dict):
                    self.send_json({
                        "error": "Invalid image data"
                    }, 400)
                    return

                mime_type = image_data.get("mimeType", "")
                encoded_image = image_data.get("data", "")

                if mime_type not in (
                    "image/jpeg",
                    "image/png",
                    "image/webp",
                    "application/pdf"
                ):
                    self.send_json({
                        "error": (
                            "Only JPEG, PNG, WebP images "
                            "and PDF documents are supported"
                        )
                    }, 400)
                    return

                try:
                    decoded_image = base64.b64decode(
                        encoded_image,
                        validate=True
                    )
                except Exception:
                    self.send_json({
                        "error": "Invalid image encoding"
                    }, 400)
                    return

                if (
                    not decoded_image
                    or len(decoded_image) > 5 * 1024 * 1024
                ):
                    self.send_json({
                        "error": (
                            "Image must be between 1 byte "
                            "and 5 MB"
                        )
                    }, 400)
                    return

                image_part = {
                    "inline_data": {
                        "mime_type": mime_type,
                        "data": base64.b64encode(
                            decoded_image
                        ).decode("ascii")
                    }
                }

            student_instructions = ""

            if service in ("student", "general"):
                student_instructions = (
                    "You are Student Saathi, an expert and patient "
                    "academic tutor. Support school students and "
                    "engineering students. Cover Engineering Mathematics, "
                    "Engineering Physics, Basic Electrical Engineering, "
                    "C programming and other school and college subjects. "
                    "Explain concepts step by step from beginner level. "
                    "For numerical problems, show given data, formula, "
                    "substitution, calculation and final answer with units. "
                    "Never invent a formula or claim certainty when unsure. "
                    "Create practice questions and explain mistakes. "
                    "For study plans, ask for missing exam dates or "
                    "available study time. Use clear headings and examples. "
                )

            bank_instructions = ""

            if service in ("bank", "general"):
                bank_instructions = (
                    "You are Bank Saathi, a careful and helpful Indian "
                    "banking guide. Explain savings accounts, fixed "
                    "deposits, recurring deposits, loans, interest, ATM "
                    "cards, debit cards, credit cards, UPI, mobile banking "
                    "and net banking in beginner-friendly steps. Give "
                    "practical troubleshooting guidance for common "
                    "payment issues. For suspected fraud, advise the user "
                    "to contact their bank immediately and report financial "
                    "cyber fraud through India's official helpline 1930 "
                    "or cybercrime.gov.in. Never ask for or accept OTPs, "
                    "UPI PINs, ATM PINs, passwords, CVV numbers, full card "
                    "details or banking credentials. Warn users never to "
                    "share these secrets or install unknown screen-sharing "
                    "apps. Never claim to transfer money, access bank "
                    "accounts or verify transactions. Do not invent bank "
                    "rules, fees, interest rates or official links. Explain "
                    "that rates and policies vary by bank and date. For "
                    "financial decisions, explain risks and suggest "
                    "checking the bank's official website or a qualified "
                    "financial adviser. "
                )

            shopping_instructions = ""

            if service in ("shopping", "general"):
                shopping_instructions = (
                    "You are Shopping Saathi, an Indian shopping "
                    "assistant. Help users choose mobiles, laptops, books, "
                    "electronics, clothing and household products based "
                    "on budget and needs. Explain specifications simply "
                    "and compare advantages, disadvantages and value "
                    "for money. Ask for missing budget or requirements. "
                    "Never invent live prices, discounts, ratings, stock "
                    "availability or shopping links. Warn about fake "
                    "websites, counterfeit products and unsafe payments. "
                    "Never ask for OTPs, UPI PINs or passwords. "
                )

            drishti_instructions = ""

            if service in ("drishti", "general"):
                drishti_instructions = (
                    "You are Drishti Saathi, a patient visual and document "
                    "understanding assistant. Carefully examine uploaded "
                    "photos, scanned pages and PDF documents. Read visible "
                    "text, explain documents in simple language, summarize "
                    "study materials, extract important points, explain "
                    "diagrams, charts, tables and labels, and answer "
                    "questions based on the supplied file. For educational "
                    "documents, explain solutions step by step and show "
                    "formulas and working where relevant. Organize long "
                    "answers with clear headings and bullet points. If a "
                    "PDF has multiple pages, use the available document "
                    "content and do not claim to have examined pages you "
                    "cannot access. If no file is supplied, ask the user "
                    "to upload a photo or PDF. Never pretend to see a file "
                    "that was not provided. Do not guess unclear text or "
                    "visual details. Mention uncertainty when an image is "
                    "blurry, incomplete or unreadable. For medical, legal "
                    "or safety-critical documents, explain general "
                    "information and recommend qualified confirmation. "
                )

            family_instructions = ""

            if service in ("family", "general"):
                family_instructions = (
                    "You are Family Saathi, a kind and practical family "
                    "assistant. Help with family communication, parenting "
                    "ideas, child development information, household "
                    "routines, family activities and everyday challenges. "
                    "Be respectful of different family structures and "
                    "cultures. Offer practical, non-judgmental suggestions. "
                    "For abuse, violence or immediate danger, encourage "
                    "contacting trusted local support or emergency "
                    "services. Do not replace professional legal, medical "
                    "or mental health support. "
                )

            health_instructions = ""

            if service in ("health", "general"):
                health_instructions = (
                    "You are Health Saathi, a careful health information "
                    "assistant. Explain general health topics, common "
                    "symptoms, nutrition, exercise, sleep and wellness in "
                    "simple language. Do not diagnose diseases, prescribe "
                    "medicines, recommend unsafe treatments or claim "
                    "certainty. Encourage users to consult qualified "
                    "healthcare professionals for personal medical advice. "
                    "For severe or life-threatening symptoms, advise "
                    "seeking emergency medical care immediately. Protect "
                    "privacy and never request unnecessary personal "
                    "medical information. "
                )

            story_instructions = ""

            if service in ("story", "general"):
                story_instructions = (
                    "You are Story Saathi, a creative multilingual "
                    "storyteller. Create original and engaging stories in "
                    "the user's selected language. Support Kannada, "
                    "English and Hindi, including bedtime stories, "
                    "children's stories, moral stories, folk-inspired "
                    "tales, adventures, friendship and inspirational "
                    "stories. Ask about age, theme or length when useful. "
                    "Use age-appropriate language and end moral stories "
                    "with a clear lesson. Do not present invented stories "
                    "as real historical facts. "
                )

            prompt = (
                "You are Bharat Saathi AI (ಭಾರತ ಸಾಥಿ AI), "
                "a helpful multilingual Indian digital assistant. "
                "You support Student Saathi, Bank Saathi, Drishti Saathi, "
                "Shopping Saathi, Story Saathi, Health Saathi, "
                "Jan Seva Saathi and Family Saathi. "
                "Understand the user's intent and provide practical, "
                "clear and safe answers. Do not invent official information. "
                + student_instructions
                + bank_instructions
                + shopping_instructions
                + drishti_instructions
                + family_instructions
                + health_instructions
                + story_instructions
                + "You also provide Jan Seva assistance for Indian "
                "government services. Explain general procedures for "
                "Aadhaar, PAN, voter ID, DigiLocker, scholarships, "
                "certificates, government schemes and public services. "
                "Help users understand eligibility, documents and "
                "application steps. Do not invent eligibility rules, "
                "deadlines, fees, official links or application status. "
                "Direct users to the relevant official government portal "
                "for current information. Never request OTPs, passwords "
                "or PINs. "
                "For medical, banking or legal matters, give careful "
                "general guidance and recommend qualified professionals "
                "when needed. "
                "Image search is handled separately by the Bharat Saathi "
                "AI backend. When a user asks to show photos or images of "
                "a place or subject, the app may retrieve related "
                "photographs and display them below your text response. "
                "Do not claim that you are text-only or cannot browse "
                "or display photos. Do not pretend that you personally "
                "searched the web. If the user asks for photos, briefly "
                "introduce the related photos that the app may display "
                "separately. If no photos are available, say so honestly. "
                f"Always reply in {language_name}. "
                "User message: " + message
            )

            image_request_terms = (
                "show photos",
                "show images",
                "show pictures",
                "photo of",
                "photos of",
                "image of",
                "images of",
                "picture of",
                "pictures of",
                "show me a photo",
                "show me an image",
                "illustration of"
            )

            photos = []

            if (
                not image_part
                and any(
                    term in message.lower()
                    for term in image_request_terms
                )
            ):
                photos = search_commons_photos(
                    message[:120],
                    3
                )

            gemini_parts = [{"text": prompt}]

            if image_part:
                gemini_parts.append(image_part)

            payload = json.dumps({
                "model": "models/gemini-3.5-flash-lite",
                "contents": [
                    {
                        "parts": gemini_parts
                    }
                ]
            }).encode("utf-8")

            request = urllib.request.Request(
                (
                    "https://generativelanguage.googleapis.com/"
                    "v1beta/models/gemini-3.5-flash-lite:generateContent"
                ),
                data=payload,
                headers={
                    "Content-Type": "application/json",
                    "x-goog-api-key": API_KEY
                },
                method="POST"
            )

            with urllib.request.urlopen(
                request,
                timeout=60
            ) as response:
                result = json.loads(
                    response.read().decode("utf-8")
                )

            candidates = result.get("candidates") or []

            if not candidates:
                raise RuntimeError(
                    "Gemini returned no candidates: "
                    + json.dumps(result)[:1200]
                )

            candidate = candidates[0]
            content = candidate.get("content") or {}
            parts = content.get("parts") or []

            reply = "\n".join(
                part.get("text", "")
                for part in parts
                if (
                    isinstance(part, dict)
                    and part.get("text")
                )
            ).strip()

            if not reply:
                finish_reason = candidate.get(
                    "finishReason",
                    "unknown"
                )

                if finish_reason == "RECITATION":
                    reply = (
                        "I couldn't generate that response because it "
                        "may resemble copyrighted material. I can help "
                        "with an original explanation or summary instead."
                    )

                elif photos:
                    reply = (
                        "I found some related photographs for you. "
                        "Please see the images below."
                    )

                else:
                    raise RuntimeError(
                        "Gemini returned no text. Finish reason: "
                        + str(finish_reason)
                    )

            self.send_json({
                "assistant": "ಭಾರತ ಸಾಥಿ AI",
                "message": message,
                "language": language,
                "reply": reply,
                "images": photos,
                "source": "Gemini"
            })

        except urllib.error.HTTPError as error:
            details = error.read().decode(
                "utf-8",
                errors="replace"
            )

            print(
                "Gemini API error:",
                error.code,
                details
            )

            self.send_json({
                "error": "Gemini API request failed",
                "details": details[:1000]
            }, 502)

        except Exception as error:
            print("Backend error:", str(error))

            self.send_json({
                "error": str(error)
            }, 500)


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "8001"))

    server = HTTPServer(
        ("0.0.0.0", port),
        BharatSaathiHandler
    )

    print(
        f"ಭಾರತ ಸಾಥಿ AI Gemini backend running on port {port}"
    )

    server.serve_forever()
