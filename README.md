AI Topic Explainer 🤖✨

An AI-powered web application that explains any topic in simple, beginner-friendly language using Google Gemini.

The user enters a topic, and the application generates an easy-to-understand explanation with examples. The generated explanation can also be downloaded as a PDF.

---

🚀 Features

- 🔍 Enter any topic you want to understand
- 🤖 AI-powered explanations using Google Gemini
- 📚 Beginner-friendly explanations
- 💡 Real-world examples
- 📝 Proper headings and bullet points
- ⏳ Animated loading state while generating
- ⚠️ Friendly error handling
- ⌨️ Press Enter to generate an explanation
- 📄 Download generated explanations as PDF
- 📱 Responsive web interface
- 🔐 API key stored securely using environment variables
- 🔒 ".env" excluded from GitHub using ".gitignore"

---

🛠️ Technology Stack

Frontend

- HTML5
- CSS3
- JavaScript
- jsPDF

Backend

- Python
- FastAPI
- Pydantic
- Uvicorn
- python-dotenv

AI

- Google Gemini API
- "google-genai"

Development Tools

- VS Code
- Anaconda
- Git
- GitHub

---

🏗️ Project Architecture
```text
User
  │
  ▼
Frontend (HTML + CSS + JavaScript)
  │
  │ POST /generate
  ▼
FastAPI Backend
  │
  ▼
Google Gemini API
  │
  ▼
AI Generated Explanation
  │
  ▼
Frontend displays response
  │
  ▼
Download as PDF

---

📂 Project Structure
```text
topic_explainer/
│
├── backend/
│ ├── main.py
│ ├── .env
│ └── requirements.txt
│
├── frontend/
│ ├── index.html
│ ├── style.css
│ └── script.js
│
├── .gitignore
├── README.md
└── .git/

«Note: The ".env" file is used locally for the Gemini API key and is excluded from GitHub.»

---

⚙️ How the Application Works

Step 1 — Enter a Topic

The user enters a topic such as:

Machine Learning

Step 2 — Generate Explanation

The frontend sends the topic to the FastAPI backend through:

POST /generate

Step 3 — AI Processing

The backend creates a prompt and sends it to the Google Gemini API.

The AI is instructed to:

- Explain the topic in simple language
- Make the explanation beginner-friendly
- Provide a real-world example
- Use headings and bullet points where appropriate

Step 4 — Display Result

The generated explanation is returned from the backend and displayed in the web application.

Step 5 — Download

The user can download the generated explanation as a PDF.

---

🔑 API Key Configuration

The Gemini API key is stored in a ".env" file.

Create:

backend/.env

Add:

GEMINI_API_KEY=YOUR_GEMINI_API_KEY

Replace "YOUR_GEMINI_API_KEY" with your actual Gemini API key.

Never upload the ".env" file to GitHub.

The project already uses ".gitignore" to exclude:

backend/.env

---

📦 Installation

1. Clone the Repository

git clone https://github.com/DivyaPatil-tech/ai-topic-explainer.git

2. Open the Project

cd ai-topic-explainer

3. Create a Conda Environment

conda create -n topic_explainer_env python=3.11

4. Activate the Environment

conda activate topic_explainer_env

5. Install Dependencies

pip install -r backend/requirements.txt

---

▶️ Run the Application

Open Anaconda Prompt and navigate to the backend folder:

cd backend

Start the FastAPI server:

uvicorn main:app --reload

The application will run at:

http://127.0.0.1:8000

Open this address in your browser.

---

🧪 Example

Input

Machine Learning

Output

The AI generates a beginner-friendly explanation of Machine Learning, including:

- What Machine Learning means
- How it works
- Important concepts
- A real-world example
- Key points for understanding the topic

---

🛡️ Error Handling

The application handles common situations such as:

Empty Topic

If the user clicks Generate without entering a topic:

Please enter a topic to generate an explanation.

Temporary AI Service Issue

If the Gemini service is temporarily unavailable, the application displays a friendly message instead of exposing technical API errors.

---

📄 PDF Download

After generating an explanation, the user can download the result as a PDF.

The PDF includes:

- AI Topic Explainer title
- Topic name
- Generated explanation
- Multiple pages when required
- Page numbering

---

💻 Screenshots

Add your application screenshots here.

Example:

![AI Topic Explainer Home Page](screenshots/home.png)

![Generated Explanation](screenshots/explanation.png)

![PDF Download](screenshots/pdf.png)

You can create a "screenshots" folder later and add your screenshots there.

---

🔮 Future Enhancements

Possible future improvements include:

- 🌐 Support for multiple languages
- 🎙️ Voice-based topic input
- 🔊 Text-to-speech explanation
- 📄 DOCX download
- 🧠 Multiple explanation levels such as Beginner, Intermediate and Advanced
- 📊 AI-generated diagrams
- 🌙 Dark mode
- 📱 Progressive Web App support
- 🚀 Cloud deployment

---

🎯 Project Purpose

This project demonstrates the integration of:

- Generative AI
- Prompt Engineering
- Python
- FastAPI
- REST API development
- Frontend development
- API integration
- Environment variable security
- Git and GitHub
- PDF generation

It was developed as a practical Generative AI project to demonstrate how an LLM can be integrated into a real-world web application.

---

👩‍💻 Author

Divya Sagar Patil

GitHub:

https://github.com/DivyaPatil-tech

---

⭐ Support

If you find this project useful, consider giving the repository a ⭐ on GitHub.
