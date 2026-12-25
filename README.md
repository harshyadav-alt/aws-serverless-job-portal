# ☁️ CloudHire — AWS Serverless Job Portal

A real-world, 100% serverless web application built and deployed on **Amazon Web Services (AWS)**. Recruiters can post new job openings, and candidates can browse and apply for positions in real time — with zero server management.

🌐 **Live Website:** http://harsh-serverless-job-portal-2026.s3-website.ap-south-1.amazonaws.com/  
💻 **GitHub Repository:** https://github.com/harshyadav-alt/aws-serverless-job-portal

---

## 🏗️ AWS Architecture

![AWS Serverless Architecture Diagram](architecture-diagram.png)

```text
User Browser
     │
     ▼
Amazon S3 (Static Website Hosting: HTML, CSS, JS)
     │  (HTTPS Fetch API: GET /jobs, POST /jobs, POST /apply)
     ▼
Amazon API Gateway (HTTP API + CORS)
     │
     ▼
AWS Lambda (Python 3.13 Backend) ◄──── AWS IAM (Least-Privilege Role)
     │                    │
     ▼                    ▼
Amazon DynamoDB      Amazon CloudWatch
- JobsTable          - Execution & Request Logs
- ApplicationsTable
🛠️ AWS Services Used (6 Services)
Amazon S3: Hosts the frontend static website (index.html, style.css, script.js) with a public read-only bucket policy.
Amazon API Gateway (HTTP API): Exposes RESTful endpoints (GET /jobs, POST /jobs, POST /apply) with CORS enabled.
AWS Lambda (Python 3.13): Processes incoming API requests, generates unique IDs, and interacts with DynamoDB using boto3.
Amazon DynamoDB: NoSQL database with two tables — JobsTable (jobId) and ApplicationsTable (applicationId).
AWS IAM: Custom execution role (JobPortalLambdaRole) granting Lambda controlled permissions for DynamoDB and CloudWatch.
Amazon CloudWatch: Captures real-time application logs, request traces, and error monitoring.
🔌 API Endpoints
Method	Endpoint	Description
GET	/jobs	Fetches all posted jobs from JobsTable
POST	/jobs	Saves a new job listing into JobsTable
POST	/apply	Submits a candidate application into ApplicationsTable
🔒 Security & Permissions Configured
IAM Least Privilege: Lambda uses a dedicated IAM execution role (JobPortalLambdaRole) instead of hardcoded AWS access keys.
S3 Bucket Policy: Allows public s3:GetObject read access only; write and delete permissions remain restricted.
API Gateway CORS: Configured to allow controlled GET, POST, and OPTIONS requests from the frontend.
📁 Project Structure
aws-serverless-job-portal/
Copy path
index.html
 Frontend UI structure
Copy path
style.css
 Responsive styling
Copy path
script.js
 Fetch API calls to API Gateway
Copy path
lambda_function.py
 AWS Lambda Python backend (Boto3)
Copy path
architecture-diagram.png
 AWS Serverless Architecture Diagram
Copy path
screenshots/
 Live website, DynamoDB & API Gateway screenshots
Copy path
README.md
 Project documentation
Copy path
🚀 Key Features
Post new job openings with title, company, location, salary, and description.
View live open positions fetched dynamically from Amazon DynamoDB.
Apply for any job using the built-in application modal.
Automatic logging of all API requests and errors in Amazon CloudWatch.
👨‍💻 Author

Harsh Yadav

LinkedIn: linkedin.com/in/harsh-yadav-70baaa29b
GitHub: github.com/harshyadav-alt
