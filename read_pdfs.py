import PyPDF2
import os
import sys

sys.stdout.reconfigure(encoding='utf-8')

pdf_files = [
    "Hari saravanan iitkgp workshop.pdf",
    "IFET Drone Workshop Certificate_HARI.pdf",
    "ISTE MEMBERSHIP-20.pdf"
]

for file in pdf_files:
    if os.path.exists(file):
        print(f"--- CONTENT OF {file} ---")
        try:
            with open(file, 'rb') as f:
                reader = PyPDF2.PdfReader(f)
                text = ""
                for page in reader.pages:
                    text += page.extract_text() + "\n"
                print(text.strip())
        except Exception as e:
            print(f"Error reading {file}: {e}")
        print("\n" + "="*40 + "\n")
    else:
        print(f"File not found: {file}")
