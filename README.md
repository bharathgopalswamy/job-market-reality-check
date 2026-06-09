# Job Market Reality Check Dashboard

## Overview

This project analyzes Data Analyst job postings to identify:

* Most in-demand skills
* Highest paying industries
* Industries with the largest number of job openings

The project combines SQL, Python, Power BI, and a web-based dashboard built with HTML, CSS, JavaScript, and Chart.js to transform raw job market data into actionable insights.

## Final Web Dashboard

![Web Dashboard](images/web-dashboard.png)

---

## Project Objectives

The goal of this project was to answer three key questions:

1. Which skills are most frequently required for Data Analyst roles?
2. Which industries offer the highest average salaries?
3. Which industries hire the most Data Analysts?

---

## Dashboard Preview

### Key Metrics

* Total Job Postings: 2,253
* Top Required Skill: SQL
* Highest Paying Industry: Biotech & Pharmaceuticals

### Visualizations

* Top Skills for Data Analyst Roles
* Top Paying Industries
* Industries with Most Job Postings

---

## Dataset

The dataset contains Data Analyst job postings collected from multiple companies and industries.

Key attributes include:

* Job Title
* Company Name
* Industry
* Location
* Salary Estimate
* Rating
* Sector

---

## Project Workflow

### 1. Data Cleaning (Python)

Performed data preprocessing using Python and Pandas:

* Removed missing values
* Standardized salary information
* Extracted numerical salary ranges
* Created industry-level summaries
* Generated skill frequency analysis

### 2. SQL Analysis

Used SQL queries to:

* Identify top required skills
* Calculate average salaries by industry
* Determine industries with the highest hiring demand
* Perform exploratory analysis

Files:

* `schema.sql`
* `analysis_queries.sql`

### 3. Power BI Dashboard

Built an interactive dashboard to validate findings and create visual summaries.

Visualizations included:

* Top Skills Analysis
* Salary Analysis
* Hiring Demand Analysis
## Power BI Dashboard

Interactive dashboard built in Power BI for exploratory analysis.

![Power BI Dashboard](images/powerbi-dashboard.png)

### 4. Web Dashboard

Converted the analysis into a responsive web dashboard using:

* HTML
* CSS
* JavaScript
* Chart.js

The dashboard reads data directly from a JSON file generated from processed CSV outputs.

---

## Technologies Used

### Programming

* Python
* SQL
* JavaScript

### Libraries

* Pandas
* NumPy
* Chart.js

### Visualization

* Power BI

### Frontend

* HTML5
* CSS3
* JavaScript

### Data Format

* CSV
* JSON

---

## Project Structure

```text
job-market-dashboard/
│
├── data.json
├── index.html
├── style.css
├── script.js
│
├── schema.sql
├── analysis_queries.sql
│
├── skill_summary.csv
├── industry_salary_summary.csv
│
└── README.md
```

---

## Key Insights

### Top Skills

SQL remains the most requested skill for Data Analyst positions, followed by:

* Excel
* Python
* Tableau
* Statistics

### Highest Paying Industries

Industries offering the highest average salaries include:

* Biotech & Pharmaceuticals
* Internet
* Computer Hardware & Software
* Enterprise Software

### Industries with Most Job Openings

Industries with the strongest hiring demand include:

* IT Services
* Staffing & Outsourcing
* Health Care Services
* Computer Hardware & Software

---

## Future Improvements

Potential enhancements include:

* Real-time database integration
* Advanced filtering capabilities
* Location-based analysis
* Interactive drill-down dashboards
* Automated data refresh pipeline
* Deployment with cloud-hosted backend APIs

---

## How to Run

Clone the repository:

```bash
git clone https://github.com/bharathgopalswamy/job-market-dashboard.git
```

Navigate to the project folder:

```bash
cd job-market-dashboard
```

Launch using Live Server in VS Code or open:

```text
index.html
```

in your browser.

---

## Author

**Bharath Gopalsamy**

Aspiring Data Analyst | SQL | Python | Power BI | Data Visualization

LinkedIn: [www.linkedin.com/in/bharathgopalsamy](https://www.linkedin.com/in/bharathgopalsamy/)

GitHub: [github.com/bharathgopalswamy](https://github.com/bharathgopalswamy)
