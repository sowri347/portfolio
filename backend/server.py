from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import html
import logging
import asyncio
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone

import resend

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Resend configuration
resend.api_key = os.environ.get('RESEND_API_KEY', '')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
OWNER_EMAIL = os.environ.get('OWNER_EMAIL', 'rajansouri124@gmail.com')

# Create the main app without a prefix
app = FastAPI(title="Sowrirajan Portfolio API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# ============= Models =============
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


class ContactMessage(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)
    email: EmailStr
    subject: Optional[str] = Field(default="Portfolio Contact", max_length=200)
    message: str = Field(..., min_length=5, max_length=5000)


# ============= Routes =============
@api_router.get("/")
async def root():
    return {"message": "Sowrirajan Portfolio API is running"}


@api_router.get("/health")
async def health():
    return {"status": "ok", "time": datetime.now(timezone.utc).isoformat()}


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_obj = StatusCheck(**input.model_dump())
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for check in status_checks:
        if isinstance(check.get('timestamp'), str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    return status_checks


def build_email_html(payload: ContactMessage) -> str:
    safe_name = html.escape(payload.name)
    safe_email = html.escape(str(payload.email))
    safe_subject = html.escape(payload.subject or 'Portfolio Contact')
    safe_msg = html.escape(payload.message).replace("\n", "<br/>")
    return f"""
    <table width="100%" cellpadding="0" cellspacing="0" style="font-family: Arial, sans-serif; background:#0F172A; padding:24px;">
      <tr>
        <td>
          <table width="600" align="center" cellpadding="0" cellspacing="0" style="background:#1E293B; border-radius:12px; padding:32px; color:#F8FAFC;">
            <tr><td>
              <h2 style="margin:0 0 16px; color:#3B82F6; font-size:22px;">New Portfolio Message</h2>
              <p style="margin:0 0 8px;"><strong style="color:#94A3B8;">From:</strong> {safe_name}</p>
              <p style="margin:0 0 8px;"><strong style="color:#94A3B8;">Email:</strong> {safe_email}</p>
              <p style="margin:0 0 8px;"><strong style="color:#94A3B8;">Subject:</strong> {safe_subject}</p>
              <hr style="border:none; border-top:1px solid #334155; margin:20px 0;"/>
              <p style="margin:0 0 8px; color:#94A3B8;"><strong>Message</strong></p>
              <div style="background:#0F172A; border:1px solid #334155; border-radius:8px; padding:16px; line-height:1.6; color:#E2E8F0;">
                {safe_msg}
              </div>
              <p style="margin-top:24px; font-size:12px; color:#64748B;">Sent from sowrirajan.portfolio · {datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M UTC')}</p>
            </td></tr>
          </table>
        </td>
      </tr>
    </table>
    """


@api_router.post("/contact")
async def send_contact_message(payload: ContactMessage):
    if not resend.api_key:
        raise HTTPException(status_code=500, detail="Email service not configured.")

    params = {
        "from": f"Portfolio <{SENDER_EMAIL}>",
        "to": [OWNER_EMAIL],
        "reply_to": payload.email,
        "subject": f"[Portfolio] {payload.subject or 'New message from ' + payload.name}",
        "html": build_email_html(payload),
    }

    try:
        email = await asyncio.to_thread(resend.Emails.send, params)
        return {
            "status": "success",
            "message": "Thanks! Your message has been sent.",
            "email_id": email.get("id") if isinstance(email, dict) else None,
        }
    except Exception as e:
        logger.error(f"Failed to send contact email: {e}")
        raise HTTPException(status_code=500, detail="Unable to send message. Please try again later.")


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
