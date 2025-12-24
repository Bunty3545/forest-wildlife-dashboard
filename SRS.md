# Software Requirements Specification
## for Forest Wildlife Dashboard (WildGuard)

**Version:** 1.0  
**Prepared by:** Prashant9128  
**Date:** 2025-12-22  

---

## Table of Contents
1.  [Introduction](#1-introduction)
    *   1.1 [Purpose](#11-purpose)
    *   1.2 [Scope](#12-scope)
    *   1.3 [Definitions, Acronyms, and Abbreviations](#13-definitions-acronyms-and-abbreviations)
    *   1.4 [References](#14-references)
    *   1.5 [Overview](#15-overview)
2.  [Overall Description](#2-overall-description)
    *   2.1 [Product Perspective](#21-product-perspective)
    *   2.2 [Product Functions](#22-product-functions)
    *   2.3 [User Characteristics](#23-user-characteristics)
    *   2.4 [Constraints](#24-constraints)
    *   2.5 [Assumptions and Dependencies](#25-assumptions-and-dependencies)
3.  [Specific Requirements](#3-specific-requirements)
    *   3.1 [External Interface Requirements](#31-external-interface-requirements)
    *   3.2 [Functional Requirements](#32-functional-requirements)
    *   3.3 [Non-Functional Requirements](#33-non-functional-requirements)

---

## 1. Introduction

### 1.1 Purpose
The purpose of this Software Requirements Specification (SRS) is to detail the requirements for the **Forest Wildlife Dashboard (WildGuard)**. This document covers the functional and non-functional requirements and serves as a guide for developers, testers, and stakeholders.

### 1.2 Scope
**WildGuard** is a web-based wildlife monitoring application.
*   **Goal:** To enable Forest Rangers to log wildlife sightings digitally and allow Administrators to visualize this data for conservation efforts.
*   **Core Features:**
    *   Secure User Authentication (Custom & Google OAuth).
    *   Role-Based Access Control (Admin vs. Ranger).
    *   Real-time Dashboard Analytics (Charts, Graphs).
    *   Wildlife Sighting Management (CRUD Operations).
    *   Geospatial Data Logging (Location-based tracking).

### 1.3 Definitions, Acronyms, and Abbreviations
*   **SRS:** Software Requirements Specification
*   **MERN:** MongoDB, Express, React, Node.js
*   **RBAC:** Role-Based Access Control
*   **JWT:** JSON Web Token
*   **API:** Application Programming Interface
*   **Admin:** System Administrator with elevated privileges.
*   **Ranger:** Field user restricted to reporting data.

### 1.4 References
*   IEEE Std 830-1998, IEEE Recommended Practice for Software Requirements Specifications.
*   WildGuard Project Repository (GitHub).
*   ReactJS and MongoDB Official Documentation.

### 1.5 Overview
The remainder of this document describes the factors that affect the product (Section 2) and the specific requirements (Section 3) in detail, sufficient for system design and verification.

---

## 2. Overall Description

### 2.1 Product Perspective
WildGuard is a standalone web application designed to replace paper-based logbooks in forest reserves. It operates within a standard web browser and communicates with a cloud-hosted MongoDB database via a RESTful API.

### 2.2 Product Functions
The following are the major functions of the system:
1.  **User Management:** Registration, login, and profile management.
2.  **Observation Logging:** Rangers can submit new sightings with details (Species, Status, Quantity, Image, Location).
3.  **Data Visualization:** Admins can view aggregated statistics (e.g., "Endangered vs Safe" ratios).
4.  **Activity Tracking:** A feed displaying the most recent forest activities.
5.  **Data Validation:** System ensures valid data entry (dates, non-empty fields).

### 2.3 User Characteristics
*   **Rangers:** Field staff. Might have limited technical expertise. Need a high-contrast, simple UI.
*   **Admins:** Senior officials. Technical or semi-technical. Need comprehensive data views and export capabilities.

### 2.4 Constraints
*   **Hardware:** Client devices must have internet connectivity (4G/WiFi).
*   **Technology:** Must be built using the MERN stack (MongoDB, Express, React, Node).
*   **Budget:** Zero-cost deployment (using Free Tier services like Vercel/Render).

### 2.5 Assumptions and Dependencies
*   Users have valid Google Accounts (for OAuth) or email addresses.
*   The MongoDB Atlas cloud service is operational.
*   GPS services on client devices are functional for location tracking.

---

## 3. Specific Requirements

### 3.1 External Interface Requirements
*   **User Interfaces:** The system shall use a dark-themed "Glassmorphism" UI. It shall be responsive (Bootstrap/Tailwind) for Mobile, Tablet, and Desktop.
*   **Hardware Interfaces:** None (purely software).
*   **Software Interfaces:** The system shall interface with MongoDB Atlas via Mongoose driver.
*   **Communications Interfaces:** All data transfer shall occur over HTTPS using JSON format.

### 3.2 Functional Requirements

#### 3.2.1 Authentication Module
*   **FR-01:** The system shall allow users to register with Email, Name, and Password.
*   **FR-02:** The system shall allow users to login via Google OAuth 2.0.
*   **FR-03:** The system shall encrypt passwords using `bcrypt` before storage.
*   **FR-04:** The system shall issue a JWT token upon successful login.

#### 3.2.2 Dashboard Module
*   **FR-05:** The dashboard shall display the Total Number of Sightings.
*   **FR-06:** The dashboard shall display a Pie Chart showing species distribution by Status (Endangered/Vulnerable).
*   **FR-07:** The dashboard shall show a list of "Recent Activities" (Last 5 records).

#### 3.2.3 Observation Module
*   **FR-08:** The system shall provide a form to "Add Observation".
*   **FR-09:** Required fields shall include: Species Name, Risk Status, Description, Image URL, Location.
*   **FR-10:** The system shall timestamp every new observation entry automatically.
*   **FR-11:** Only authenticated users (Rangers/Admins) can add observations.
*   **FR-12 (Admin Only):** Admins shall have the ability to delete invalid or duplicate records.

### 3.3 Non-Functional Requirements

#### 3.3.1 Performance
*   **NFR-01:** The application shall load the dashboard in under 2 seconds on a 4G network.
*   **NFR-02:** Database queries for the dashboard shall complete in under 500ms.

#### 3.3.2 Security
*   **NFR-03:** API endpoints shall be protected; unauthenticated requests must receive a 401 Unauthorized response.
*   **NFR-04:** The system shall prevent Cross-Site Scripting (XSS) by sanitizing user inputs.

#### 3.3.3 Reliability
*   **NFR-05:** The system availability shall be 99.9% during business hours.

#### 3.3.4 Maintainability
*   **NFR-06:** The code shall follow standard ESLint configuration for code quality.

---

## 4. Analysis Models

### 4.1 Use Case Diagram
This diagram illustrates the interactions between users (Actors) and the system functionalities.

```mermaid
useCaseDiagram
    actor Ranger as "Forest Ranger"
    actor Admin as "Administrator"
    package WildGuard_System {
        usecase "Register/Login" as UC1
        usecase "View Dashboard Stats" as UC2
        usecase "Report Wildlife Sighting" as UC3
        usecase "Upload Evidence (Image)" as UC4
        usecase "Manage Users" as UC5
        usecase "Delete Records" as UC6
    }
    
    Ranger --> UC1
    Ranger --> UC2
    Ranger --> UC3
    UC3 ..> UC4 : includes
    
    Admin --> UC1
    Admin --> UC2
    Admin --> UC5
    Admin --> UC6
```

### 4.2 Sequence Diagram (Add Sighting Flow)
This diagram shows the chronological sequence of messages for adding a new wildlife observation.

```mermaid
sequenceDiagram
    participant User as Ranger
    participant FE as Frontend (React)
    participant API as Backend (Express)
    participant DB as MongoDB

    User->>FE: Fills Observation Form
    User->>FE: Clicks "Submit"
    FE->>FE: Validates Inputs
    FE->>API: POST /api/features (Token, Data)
    activate API
    API->>API: Verify JWT Token
    API->>DB: Insert New Observation
    activate DB
    DB-->>API: Success (ID: 101)
    deactivate DB
    API-->>FE: 201 Created
    deactivate API
    FE-->>User: Show "Success" Toast
    FE->>FE: Redirect to Dashboard
```

### 4.3 Entity Relationship Diagram (ERD)
This diagram represents the database schema and relationships.

```mermaid
erDiagram
    USER ||--o{ OBSERVATION : logs
    USER {
        ObjectId _id PK
        string name
        string email
        string password
        string role "admin/ranger"
    }
    OBSERVATION {
        ObjectId _id PK
        string species
        string status "Endangered/Safe"
        string location
        string image_url
        date createdAt
        ObjectId author FK
    }
```

