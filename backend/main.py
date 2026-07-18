import os
import httpx
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Simple Chatbot API")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# API CONFIG
API_KEY = os.getenv("GROQ_API_KEY", "YOUR_NEW_GROQ_API_KEY")
API_URL = "https://api.groq.com/openai/v1/chat/completions"
MODEL = "llama-3.3-70b-versatile"


# Request Model
class ChatRequest(BaseModel):
    message: str


# Response Model
class ChatResponse(BaseModel):
    reply: str


@app.get("/")
def home():
    return {"message": "Chatbot API is running"}


@app.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):

    if API_KEY == "YOUR_NEW_GROQ_API_KEY":
        raise HTTPException(
            status_code=500,
            detail="Please set your Groq API Key."
        )

    headers = {
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json",
    }

    payload = {
        "model": MODEL,
        "messages": [
            {
                "role": "system",
                "content": "You are a helpful AI assistant."
            },
            {
                "role": "user",
                "content": request.message
            }
        ]
    }

    try:
        async with httpx.AsyncClient() as client:
            response = await client.post(
                API_URL,
                headers=headers,
                json=payload,
                timeout=30
            )

        if response.status_code != 200:
            raise HTTPException(
                status_code=502,
                detail=response.text
            )

        data = response.json()
        reply = data["choices"][0]["message"]["content"]

        return ChatResponse(reply=reply)

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))