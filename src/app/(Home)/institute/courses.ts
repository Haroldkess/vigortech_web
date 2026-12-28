export const courses = [
  {
    slug: "ai-agent-teams",
    title: "Building Products with AI Agent Teams",
    level: "Intermediate",
    intro:
      "Take a product idea from a brief to a tested prototype with AI agents for product, design, engineering and QA.",
    prereq:
      "You’ll need basic coding skills and some experience using version control.",
    project:
      "A working feature with a design brief, a test suite and a record of the decisions you made before release.",
    modules: [
      [
        "Define the brief",
        "Turn a user problem into a small feature with clear acceptance criteria.",
      ],
      [
        "Organise the team",
        "Give each agent a role, define what it can access and specify what it hands to the next agent.",
      ],
      [
        "Build and review",
        "Compare the prototype with the brief. Check the code and test the paths an agent missed.",
      ],
      [
        "Decide what ships",
        "Set human approval points for deployments, sensitive data and changes that are hard to undo.",
      ],
    ],
  },
  {
    slug: "mobile-security",
    title: "Mobile Security and Secure Development",
    level: "Intermediate",
    intro:
      "Follow sensitive data through a mobile app and learn how to protect it from sign-in to release.",
    prereq:
      "You should be comfortable reading mobile app code and calling an API.",
    project:
      "A sample app with a protected sign-in flow, tests for expired sessions and a release checklist.",
    modules: [
      [
        "Map sensitive data",
        "Identify what your app stores, sends and logs. Decide what should never leave the device.",
      ],
      [
        "Protect sessions",
        "Practise secure storage, biometric unlock and two-factor authentication in a sample app.",
      ],
      [
        "Secure API access",
        "Check permissions on the server and handle invalid tokens and failed app integrity checks.",
      ],
      [
        "Prepare a release",
        "Review production settings, remove debug output and test how the app behaves when a session expires.",
      ],
    ],
  },
  {
    slug: "responsible-ai-for-trading",
    title: "Responsible AI for Trading",
    level: "Foundations",
    intro:
      "Use AI to question a trading idea, test it with historical data and spot results that look too good to be true.",
    prereq:
      "Basic spreadsheet skills are helpful. All exercises use simulations. You can participate without funding a trading account.",
    project:
      "A research journal comparing a trading rule with a baseline, including losing periods, costs and limitations.",
    modules: [
      [
        "Start with a question",
        "Turn an AI suggestion into a clear rule. Check its sources and write down what evidence would disprove it.",
      ],
      [
        "Test on unseen data",
        "Keep a separate period for evaluation. Check that each simulated decision uses only information available at the time.",
      ],
      [
        "Look for hidden costs",
        "Compare results with a simple baseline after fees and slippage. Look at the largest loss from a previous peak.",
      ],
      [
        "Keep a decision journal",
        "Record where the model failed and what remains uncertain. This course is educational and offers no investment recommendations or guarantees of returns.",
      ],
    ],
  },
];
