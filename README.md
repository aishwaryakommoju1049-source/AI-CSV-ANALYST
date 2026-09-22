# AI CSV Analyst

**AI CSV Analyst** is a data analytics platform designed to simplify the journey from raw data to analysis, visualization, SQL insights, and machine-learning workflows through a single interface.

The project brings together data collection, preprocessing, feature engineering, database/warehouse workflows, Python-based analysis, natural-language SQL generation, machine-learning prediction, visualization, and MLOps-oriented workflows.

---

## 1. Problem Statement

Working with datasets often requires moving between multiple tools and workflows.

A typical data workflow may involve:

- Collecting or importing data
- Understanding the structure and quality of the dataset
- Handling missing values and inconsistent data
- Encoding categorical variables
- Scaling numerical features
- Performing exploratory data analysis
- Writing SQL queries manually
- Building visualizations
- Preparing data for machine-learning models
- Tracking and managing models
- Connecting analytical results to dashboards

For students, analysts, and developers, switching between several tools can make the workflow time-consuming and difficult to manage.

### Problem

> **How can we provide a unified environment where a user can bring data into one workspace, prepare it, analyze it, query it, visualize it, and use it for machine-learning workflows without repeatedly switching between different tools?**

---

## 2. Abstract

AI CSV Analyst is a full-stack data analytics application that provides a centralized workspace for working with datasets.

The application provides interfaces for dataset upload and profiling, data collection, feature engineering, warehouse modeling, Python-based analysis, SQL/PostgreSQL interaction, machine-learning prediction, dashboards, and MLOps-oriented workflows.

An AI-assisted SQL workflow allows users to describe an analytical requirement using natural language and generate a corresponding SQL query. This reduces the need to manually construct complex SQL queries for common analytical tasks.

The platform is intended to make the data-analysis lifecycle more accessible by bringing multiple stages of the workflow into one application.

---

## 3. Motivation / Motto

### **"From Raw Data to Actionable Insights — In One Workspace."**

The main motivation behind the project is to reduce the gap between **data ingestion, preparation, analysis, and decision-making**.

Instead of treating data collection, preprocessing, SQL, visualization, and machine learning as completely separate activities, the project brings them together into a connected workflow.

---

## 4. Objectives

The major objectives of AI CSV Analyst are:

1. Provide a centralized interface for working with datasets.
2. Make dataset profiling and exploration easier.
3. Provide common data-preprocessing and feature-engineering operations.
4. Support analytical workflows using Python and SQL.
5. Provide natural-language assistance for SQL generation.
6. Provide machine-learning model training and evaluation workflows.
7. Provide visualization and dashboard-oriented analysis.
8. Present data-engineering and MLOps concepts within the same workspace.
9. Reduce repetitive manual work during data analysis.
10. Make analytical workflows easier to understand and use.

---

## 5. Proposed Solution

The application organizes the data workflow into several connected areas.

```text
                  ┌─────────────────────┐
                  │   Dataset Upload    │
                  └──────────┬──────────┘
                             ↓
                  ┌─────────────────────┐
                  │ Data Profiling      │
                  │ & Exploration       │
                  └──────────┬──────────┘
                             ↓
                  ┌─────────────────────┐
                  │ Data Collection     │
                  │ & Preparation       │
                  └──────────┬──────────┘
                             ↓
                  ┌─────────────────────┐
                  │ Feature Engineering │
                  └──────────┬──────────┘
                             ↓
             ┌───────────────┼────────────────┐
             ↓               ↓                ↓
        Python Analysis   SQL/PostgreSQL   Data Warehouse
             │               │                │
             └───────────────┼────────────────┘
                             ↓
                  ┌─────────────────────┐
                  │ Machine Learning    │
                  │ Prediction          │
                  └──────────┬──────────┘
                             ↓
                  ┌─────────────────────┐
                  │ Dashboards &        │
                  │ Analytical Insights │
                  └─────────────────────┘
```

The application also presents MLOps and Big Data technology workflows as part of the broader analytics workspace.

---

## 6. Key Features

### 6.1 Dataset Upload & Profiling

The application provides a dataset upload workflow and displays basic information about the uploaded dataset.

Example shown in the application:

- 8,523 rows
- 12 columns
- 6 numeric features
- Dataset profiling status

![Dataset Upload](screenshots/01_data_upload_and_profiling.png)

---

### 6.2 Data Collection

The Data Collection workspace presents multiple data-collection approaches, including:

- Web scraping
- Online surveys
- Dataset repositories
- Public APIs

The interface also displays collected data sources and their relevance.

![Data Collection](screenshots/04_data_collection.png)

---

### 6.3 Feature Engineering

The Feature Engineering module provides common preprocessing transformations such as:

- Missing-value imputation
- One-hot encoding
- Numerical standardization
- Date-part extraction
- Outlier clipping using IQR

The interface previews the source data and the engineered features.

![Feature Engineering](screenshots/05_feature_engineering_detailed.png)

Example transformations shown include:

```text
Item_Fat_Content_LowFat
Item_Fat_Content_Regular
Item_Type_Dairy
Outlet_Size_Medium
Item_Weight_scaled
```

---

### 6.4 Python Data Analysis

The application provides a Python analysis workspace built around common data-analysis technologies.

The interface presents:

- pandas
- NumPy
- Matplotlib
- Seaborn

It also displays dataset-level statistics such as row count, column count, numeric features, and missing percentage.

![Python Data Analysis](screenshots/10_python_data_analysis.png)

---

### 6.5 Natural-Language SQL Generation

One of the AI-assisted workflows allows the user to describe a data question using natural language.

Example:

```text
Top selling item types by outlet size
```

The application generates a SQL query from the natural-language request.

Example workflow:

```text
Natural-language question
          ↓
     SQL generation
          ↓
   Generated SQL query
          ↓
 Database / analytical data
          ↓
      Query result
```

![Natural Language SQL](screenshots/12_sql_postgresql_nl_query.png)

This feature is intended to make analytical SQL more accessible to users who can describe the question they want answered without manually writing the complete query.

---

### 6.6 Data Warehouse Workflow

The Data Warehouse workspace presents a star-schema modeling workflow.

The example interface contains:

```text
fact_sales
   │
   ├── dim_item
   ├── dim_outlet
   ├── dim_date
   └── dim_fat_content
```

The interface also provides warehouse connection fields and a load-to-warehouse workflow.

![Data Warehouse](screenshots/06_data_warehouse.png)

---

### 6.7 Machine Learning Prediction

The ML Prediction workspace provides controls for selecting a target column and machine-learning algorithm.

The example shown uses:

```text
Target:    Outlet_Sales
Algorithm: Random Forest
```

The interface displays evaluation information such as:

- Accuracy / R²
- Precision
- Recall
- Rows trained
- Feature importance

![ML Prediction](screenshots/07_ml_prediction.png)

The metrics shown in the screenshot represent an example run displayed by the application and should be interpreted in the context of the selected dataset/model configuration.

---

### 6.8 MLOps Workspace

The MLOps section presents concepts related to:

- Model registry
- Model versions
- Deployment states
- Accuracy tracking
- Data-drift monitoring
- Pipelines

![MLOps](screenshots/08_mlops.png)

---

### 6.9 Big Data Technologies

The project also presents a Big Data technology workspace covering technologies such as:

- Hadoop
- HDFS
- MapReduce
- Spark
- Hive
- Kafka

![Big Data Technologies](screenshots/09_big_data_technologies.png)

This section provides a broader view of how the analytics workflow can relate to distributed storage, batch processing, SQL layers, and streaming systems.

---

### 6.10 Dashboards & Visualization

The project includes a dashboard-oriented visualization workspace with analytical charts such as:

- Sales by month
- Category distribution

![Power BI Dashboard](screenshots/11_power_bi_dashboard.png)

---

### 6.11 Programming with Data

The Programming with Data section presents different environments for data analysis, including:

- Python
- R
- MATLAB
- Scala

![Programming with Data](screenshots/13_programming_with_data.png)

---

## 7. How the Solution Helps

The project is designed to reduce the amount of context switching required during data analysis.

### Without a unified workflow

```text
Dataset
  ↓
Tool 1 → Cleaning
  ↓
Tool 2 → Analysis
  ↓
Tool 3 → SQL
  ↓
Tool 4 → Visualization
  ↓
Tool 5 → Machine Learning
  ↓
Tool 6 → Monitoring
```

### With AI CSV Analyst

```text
                    AI CSV Analyst
                         │
       ┌─────────────────┼─────────────────┐
       ↓                 ↓                 ↓
    Prepare            Analyze           Model
       │                 │                 │
       ↓                 ↓                 ↓
 Feature Eng.       Python / SQL       ML Prediction
       │                 │                 │
       └─────────────────┼─────────────────┘
                         ↓
                 Insights / Dashboard
```

The goal is not to replace specialized tools, but to provide a single workspace that makes the overall data workflow easier to navigate and demonstrate.

---

## 8. Technology Stack

### Frontend

- React
- JavaScript / TypeScript
- HTML
- CSS

### Backend

- Python
- FastAPI
- REST APIs

### Database

- PostgreSQL
- SQL

### Data & Analytics

- Pandas
- NumPy
- Matplotlib
- Seaborn

### AI / ML

- Machine Learning
- LLM-based natural-language SQL workflow
- Feature engineering
- Model evaluation

### Data Engineering / MLOps Concepts

- Data warehouse modeling
- Star schema
- Big Data technologies
- Model registry
- Deployment and monitoring concepts

---

## 9. Example End-to-End Workflow

A typical workflow can be represented as:

```text
1. Upload dataset
        ↓
2. Profile the dataset
        ↓
3. Inspect missing values and features
        ↓
4. Apply preprocessing / feature engineering
        ↓
5. Analyze using Python or SQL
        ↓
6. Ask analytical questions using natural language
        ↓
7. Generate SQL where required
        ↓
8. Prepare data for machine learning
        ↓
9. Train/evaluate a model
        ↓
10. Visualize and interpret results
```

---

## 10. Project Structure

```text
AI-CSV-ANALYST/
│
├── backend/
│   ├── main.py
│   ├── .env
│   └── venv/
│
├── frontend/
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── package.json
│
├── screenshots/
│   ├── 01_data_upload_and_profiling.png
│   ├── 02_feature_engineering.png
│   ├── 03_overview_dashboard.png
│   ├── 04_data_collection.png
│   ├── 05_feature_engineering_detailed.png
│   ├── 06_data_warehouse.png
│   ├── 07_ml_prediction.png
│   ├── 08_mlops.png
│   ├── 09_big_data_technologies.png
│   ├── 10_python_data_analysis.png
│   ├── 11_power_bi_dashboard.png
│   ├── 12_sql_postgresql_nl_query.png
│   └── 13_programming_with_data.png
│
└── README.md
```

---

## 11. Running the Project

### Backend

Open a terminal inside the `backend` directory:

```bash
cd backend
```

Activate the virtual environment on Windows:

```bash
venv\Scripts\activate
```

Start the FastAPI server:

```bash
uvicorn main:app --reload
```

The backend should then be available locally through the FastAPI/Uvicorn server.

### Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local development address shown by Next.js/your frontend development server.

---

## 12. Evidence / Screenshots

The `AI_CSV_Analyst_GitHub_Screenshots` directory contains screenshots of the application's major interfaces.

The screenshots document the visible workflows for:

| Module | Evidence |
|---|---|
| Dataset Upload & Profiling | `01_data_upload_and_profiling.png` |
| Feature Engineering | `02_feature_engineering.png`, `05_feature_engineering_detailed.png` |
| Overview Dashboard | `03_overview_dashboard.png` |
| Data Collection | `04_data_collection.png` |
| Data Warehouse | `06_data_warehouse.png` |
| ML Prediction | `07_ml_prediction.png` |
| MLOps | `08_mlops.png` |
| Big Data Technologies | `09_big_data_technologies.png` |
| Python Data Analysis | `10_python_data_analysis.png` |
| Power BI Dashboard | `11_power_bi_dashboard.png` |
| Natural-Language SQL | `12_sql_postgresql_nl_query.png` |
| Programming with Data | `13_programming_with_data.png` |

---

## 13. What This Project Demonstrates

This project brings together concepts from several areas of software and data engineering:

- Full-stack application development
- REST API development
- Data processing
- Data cleaning and preprocessing
- Feature engineering
- Exploratory data analysis
- SQL and PostgreSQL
- Natural-language-to-SQL interaction
- Data warehouse modeling
- Machine learning
- Model evaluation
- Data visualization
- MLOps concepts
- Big Data technologies

---

## 14. Limitations

This project is primarily a learning and demonstration platform.

Not every technology or workflow displayed in the interface should be interpreted as a production deployment. Some sections represent integrations, workflows, or technology demonstrations that require their corresponding external infrastructure/configuration.

For production use, additional work would be required around:

- Authentication and authorization
- Secure credential management
- Input validation and file-size controls
- Query safety and database permissions
- Robust error handling
- Automated testing
- Production infrastructure
- Model monitoring and reproducibility
- Security and privacy controls

---

## 15. Future Scope

Possible future improvements include:

- Stronger automated data-quality validation
- More dataset formats and connectors
- Safer natural-language SQL execution
- More machine-learning algorithms
- Automated model comparison
- Experiment tracking
- Improved model monitoring
- Role-based access control
- Cloud deployment
- More interactive dashboards
- Automated analytical reports

---

## 16. Conclusion

AI CSV Analyst aims to make the data-analysis lifecycle easier to navigate by combining data preparation, analysis, SQL, visualization, machine learning, and related data-engineering workflows in one application.

The central idea is simple:

> **Bring the data workflow together so users can move from raw data to analysis and insights with less manual switching between tools.**
