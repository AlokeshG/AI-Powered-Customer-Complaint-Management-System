import os
import json
import re
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))


def extract_complaint(text: str):
    prompt = f"""
You are an AI assistant for a Pharmaceutical Quality Management System.

Extract the complaint details from the text below.

Return ONLY a valid JSON object.

Required JSON format:

{{
    "complaint_source": "",
    "customer_name": "",
    "product_name": "",
    "batch_number": "",
    "complaint_type": "",
    "description": "",
    "severity": "",
    "priority": ""
}}

Complaint Text:
{text}
"""

    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {
                    "role": "system",
                    "content": (
                        "You are an expert Pharmaceutical Complaint Extraction AI. "
                        "Always respond with ONLY a JSON object. "
                        "Do not include explanations, markdown, or code fences."
                    ),
                },
                {
                    "role": "user",
                    "content": prompt,
                },
            ],
            temperature=0,
        )

        content = response.choices[0].message.content.strip()

        print("\n========== GROQ RAW RESPONSE ==========")
        print(content)

        # Remove markdown fences
        content = content.replace("```json", "").replace("```", "").strip()

        # Extract JSON even if extra text exists
        match = re.search(r"\{.*\}", content, re.DOTALL)

        if not match:
            raise ValueError("No JSON object found in AI response.")

        json_text = match.group()

        ai_result = json.loads(json_text)

        # Ensure all required keys exist
        required_keys = [
            "complaint_source",
            "customer_name",
            "product_name",
            "batch_number",
            "complaint_type",
            "description",
            "severity",
            "priority",
        ]

        for key in required_keys:
            ai_result.setdefault(key, "")

        print("\n========== PARSED JSON ==========")
        print(ai_result)

        return ai_result

    except Exception as e:
        print("\n========== ERROR ==========")
        print(str(e))

        return {
            "complaint_source": "",
            "customer_name": "",
            "product_name": "",
            "batch_number": "",
            "complaint_type": "",
            "description": "",
            "severity": "",
            "priority": "",
            "error": str(e),
        }