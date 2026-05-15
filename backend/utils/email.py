from fastapi_mail import ConnectionConfig, FastMail, MessageSchema, MessageType
from config import settings

conf = ConnectionConfig(
    MAIL_USERNAME=settings.MAIL_USERNAME,
    MAIL_PASSWORD=settings.MAIL_PASSWORD,
    MAIL_FROM=settings.MAIL_FROM,
    MAIL_PORT=settings.MAIL_PORT,
    MAIL_SERVER=settings.MAIL_SERVER,
    MAIL_STARTTLS=settings.MAIL_STARTTLS,
    MAIL_SSL_TLS=settings.MAIL_SSL_TLS,
    USE_CREDENTIALS=True,
    VALIDATE_CERTS=True
)

async def send_completion_email(email: str, applied_count: int, failed_count: int):
    html = f"""
    <html>
        <body>
            <h1>Application Process Complete</h1>
            <p>Hello,</p>
            <p>Your job application process has been completed successfully.</p>
            <ul>
                <li><strong>Jobs Applied:</strong> {applied_count}</li>
                <li><strong>Jobs Failed:</strong> {failed_count}</li>
            </ul>
            <p>Check your dashboard for more details.</p>
            <br>
            <p>Best regards,<br>SmartApply Team</p>
        </body>
    </html>
    """
    
    message = MessageSchema(
        subject="SmartApply: Application Process Completed",
        recipients=[email],
        body=html,
        subtype=MessageType.html
    )

    fm = FastMail(conf)
    try:
        await fm.send_message(message)
        print(f"Email sent to {email}")
    except Exception as e:
        print(f"Error sending email: {e}")
