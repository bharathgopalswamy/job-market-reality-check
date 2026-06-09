
SELECT skill, count, percentage
FROM skill_summary
ORDER BY count DESC
LIMIT 10;


SELECT industry, avg_salary, job_count
FROM industry_salary_summary
WHERE industry != '-1'
  AND job_count >= 20
ORDER BY avg_salary DESC
LIMIT 10;

SELECT industry, job_count
FROM industry_salary_summary
WHERE industry != '-1'
ORDER BY job_count DESC
LIMIT 10;

SELECT ROUND(AVG(avg_salary), 2) AS average_salary
FROM jobs;


SELECT location, COUNT(*) AS job_count
FROM jobs
GROUP BY location
ORDER BY job_count DESC
LIMIT 10;