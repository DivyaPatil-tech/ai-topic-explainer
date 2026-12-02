import os
import time 
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from google import genai
from google.genai import errors

# Load variables from .env
load_dotenv()

# Read Gemini API key
api_key = os.getenv("GEMINI_API_KEY")

# Create Gemini client
client = genai.Client(api_key=api_key)

# Create FastAPI app
app = FastAPI()




app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

from pydantic import BaseModel


class TopicRequest(BaseModel):
    topic: str


@app.post("/generate")
def generate_explanation(request: TopicRequest):

    topic = request.topic.strip()

    if not topic:
        return {
            "error": "Please enter a topic to generate an explanation."
        }

    prompt = f"""
You are a technical expert and also have 5 years of teaching experience.

Explain the topic "{topic}" in simple words.

Keep the explanation easy to understand for a beginner.
Give one real-world example.
Use proper headings and bullet points where appropriate.
"""

    for attempt in range(3):
        try:
            response = client.models.generate_content(
                model="gemini-3.5-flash-lite",
                contents=prompt
            )

            return {
                "topic": topic,
                "explanation": response.text
            }

        except errors.ServerError:

            if attempt == 2:
                return {
                    "error": "The AI service is temporarily busy. Please try again in a few moments."
                }

            time.sleep(3)


app.mount("/", StaticFiles(directory="../frontend", html=True), name="frontend")

