# 🎓 UniVerse - Academic Application & Record Portal

A comprehensive web-based university management system built to handle the complete student lifecycle — from initial application and admission to course enrollment, grade management, and academic record tracking.

![UniVerse Logo](https://img.shields.io/badge/UniVerse-University%20Management-blue?style=for-the-badge&logo=graduation-cap)

## 🚀 Overview

**UniVerse** is a full-stack platform developed as a graduation project to streamline and digitize key university operations. The system provides a centralized solution for managing student applications, academic records, course assignments, and core administrative tasks—ensuring transparency, accuracy, and operational efficiency within the academic workflow.
## 📸 Screenshots

### Authentication & User Management
![Login](assets/Login.png)
*Secure login interface with email and password authentication*

![Sign Up](assets/SignUp.png)
*User registration form for new applicants to create accounts*

![Welcome Page](assets/Welcome%20Page.png)
*Main dashboard providing system overview and navigation to key features*

### Application Process
![Personal Information Form](assets/Form%20PersonalInfo.png)
*Step 1: Personal information collection including basic details and academic background*

![Contact Details Form](assets/Form%20ContactDetails.png)
*Step 2: Contact information and medical conditions documentation*

![Passport & Visa Form](assets/Form%20PassAndVise.png)
*Step 3: Passport and visa information for international applicants*

![Course Selection Form](assets/Form%20CourseSelection.png)
*Step 4: Academic program and course preference selection*

### Applicant Management
![Show All Applicants](assets/Show%20All%20Applicants.png)
*Comprehensive view of all submitted applications with status tracking*

![Show Applicant Info](assets/Show%20Applicant%20Info.png)
*Detailed applicant profile with complete application information*

![Create Response](assets/Create%20Response%20to%20an%20applicant.png)
*Response creation interface for communicating admission decisions to applicants*

![Show All Responses](assets/Show%20All%20Responses.png)
*Management interface for all application responses and communications*

### Academic Management
![Add Course](assets/Add%20Course.png)
*Course creation interface for adding new academic programs and subjects*

![Show All Courses](assets/Show%20All%20Courses.png)
*Complete course catalog with management and editing capabilities*

![Add Grades](assets/Add%20Grades.png)
*Grade entry system for recording student academic performance*

#### 🧮 **Automatic GPA Calculation**
The system automatically calculates student GPA based on entered grades using a weighted average formula:
- **Formula**: `GPA = Σ(Grade × Course Units) / Σ(Course Units)`
- **Real-time Updates**: GPA is recalculated whenever new grades are added
- **Units Passed Tracking**: Automatically counts units for grades ≥ 10 (passing grade)

**Best Practice Implementation:**
- ✅ **Transient Fields**: GPA and units passed are marked as `@Transient` to avoid database storage
- ✅ **On-Demand Calculation**: Values computed in real-time from grade records
- ✅ **Data Integrity**: Single source of truth (grades) prevents inconsistencies
- ✅ **Automatic Updates**: No manual intervention required when grades change
- ✅ **Audit Trail**: All grade changes are logged for transparency

This approach ensures data consistency and eliminates the risk of outdated calculated values.

### Student Management
![Show All Students](assets/Show%20All%20Students.png)
*Student database with enrollment status and academic progress tracking*

![Show Student Info](assets/Show%20Student%20Info.png)
*Individual student profile with detailed academic records and personal information*

### System Administration
![Show All Logs](assets/Show%20All%20Logs.png)
*System activity logs for tracking user actions and system events*

![Logout](assets/Logout.png)
*Secure logout confirmation ensuring proper session termination*

---

## ✨ Key Features

### 📝 **Application Management**
- **Multi-step Application Form**: Comprehensive 4-step application process
  - Personal Information
  - Contact Details  
  - Passport & Visa Information
  - Course Selection
- **Application Tracking**: Real-time status updates and progress monitoring
- **Application Review System**: Streamlined application review workflow

### 👥 **User Management**
- **User Authentication**: Secure login/logout functionality with session management
- **User Registration**: New user signup with validation
- **Unified Access**: Currently configured with unified access permissions for streamlined development and testing

### 📚 **Academic Management**
- **Course Creation**: Add and manage academic courses
- **Student Management**: Comprehensive student record management
- **Academic Records**: Student academic history tracking

### 🎯 **Grade Management**
- **Grade Entry**: Record grades for students per course
- **Performance Tracking**: Monitor student academic progress

### 📊 **Dashboard & Analytics**
- **Comprehensive Dashboard**: Overview of system statistics and quick actions
- **Visual Interface**: Modern, responsive user interface

### 📋 **Application Processing**
- **Application Review**: Tools for reviewing submitted applications
- **Response Management**: Send responses and updates to applicants
- **Archive System**: Manage completed applications

---

## 🛠️ Technology Stack

### Frontend
- **React.js 18.1.0** - Modern UI with functional components & hooks
- **React Router DOM 6.3.0** - Client-side routing and navigation
- **Formik 2.2.9** - Advanced form handling and validation
- **Yup 0.32.11** - Schema validation for forms
- **Axios 0.27.2** - HTTP client for API communication
- **Bootstrap 5** - Responsive UI framework
- **Font Awesome** - Icon library
- **Moment.js** - Date/time manipulation

### Backend
- **Java 11+** - Core programming language
- **Spring Boot 2.7.18** - Application framework
- **Spring Web** - RESTful web services
- **Spring Data JPA** - Data persistence layer
- **MySQL Connector/J** - MySQL database driver
- **MapStruct 1.5.5** - Bean mapping framework
- **Lombok** - Code generation and boilerplate reduction
- **Dotenv Java 3.0.0** - Environment variable management
- **Maven** - Dependency management and build tool

### Development Tools
- **IntelliJ IDEA** - Backend development IDE
- **Visual Studio Code** - Frontend development editor
- **Postman** - API testing and documentation
- **Git** - Version control system

---

## 📁 Project Structure

```
UniVerse/
├── frontend/                    # React.js Frontend Application
│   ├── public/                 # Static assets
│   │   ├── index.html         # Main HTML template
│   │   └── robots.txt         # SEO configuration
│   ├── src/
│   │   ├── components/        # React components
│   │   │   ├── Welcome.jsx    # Dashboard homepage
│   │   │   ├── Header.jsx     # Navigation header
│   │   │   ├── Footer.jsx     # Site footer
│   │   │   ├── Login.jsx      # Authentication
│   │   │   ├── SignUp.jsx     # User registration
│   │   │   ├── NotFound.jsx   # 404 error page
│   │   │   ├── Applicants.jsx # Applicant management
│   │   │   ├── Students.jsx   # Student management
│   │   │   ├── Courses.jsx    # Course management
│   │   │   ├── Grades.jsx     # Grade management
│   │   │   ├── Responses.jsx  # Response management
│   │   │   ├── Archive.jsx    # Archived records
│   │   │   └── formsComponents/
│   │   │       ├── MainForm.jsx      # Multi-step form container
│   │   │       ├── PersonalInfo.jsx  # Step 1: Personal details
│   │   │       ├── ContactDetails.jsx # Step 2: Contact info
│   │   │       ├── PassAndVisa.jsx   # Step 3: Passport/Visa
│   │   │       ├── CourseSelection.jsx # Step 4: Course selection
│   │   │       └── resources.js      # Form data constants
│   │   ├── api/               # API service layer
│   │   │   ├── ApplicantDataService.js # Applicant API
│   │   │   ├── StudentDataService.js   # Student API
│   │   │   ├── CourseDataService.js    # Course API
│   │   │   ├── GradesDataService.js    # Grades API
│   │   │   ├── UserDataService.js      # User API
│   │   │   ├── FormDataService.js      # Form API
│   │   │   ├── ResponseDataService.js  # Response API
│   │   │   ├── SemesterDataService.js  # Semester API
│   │   │   ├── ToDoDataService.js      # Todo API
│   │   │   └── LogDataService.js       # Logging API
│   │   └── UniVerse-App.jsx   # Main app component
│   └── package.json           # Dependencies and scripts
├── backend/                    # Spring Boot Backend Application
│   ├── src/main/java/com/universe/
│   │   ├── RestfulWebApplication.java # Main application class
│   │   ├── model/             # JPA entities
│   │   │   ├── Applicant.java        # Applicant entity
│   │   │   ├── Student.java          # Student entity
│   │   │   ├── Admin.java            # Admin entity
│   │   │   ├── Course.java           # Course entity
│   │   │   ├── Grade.java            # Grade entity
│   │   │   ├── Response.java         # Response entity
│   │   │   ├── Semester.java         # Semester entity
│   │   │   ├── User.java             # User entity
│   │   │   ├── Form.java             # Form entity
│   │   │   ├── Log.java              # Log entity
│   │   │   └── Wish.java             # Wish entity
│   │   └── controller/        # REST controllers
│   │       ├── ApplicantController.java
│   │       ├── StudentController.java
│   │       ├── AdminController.java
│   │       ├── CourseController.java
│   │       ├── GradeController.java
│   │       ├── ResponseController.java
│   │       ├── SemesterController.java
│   │       ├── UserController.java
│   │       ├── FormController.java
│   │       └── LogController.java
│   ├── src/main/resources/
│   │   └── application.properties    # App configuration
│   └── pom.xml               # Maven dependencies
├── .gitignore                # Git ignore rules
└── README.md                 # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v14 or higher)
- **Java JDK** (v11 or higher)
- **MySQL** (v8.0 or higher)
- **Maven** (v3.6 or higher)
- **Git**

### Installation

#### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/universe.git
cd universe
```

#### 2. Database Setup
```sql
-- Create database
CREATE DATABASE newdb;

-- Update connection details in application.properties if needed
```

#### 3. Backend Setup
```bash
cd backend

# The application is pre-configured with:
# Database: newdb
# Username: "Put Yours"
# Password: ****
# Port: 8080

# Install dependencies and run
mvn clean install
mvn spring-boot:run
```

#### 4. Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Start development server (runs on port 4200)
npm start
```

### 🌐 Access the Application
- **Frontend**: http://localhost:4200
- **Backend API**: http://localhost:8080
- **Database**: localhost:3306

---

## 📖 API Documentation

### Core Endpoints

#### Applicant Management
```
GET    /applicants           # Get all applicants
POST   /applicants           # Create new applicant
GET    /applicants/{email}   # Get applicant by email
PUT    /applicants/{email}   # Update applicant
DELETE /applicants/{email}   # Delete applicant
```

#### Student Management
```
GET    /students             # Get all students
POST   /students             # Add new student
GET    /students/{id}        # Get student details
PUT    /students/{id}        # Update student
DELETE /students/{id}        # Remove student
```

#### Course Management
```
GET    /courses              # Get all courses
POST   /courses              # Create new course
GET    /courses/{id}         # Get course details
PUT    /courses/{id}         # Update course
DELETE /courses/{id}         # Delete course
```

#### Grade Management
```
GET    /grades               # Get all grades
POST   /grades               # Add new grade
GET    /grades/{id}          # Get grade details
PUT    /grades/{id}          # Update grade
DELETE /grades/{id}          # Delete grade
```

#### Admin Management
```
GET    /admins               # Get all admins
POST   /admins               # Add new admin
GET    /admins/{id}          # Get admin details
PUT    /admins/{id}          # Update admin
DELETE /admins/{id}          # Delete admin
```

#### Response Management
```
GET    /responses            # Get all responses
POST   /responses            # Create new response
GET    /responses/{email}    # Get response by applicant email
PUT    /responses/{id}       # Update response
DELETE /responses/{email}    # Delete response
```

#### Semester Management
```
GET    /semesters            # Get all semesters
POST   /semesters            # Create new semester
GET    /semesters/{id}       # Get semester details
PUT    /semesters/{id}       # Update semester
DELETE /semesters/{id}       # Delete semester
```

#### User Management
```
GET    /users                # Get all users
POST   /users                # Create new user
GET    /users/{email}        # Get user by email
PUT    /users/{email}        # Update user
DELETE /users/{email}        # Delete user
```

#### Form Management
```
GET    /forms                # Get all forms
POST   /forms                # Create new form
GET    /forms/{id}           # Get form details
PUT    /forms/{id}           # Update form
DELETE /forms/{id}           # Delete form
```

#### Log Management
```
GET    /logs                 # Get all logs
POST   /logs                 # Create new log
GET    /logs/{id}            # Get log details
PUT    /logs/{id}            # Update log
DELETE /logs/{id}            # Delete log
```

---

## 🎯 Usage Guide

### Getting Started
1. **Access the Application** at http://localhost:4200
2. **Register/Login** to access the system
3. **Navigate** using the comprehensive dashboard

### Key Workflows
1. **Submit Application** using the multi-step form
2. **Manage Students** and their records
3. **Create/Manage Courses** and assignments
4. **Enter Grades** for students
5. **Review Applications** and send responses
6. **Archive** completed applications

---

## 🔧 Configuration

### Frontend Configuration
- **Port**: 4200 (configured in package.json)
- **API Base URL**: http://localhost:8080
- **Cross-Origin**: Configured for localhost:4200

### Backend Configuration
```properties
# application.properties
server.port=8080
spring.datasource.url=jdbc:mysql://localhost:3306/"Your DB Name"
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

---

## 🧪 Testing

### Frontend Testing
```bash
cd frontend
npm test                    # Run unit tests
```

### Backend Testing
```bash
cd backend
mvn test                   # Run unit tests
```

### API Testing
- **Postman**: Use for comprehensive API testing
- **Actuator Endpoints**: Available at http://localhost:8080/actuator/mappings

---

## 🚀 Deployment

### Production Build
```bash
# Frontend
cd frontend
npm run build

# Backend
cd backend
mvn clean package
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License.

---

## 👥 Team

- **Developer**: Ali Abdoullah
- **Project Type**: Graduation Project
- **Institution**: Shahid Beheshty University / Tehran - Iran
- **Year**: 2022

---

## 📞 Support

For support and questions:
- **Email**: alimhdabdullah99@gmail.com
- **Issues**: [GitHub Issues](https://github.com/AliAbdullah999/universe/issues)

---

## 🙏 Acknowledgments

- Spring Boot community for excellent documentation
- React.js team for the amazing framework
- Bootstrap team for the responsive UI components
- All open-source contributors who made this project possible

---

<div align="center">
  <p>Made with ❤️ for modern university management</p>
  <p>
    <a href="#top">Back to top</a>
  </p>
</div>
