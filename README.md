🤖 AI Topic Explainer

Understand any topic with AI-powered explanations.

AI Topic Explainer is a Generative AI web application that allows users to enter any topic and receive a simple, beginner-friendly explanation using the Google Gemini API.

The application combines a JavaScript frontend, FastAPI backend, and Google Gemini API to generate explanations dynamically.

---

✨ Features

- 🤖 AI-powered topic explanations
- 🧠 Beginner-friendly explanations
- ✍️ Simple and easy-to-understand language
- 💡 Real-world examples
- 📝 Headings and bullet points
- ⏳ Animated loading state
- ⚠️ Friendly input validation and error handling
- ⌨️ Press Enter to generate an explanation
- 📄 Download generated explanations as PDF
- 📱 Responsive frontend design
- 🔐 Gemini API key stored securely using environment variables
- 🚫 API key is not exposed in the frontend

---

🖥️ Application Screenshot

![AI Topic Explainer Frontend](https://github.com/DivyaPatil-tech/ai-topic-explainer/blob/main/screenshots/home.png)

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
Frontend
HTML + CSS + JavaScript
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

📁 Project Structure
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
├── screenshots/
│ └── home.png
│
├── .gitignore
├── README.md
└── .git/

«Note: The ".env" file is used locally for the Gemini API key and is excluded from GitHub using ".gitignore".»

---

⚙️ How the Application Works

1. Enter a Topic

The user enters a topic they want to understand.

Example:

Machine Learning

2. Generate Explanation

The frontend sends the topic to the FastAPI backend using the "/generate" API endpoint.

3. AI Processing

The backend creates a prompt and sends it to the Google Gemini API.

The AI is instructed to explain the topic in simple language and provide a real-world example.

4. Display Result

The generated explanation is returned to the frontend and displayed in the answer section.

5. Download as PDF

The user can download the generated explanation as a PDF file.

---

🔌 API Endpoint

Generate Explanation

Method:

POST

Endpoint:

/generate

Request

{
  "topic": "Machine Learning"
}

Response

{
  "topic": "Machine Learning",
  "explanation": "Machine Learning is..."
}

---

🔐 API Key Configuration

Create a ".env" file inside the "backend" folder:

GEMINI_API_KEY=YOUR_GEMINI_API_KEY

Replace "YOUR_GEMINI_API_KEY" with your actual Gemini API key.

Never upload your API key to GitHub.

The project uses ".gitignore" to exclude:

backend/.env

---

📦 Installation

1. Clone the Repository

git clone https://github.com/DivyaPatil-tech/ai-topic-explainer.git

2. Open the Project

cd ai-topic-explainer

3. Create the Conda Environment

conda create -n topic_explainer_env python=3.11

4. Activate the Environment

conda activate topic_explainer_env

5. Install Dependencies

pip install -r backend/requirements.txt

---

▶️ Run the Application

Activate the environment:

conda activate topic_explainer_env

Go to the backend folder:

cd backend

Start the FastAPI server:

uvicorn main:app --reload

Open the application:

http://127.0.0.1:8000

---

🧪 Example Topics

Try entering topics such as:

- Machine Learning
- Generative AI
- Artificial Intelligence
- Deep Learning
- Blockchain
- Python
- Data Science
- Photosynthesis

---

📄 PDF Download

After generating an explanation, users can download the result as a PDF.

The PDF includes:

- AI Topic Explainer title
- Topic name
- Generated explanation
- Multiple pages when required
- Page numbering

---

🛡️ Error Handling

The application validates empty input and displays a friendly message:

Please enter a topic to generate an explanation.

If the AI service is temporarily unavailable, the backend returns a user-friendly error message instead of exposing technical API errors.

---

🔒 Security

- Gemini API key is stored in ".env"
- ".env" is excluded using ".gitignore"
- API key is not placed in frontend JavaScript
- API requests are handled through the FastAPI backend

---

🚀 Future Enhancements

Possible future improvements:

- 🌐 Multiple language support
- 🎙️ Voice-based topic input
- 🔊 Text-to-speech explanations
- 🧠 Beginner / Intermediate / Advanced explanation levels
- 📄 DOCX download
- 🎯 AI-generated quizzes
- 📊 AI-generated diagrams
- 🌙 Dark mode
- ☁️ Cloud deployment

---

🎯 Project Purpose

This project demonstrates practical implementation of:

- Generative AI
- Prompt Engineering
- Large Language Model integration
- Python
- FastAPI
- REST API development
- Frontend development
- API integration
- Environment variable security
- PDF generation
- Git and GitHub

The project was created as a practical Generative AI application to demonstrate how an LLM can be integrated into a real-world web application.

---

👩‍💻 Author

Divya Sagar Patil

GitHub:
https://github.com/DivyaPatil-tech

---

⭐ Support

If you find this project useful, consider giving the repository a ⭐ on GitHub.
