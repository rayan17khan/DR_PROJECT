# Diabetic Retinopathy Detection Web App

## Description
A production-ready web application built with Flask that detects diabetic retinopathy from retinal fundus images using deep learning (TensorFlow/Keras). Users can log in, upload an image, and receive a predicted severity class along with helpful information about causes and potential treatments. The app is optimized to preload the model once at startup for fast and memory-efficient inference on low-resource environments like Render free instances.

## Features
- **Login & Registration**: Simple authentication flow with forms (`/`, `/register22`, `/logedin`).
- **Image Upload for Prediction**: Upload retinal images for diagnosis at `/disease-predict`.
- **Fast Inference**: Model preloaded once at startup; efficient in-memory preprocessing (224×224, normalization, batched).
- **Result Details**: Displays predicted class, confidence, and guidance (cause and treatment).
- **Downloadable Report**: Generate a PDF report of the result (if enabled via `/download-pdf`).
- **Health Check**: Lightweight `/health` endpoint for deployment monitoring.
- **API or HTML**: Supports both JSON responses (via `Accept: application/json`) and HTML templates.

## Installation

### 1) Clone the repository
```bash
git clone <your-repo-url>.git
cd DR_PROJECT
```

### 2) Create and activate a virtual environment
- macOS/Linux:
```bash
python3 -m venv .venv
source .venv/bin/activate
```
- Windows (PowerShell):
```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

### 3) Install dependencies
```bash
pip install -r requirements.txt
```

### 4) Ensure model file(s) are present
Place your trained model weights file (e.g., `diabetic_retinopathy_disease.h5`) in the project root, as expected by `model_predict2.py`.

## Usage

### Run locally
- Using Flask built-in server:
```bash
python app.py
```
Then open your browser at:
```
http://localhost:5000/
```

- Using Gunicorn (recommended for production-like testing):
```bash
gunicorn --workers=1 --threads=2 --timeout=120 --log-level info app:app
```

### Make a prediction
- Navigate to the web UI and upload an image under the prediction page.
- Or via cURL (JSON):
```bash
curl -X POST \
  -H "Accept: application/json" \
  -F "image=@/path/to/retina.jpg" \
  http://localhost:5000/disease-predict
```

## Deployment Notes

### Render (recommended quick start)
- Ensure `Procfile` exists with:
```
web: gunicorn --workers=1 --threads=2 --timeout=120 --log-level info app:app
```
- Build Command:
```
pip install -r requirements.txt
```
- Start Command:
```
gunicorn --workers=1 --threads=2 --timeout=120 --log-level info app:app
```
- Set `PYTHON_VERSION` (if needed) according to `runtime.txt`.
- Confirm model file (e.g., `diabetic_retinopathy_disease.h5`) is committed or mounted.

### Vercel/Other PaaS
- Use a Python serverless adapter or containerize with Gunicorn + WSGI.
- Make sure your model loads once at cold start and keep package sizes small.

### Local (systemd, Docker, etc.)
- For Docker, copy the project and model into the image, expose 5000, and run Gunicorn with the same start command.

## Author
- **Krish Raj**

## License
- **MIT License**

## Technologies Used
- **Python 3**
- **Flask** for the web framework
- **TensorFlow/Keras** for deep learning inference
- **OpenCV / Pillow (PIL)** for image processing
- **HTML/CSS/JavaScript** for the frontend templates
- **Gunicorn** for production serving

## Screenshots or Examples
- Add screenshots of the login page, upload form, and prediction result here.
- Example image and result visualization placeholders can go in `static/`.

---

### Project Structure (example)
```
DR_PROJECT/
├─ app.py
├─ model_predict2.py
├─ requirements.txt
├─ runtime.txt
├─ Procfile
├─ templates/
│  ├─ login44.html
│  ├─ rust.html
│  ├─ rust-result.html
│  └─ bulk-result.html (optional)
├─ static/
│  ├─ css/
│  └─ images/
└─ diabetic_retinopathy_disease.h5
```

### Notes
- Keep uploaded files in-memory to avoid disk I/O overhead on free tiers.
- If you enable Grad-CAM or similar visualizations, consider optional toggles to save RAM/CPU on constrained plans.
