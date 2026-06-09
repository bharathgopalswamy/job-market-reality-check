async function loadDashboardData() {
  try {
    const response = await fetch("data.json");

    if (!response.ok) {
      throw new Error("Failed to load data.json");
    }

    const data = await response.json();

    const skills = data.skills.map(item => item.skill || item.name);
    const skillCounts = data.skills.map(item => item.count);

    const salaryIndustries = data.salaryIndustries.map(
      item => item.industry || item.name
    );
    const avgSalaries = data.salaryIndustries.map(
      item => Number(item.avg_salary || item.avgSalary)
    );

    const hiringIndustries = data.hiringIndustries.map(
      item => item.industry || item.name
    );
    const jobCounts = data.hiringIndustries.map(
      item => Number(item.job_count || item.jobCount)
    );

    createBarChart(
      "skillsChart",
      skills,
      skillCounts,
      "Job Postings"
    );

    createBarChart(
      "salaryChart",
      salaryIndustries,
      avgSalaries,
      "Average Salary",
      "K"
    );

    createBarChart(
      "jobsChart",
      hiringIndustries,
      jobCounts,
      "Job Count"
    );

  } catch (error) {
    console.error("Dashboard data error:", error);
  }
}

function createBarChart(id, labels, data, label, suffix = "") {
  const canvas = document.getElementById(id);

  if (!canvas) {
    console.error(`Canvas with id "${id}" not found`);
    return;
  }

  new Chart(canvas, {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label,
          data,
          backgroundColor: "#2563eb",
          borderRadius: 8,
          barThickness: 22
        }
      ]
    },
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          callbacks: {
            label: function (context) {
              return `${label}: ${context.raw}${suffix}`;
            }
          }
        }
      },
      scales: {
        x: {
          beginAtZero: true,
          grid: {
            color: "#e5e7eb"
          },
          ticks: {
            color: "#6b7280"
          }
        },
        y: {
          grid: {
            display: false
          },
          ticks: {
            color: "#374151"
          }
        }
      }
    }
  });
}

loadDashboardData();