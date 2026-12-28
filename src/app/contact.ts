export const inbox = "harold@vigortechltd.com";
export const topics = {
  project: "Project enquiry",
  consultation: "Request a consultation",
  course: "Course information",
  career: "Career introduction",
  internship: "Internship interest",
  newsletter: "Newsletter signup",
  unsubscribe: "Unsubscribe",
};
export const services = [
  "Help me decide",
  "Mobile app",
  "Web platform",
  "AI integration",
  "AI product team",
  "Security review",
  "Existing product",
];
export const budgets = [
  "To discuss",
  "Under $2,500",
  "$2,500 – $10,000",
  "$10,000 – $25,000",
  "Over $25,000",
];
export const timelines = [
  "Flexible",
  "Within a month",
  "1–3 months",
  "3–6 months",
  "Over 6 months",
];
export function describe(data: Record<string, string>) {
  return Object.entries({
    Name: data.name,
    Email: data.email,
    Course: data.course,
    Service: data.service,
    "Budget (USD)": data.budget,
    Timeline: data.timeline,
    Portfolio: data.portfolio,
    Message: data.message,
  })
    .filter(([, v]) => v)
    .map(([k, v]) => k + ": " + v)
    .join("\n");
}
