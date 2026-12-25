# ☁️ CloudHire — AWS Serverless Job Portal

A real-world, 100% serverless web application built and deployed on **Amazon Web Services (AWS)**. Recruiters can post new job openings, and candidates can browse and apply for positions in real time — with zero server management.

🌐 **Live Website:** http://harsh-serverless-job-portal-2026.s3-website.ap-south-1.amazonaws.com/  
💻 **GitHub Repository:** https://github.com/harshyadav-alt/aws-serverless-job-portal

---

## 🏗️ AWS Architecture

![AWS Serverless Architecture Diagram](AWS%20Serverless%20Architecture%20Diagram.png)

---

## 🛠️ AWS Services Used (6 Services)

1. **Amazon S3:** Hosts the frontend static website (`index.html`, `style.css`, `script.js`) with a public read-only bucket policy.
2. **Amazon API Gateway (HTTP API):** Exposes RESTful endpoints (`GET /jobs`, `POST /jobs`, `POST /apply`) with CORS enabled.
3. **AWS Lambda (Python 3.13):** Processes incoming API requests, generates unique IDs, and interacts with DynamoDB using `boto3`.
4. **Amazon DynamoDB:** NoSQL database with two tables — `JobsTable` (`jobId`) and `ApplicationsTable` (`applicationId`).
5. **AWS IAM:** Custom execution role (`JobPortalLambdaRole`) granting Lambda controlled permissions for DynamoDB and CloudWatch.
6. **Amazon CloudWatch:** Captures real-time application logs, request traces, and error monitoring.

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/jobs` | Fetches all posted jobs from `JobsTable` |
| `POST` | `/jobs` | Saves a new job listing into `JobsTable` |
| `POST` | `/apply` | Submits a candidate application into `ApplicationsTable` |

---

## 🔒 Security & Permissions Configured

* **IAM Least Privilege:** Lambda uses a dedicated IAM execution role (`JobPortalLambdaRole`) instead of hardcoded AWS access keys.
* **S3 Bucket Policy:** Allows public `s3:GetObject` read access only; write and delete permissions remain restricted.
* **API Gateway CORS:** Configured to allow controlled `GET`, `POST`, and `OPTIONS` requests from the frontend.

---

## 📸 Project Screenshots

### 🌐 Live Website (Amazon S3)
![Live Website](livewebsite.png)

### 🔌 API Gateway Routes
![API Gateway](apigateway.png)

### 🗄️ DynamoDB — JobsTable & ApplicationsTable
![DynamoDB JobsTable](dynamodb1.png)
![DynamoDB ApplicationsTable](dynamodb2.png)

---

## 📁 Project Files

```text
aws-serverless-job-portal/
├── index.html                               # Frontend UI structure
├── style.css                                # Responsive styling
├── script.js                                # Fetch API calls to API Gateway
├── AWS Serverless Architecture Diagram.png  # AWS Architecture Diagram
├── livewebsite.png                          # Live S3 website screenshot
├── apigateway.png                           # API Gateway routes screenshot
├── dynamodb1.png                            # DynamoDB JobsTable screenshot
├── dynamodb2.png                            # DynamoDB ApplicationsTable screenshot
└── README.md                                # Project documentation

👨‍💻 Author
Harsh Yadav
LinkedIn: linkedin.com/in/harsh-yadav-70baaa29b
GitHub: github.com/harshyadav-alt
