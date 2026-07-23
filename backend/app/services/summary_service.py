import json
import os
import re

from groq import Groq

# Read API key from environment variable
client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)


def generate_summary(complaint):
    prompt = f"""
You are a pharmaceutical quality assurance expert.

Analyze the complaint below and return ONLY valid JSON.

Complaint Details:
Customer: {complaint.customer_name}
Product: {complaint.product_name}
Complaint Type: {complaint.complaint_type}
Description: {complaint.description}
Severity: {complaint.severity}
Priority: {complaint.priority}

Return ONLY this JSON format:

{{
    "summary": "",
    "root_cause": "",
    "department": "",
    "recommended_action": "",
    "confidence": ""
}}
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "user",
                "content": prompt,
            }
        ],
        temperature=0.2,
    )

    text = response.choices[0].message.content.strip()

    # Remove markdown code fences if present
    text = re.sub(r"```json|```", "", text).strip()

    try:
        return json.loads(text)

    except json.JSONDecodeError:
        return {
            "summary": text,
            "root_cause": "Unable to determine",
            "department": "Quality Assurance",
            "recommended_action": "Manual review required.",
            "confidence": "N/A",
        }