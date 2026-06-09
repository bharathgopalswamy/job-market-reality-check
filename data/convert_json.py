import pandas as pd
import json

skills = pd.read_csv("../notebooks/skill_summary.csv")
industries = pd.read_csv("../notebooks/industry_salary_summary.csv")

skills_top = skills.sort_values("count", ascending=False).head(10)

industries = industries[industries["industry"] != "-1"]

salary_top = industries[industries["job_count"] >= 20] \
    .sort_values("avg_salary", ascending=False) \
    .head(10)

hiring_top = industries.sort_values("job_count", ascending=False).head(10)

data = {
    "skills": skills_top.to_dict(orient="records"),
    "salaryIndustries": salary_top.to_dict(orient="records"),
    "hiringIndustries": hiring_top.to_dict(orient="records")
}

with open("data.json", "w") as file:
    json.dump(data, file, indent=2)