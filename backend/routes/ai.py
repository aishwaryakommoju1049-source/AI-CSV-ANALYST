from fastapi import APIRouter
from pydantic import BaseModel
from dotenv import load_dotenv
from openai import OpenAI
import os

load_dotenv()

router = APIRouter()

client = OpenAI(
    api_key=os.getenv("OPENAI_API_KEY")
)

class Query(BaseModel):
    question: str

@router.post("/ask-ai")
def ask_ai(data: Query):

    try:

        response = client.chat.completions.create(

            model="gpt-3.5-turbo",

            messages=[

                {
                    "role": "system",
                    "content": "You are an AI data analyst."
                },

                {
                    "role": "user",
                    "content": data.question
                }

            ]
        )

        return {
            "answer": response.choices[0].message.content
        }

    except Exception as e:

        print("OPENAI ERROR:", str(e))

        return {
            "answer": str(e)
        }