CREATE TABLE jobs (
    job_id INT PRIMARY KEY,
    job_title VARCHAR(255),
    company_name VARCHAR(255),
    location VARCHAR(255),
    industry VARCHAR(255),
    sector VARCHAR(255),
    salary_estimate VARCHAR(255),
    min_salary DECIMAL(10,2),
    max_salary DECIMAL(10,2),
    avg_salary DECIMAL(10,2)
);

CREATE TABLE skill_summary (
    skill VARCHAR(100),
    count INT,
    percentage DECIMAL(5,2)
);

CREATE TABLE industry_salary_summary (
    industry VARCHAR(255),
    avg_salary DECIMAL(10,2),
    job_count INT
);