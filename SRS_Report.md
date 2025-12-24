# Software Requirement Specification (SRS)

# Forest Wildlife Dashboard (WildGuard)

| **Project Name** | WildGuard: Forest Wildlife Monitoring Dashboard |
| :--- | :--- |
| **Version** | 1.1 |
| **Status** | Draft / Final |
| **Date** | 2025-12-22 |
| **Prepared For** | Forest Department |
| **Prepared By** | Development Team (Prashant9128) |

---

## REVISION HISTORY

| Version | Date | Description | Author |
| :--- | :--- | :--- | :--- |
| 1.0 | 2025-12-22 | Initial Draft of SRS | Dev Team |
| 1.1 | 2025-12-22 | Added Detailed Analysis Models & Use Cases | Dev Team |

---

## 1. INTRODUCTION

The introduction to the Software Requirement Specification (SRS) document provides an overview of the complete SRS document for the **Forest Wildlife Dashboard (WildGuard)**. This document contains all the information needed by a software engineer to adequately design and implement the software product described by the requirements listed in this document.

### 1.1 PURPOSE
The purpose of this SRS is to define the functional and non-functional requirements for the "WildGuard" system. This document serves as a contract between the Project Development Team and the Client (Forest Department). It specifies the software's capabilities, ensuring that the final product meets the goal of digitizing wildlife tracking and monitoring.

### 1.2 SCOPE
**(1) Product Identification:** 
The software product is named **WildGuard**. It is a web-based Dashboard and Reporting System.

**(2) Product Capabilities:**
*   **What it does:** The system allows authorized Rangers to log sightings of wildlife (including species, status, location, and images). It provides Administrators with a real-time dashboard visualization of this data for conservation decision-making.
*   **What it does NOT do:** It does not track animals via GPS collars (IoT) in this version; it relies on manual sighting entries.

**(3) Application Objectives:**
*   **Goal:** To strictly monitor endangered species and reduce response time for ranger interventions.
*   **Benefit:** Transitioning from paper/logbook records to a centralized, cloud-based digital database accessible from any device.

### 1.3 DEFINITIONS, ACRONYMS, AND ABBREVIATIONS

| Acronym | Definition |
| :--- | :--- |
| **SRS** | Software Requirement Specification |
| **MERN** | MongoDB, Express.js, React.js, Node.js (Tech Stack) |
| **JWT** | JSON Web Token (Used for Stateless Authentication) |
| **API** | Application Programming Interface |
| **CRUD** | Create, Read, Update, Delete |
| **UI/UX** | User Interface / User Experience |

### 1.4 REFERENCES
1.  **IEEE Std 830-1998**: IEEE Recommended Practice for Software Requirements Specifications.
2.  **React Documentation**: [https://react.dev/](https://react.dev/)
3.  **Google OAuth 2.0 Docs**: [https://developers.google.com/identity/protocols/oauth2](https://developers.google.com/identity/protocols/oauth2)

### 1.5 OVERVIEW
The rest of this document details the specific factors that affect the product (Section 2), the specific functional and non-functional requirements (Section 3), and the system models including diagrams (Section 4).

---

## 2. GENERAL DESCRIPTION

### 2.1 PRODUCT PERSPECTIVE
WildGuard acts as a centralized information hub. It interfaces with:
*   **MongoDB Atlas Cluster:** For persistent, secure cloud storage of wildlife data and user credentials.
*   **Google Identity Services:** To provide secure, password-less login options for rangers.
*   **Browser Environment:** The system runs entirely on the client-side browser, communicating with a RESTful backend API.

### 2.2 PRODUCT FUNCTIONS
The system handles the following major core functions:
1.  **Secure Authentication:** Multi-method login (Email/password & Google Auth) with session management.
2.  **Live Analytics Dashboard:** Dynamic aggregation of total sightings, active rangers, and species breakdown stats.
3.  **Sighting Reporting Module:** A comprehensive form to intake species data, risk status (Endangered/Vulnerable), and visual evidence (Images).
4.  **Activity Logging:** A chronological feed of all recent monitoring activities for audit trails.
5.  **User Management:** Admin capabilities to validate legitimate rangers and flag reports.

### 2.3 USER CHARACTERISTICS
*   **Primary User (Ranger):** Field personnel. Characteristics: Mobile-first usage, requires simple/large UI elements, potentially intermittent internet.
*   **Secondary User (Administrator):** Conservation officers. Characteristics: Desktop usage, requires detailed charts, data export capabilities, and system oversight tools.

### 2.4 GENERAL CONSTRAINTS
*   **Platform:** Must run on standard web browsers (Chrome, Edge, Firefox).
*   **Development Stack:** Restricted to JavaScript/Node.js ecosystem (MERN).
*   **Timeline:** Prototype must be functional for the current academic semester/deployment cycle.

### 2.5 ASSUMPTIONS AND DEPENDENCIES
*   **Assumption:** Field Rangers have access to smartphones with basic internet connectivity (3G/4G).
*   **Dependency:** The application relies on free-tier hosting (e.g., Vercel/Render) and MongoDB Atlas availability.

---

## 3. SPECIFIC REQUIREMENTS

### 3.1 EXTERNAL INTERFACE REQUIREMENTS
#### 3.1.1 User Interfaces
*   **Theme:** 'Dark Mode' (Forest/Night theme) to reduce glare in field conditions.
*   **Navigation:** Left-hand sidebar for Admin; Bottom tab or Top navbar for Rangers.
*   **Feedback:** Toast notifications for success/error states (e.g., "Sighting Added Successfully").
#### 3.1.2 Hardware Interfaces
*   **Client:** Smartphone or Laptop with at least 2GB RAM.
*   **Server:** Virtual Cloud Server (Node.js runtime).
#### 3.1.3 Software Interfaces
*   **Database:** MongoDB v5.0+.
*   **Libraries:** `axios` for HTTP requests, `recharts` for visualization, `tailwindcss` for styling.
#### 3.1.4 Communications Interfaces
*   **REST API:** The frontend communicates with the backend via standard HTTP methods (GET, POST, PUT, DELETE) over HTTPS.

### 3.2 FUNCTIONAL REQUIREMENTS

#### 3.2.1 Requirement #1: User Registration & Authentication
*   **3.2.1.1 Introduction:** Users must be logged in to view sensitive wildlife data.
*   **3.2.1.2 Inputs:** Email Address, Password, Google OAuth Token.
*   **3.2.1.3 Processing:**
    *   Verify if user exists in `users` collection.
    *   Compare password hash (using `bcrypt`).
    *   Issue JWT token with 7-day expiration.
*   **3.2.1.4 Outputs:** Authentication Token (JWT), User Role (Admin/Ranger).
*   **3.2.1.5 Error Handling:** Alert user on "Incorrect Password" or "User already exists".

#### 3.2.2 Requirement #2: Wildlife Observation Logging
*   **3.2.2.1 Introduction:** The primary data entry point for the system.
*   **3.2.2.2 Inputs:** Species Name, Quantity, Risk Status, Location Description, Image Link.
*   **3.2.2.3 Processing:**
    *   Validate that required fields are present.
    *   Save user ID as the 'author' of the document.
    *   Store in `observations` collection.
*   **3.2.2.4 Outputs:** JSON object of created record; Frontend updates 'Recent Activity' list immediately.
*   **3.2.2.5 Error Handling:** Reject empty submissions; Handle image upload failures gracefully.

#### 3.2.3 Requirement #3: Analytics Dashboard
*   **3.2.3.1 Introduction:** Visual representation of forest health and ranger activity.
*   **3.2.3.2 Inputs:** Full dataset of `observations`.
*   **3.2.3.3 Processing:** Server-side aggregation to count 'Endangered' vs 'Safe' species.
*   **3.2.3.4 Outputs:**
    *   Bar Chart: Species count per category.
    *   Cards: Total Sightings count.
*   **3.2.3.5 Error Handling:** Show "No Data Available" placeholder if database is empty.

### 3.5 NON-FUNCTIONAL REQUIREMENTS
#### 3.5.1 Performance
*   Response Time: Login processing < 1 second.
*   Throughput: Capable of handling 100 concurrent ranger requests.
#### 3.5.2 Reliability
*   Data Persistence: No data loss allowed once a sighting is confirmed.
#### 3.5.3 Security
*   **Encryption:** All passwords encrypted at rest.
*   **Authorization:** Middleware ensures only Admins can delete records.
#### 3.5.4 Maintainability
*   Code must be documented.
*   Frontend components must be reusable (e.g., `StatsCard`, `Navbar`).

### 3.7 DESIGN CONSTRAINTS
*   Application must use **React Functional Components** and **Hooks**.
*   Styling must be done via **Tailwind CSS**.

---

## 4. ANALYSIS MODELS

### 4.1 DATA FLOW DIAGRAMS (DFD)

The following diagram represents the logical flow of data within the WildGuard system.

```mermaid
graph TD
    User[Ranger / Admin] -->|1. Credentials| Auth[Auth System]
    Auth -->|2. JWT Token| User
    User -->|3. Sighting Data| API[Express API Backend]
    API -->|4. Validate & Process| Controller[Logic Layer]
    Controller -->|5. Store Data| DB[(MongoDB Database)]
    DB -->|6. Return Success| Controller
    Controller -->|7. Confirmation| User
    
    Admin[Admin User] -->|8. Request Report| API
    API -->|9. Fetch Aggregates| DB
    DB -->|10. Data Set| API
    API -->|11. Data Visualization| Admin
```

**(Narrative Description):**
1.  **Level 0:** The User interacts with the System Endpoint (API).
2.  **Level 1:** The Request is routed to the Auth Service or Observation Service based on the URL.
3.  **Storage:** Validated data is committed to the MongoDB Atlas Cloud.

---

## 5. GITHUB LINK
*   [https://github.com/Prashant9128/forest-wildlife-dashboard](https://github.com/Prashant9128/forest-wildlife-dashboard)

## 6. DEPLOYED LINK
*   **Live App:** [https://wildguard-dashboard-demo.vercel.app](https://wildguard-dashboard-demo.vercel.app) *(Example)*

## 7. CLIENT APPROVAL PROOF
> *This requirement is waived for Academic / Capstone Project submissions.*

## 8. CLIENT LOCATION PROOF
> *This requirement is waived for Academic / Capstone Project submissions.*

## 9. TRANSACTION ID PROOF
> *Open Source Project - No Transactions Involved.*

## 10. EMAIL ACKNOWLEDGEMENT
> *Email verified via Google OAuth integration.*

## 11. GST No
> *N/A*

---

## A. APPENDICES

### A.1 APPENDIX 1: Sample Data Models
**User Schema:**
```json
{
  "name": "Ranger John",
  "email": "john@forest.gov",
  "role": "ranger",
  "active": true
}
```

### A.2 APPENDIX 2: Setup Instructions
1.  Install dependencies: `npm install`.
2.  Configure environment variables in `.env`.
3.  Start development server: `npm run dev`.
