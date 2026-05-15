import fitz  # PyMuPDF
import docx
import os
import re

def extract_text_from_pdf(pdf_path):
    text = ""
    with fitz.open(pdf_path) as doc:
        for page in doc:
            text += page.get_text()
    return text

def extract_text_from_docx(docx_path):
    doc = docx.Document(docx_path)
    full_text = []
    for para in doc.paragraphs:
        full_text.append(para.text)
    return '\n'.join(full_text)

def parse_resume(file_path):
    _, ext = os.path.splitext(file_path)
    if ext.lower() == '.pdf':
        text = extract_text_from_pdf(file_path)
    elif ext.lower() == '.docx':
        text = extract_text_from_docx(file_path)
    else:
        raise ValueError("Unsupported file format")

    # Basic extraction logic
    skills = []
    common_skills = ["Python", "JavaScript", "React", "Node.js", "Java", "C++", "SQL", "MongoDB", "PostgreSQL", "AWS", "Docker", "FastAPI", "Flask", "Django"]
    for skill in common_skills:
        if re.search(r'\b' + re.escape(skill) + r'\b', text, re.IGNORECASE):
            skills.append(skill)

    # Simple role extraction - usually found at the top or after names
    # This is a naive implementation
    roles = ["Software Engineer", "Frontend Developer", "Backend Developer", "Full Stack Developer", "Data Scientist", "Product Manager"]
    detected_role = "Software Engineer" # Default
    for role in roles:
        if re.search(r'\b' + re.escape(role) + r'\b', text, re.IGNORECASE):
            detected_role = role
            break

    return {
        "skills": list(set(skills)),
        "role": detected_role,
        "text": text[:1000] # Just a snippet
    }
