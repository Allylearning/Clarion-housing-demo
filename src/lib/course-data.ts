export interface Question {
  id: number;
  questionText: string;
  options: string[];
  correctAnswer: string;
  feedback: {
    correct: string;
    incorrect: string;
  };
}

export interface Hotspot {
  id: number;
  title: string;
  content: string;
  position: {
    top: string;
    left: string;
  };
}

export interface CourseData {
  title: string;
  heroBanner: string;
  description: string;
  popover: {
    title: string;
    content: string;
  };
  caseStudy: {
    title: string;
    content: string;
    modalTitle: string;
  };
  hotspots: Hotspot[];
  questions: Question[];
  completionMessage: string;
  footerText: string;
}

const mockCourseData: CourseData = {
  title: "Data Management Essentials for Housing Professionals",
  heroBanner: "Get data right. Deliver better homes and services.",
  description:
    "Practical eLearning designed for Clarion Housing teams. Learn how good data underpins trust, compliance, and efficient operations across tenant, property, and service records.",
  popover: {
    title: "Why it matters",
    content:
      "Accurate data ensures fair housing allocation, prevents costly errors, and builds resident trust. It's the foundation of effective and equitable service delivery.",
  },
  caseStudy: {
    title: "Unlocking Insights: A Data Integrity Case Study",
    modalTitle: "View case study",
    content:
      "A housing association discovered that 15% of its property records had outdated gas safety certificate information. By launching a data-cleansing initiative, they corrected the records, improved their compliance rating from 85% to 99%, and avoided potential regulatory fines. This proactive approach not only ensured resident safety but also strengthened the association's reputation with stakeholders.",
  },
  hotspots: [
    {
      id: 1,
      title: "Data Accuracy",
      content:
        "Ensuring data is correct, complete, and consistent is the first step towards integrity. This chart represents the goal of achieving 100% accuracy.",
      position: { top: "30%", left: "25%" },
    },
    {
      id: 2,
      title: "Compliance",
      content:
        "Regulatory bodies require accurate data for compliance reporting. This hotspot highlights the connection between good data and meeting legal obligations.",
      position: { top: "55%", left: "60%" },
    },
    {
      id: 3,
      title: "Business Intelligence",
      content:
        "Reliable data fuels powerful insights, helping to forecast trends, allocate resources, and make informed strategic decisions for the future.",
      position: { top: "20%", left: "75%" },
    },
  ],
  questions: [
    {
      id: 1,
      questionText:
        "What is the primary risk of poor data integrity in a housing context?",
      options: [
        "Slower-than-usual website performance",
        "Inaccurate reporting leading to regulatory non-compliance",
        "Increased employee turnover",
        "Minor delays in non-critical maintenance",
      ],
      correctAnswer:
        "Inaccurate reporting leading to regulatory non-compliance",
      feedback: {
        correct:
          "Correct! Inaccurate data can lead to serious compliance issues and legal penalties.",
        incorrect:
          "Not quite. While other issues may arise, regulatory non-compliance is the most significant risk.",
      },
    },
    {
      id: 2,
      questionText:
        "Which of the following is a key practice for maintaining data integrity?",
      options: [
        "Storing all data in a single spreadsheet",
        "Only updating records once a year",
        "Implementing regular data validation and audit processes",
        "Restricting data access to a single person",
      ],
      correctAnswer: "Implementing regular data validation and audit processes",
      feedback: {
        correct:
          "Excellent! Regular validation and audits are crucial for catching and correcting errors.",
        incorrect:
          "That's not the best practice. Regular, automated checks are key to maintaining high-quality data.",
      },
    },
    {
      id: 3,
      questionText:
        "What does the 'Trust' pillar of data management primarily relate to?",
      options: [
        "The physical security of data centers",
        "The speed of data retrieval",
        "Residents' and stakeholders' confidence in your data's accuracy",
        "The brand of the software used",
      ],
      correctAnswer:
        "Residents' and stakeholders' confidence in your data's accuracy",
      feedback: {
        correct:
          "That's right! Trust is about ensuring that everyone who relies on your data believes it to be reliable and correct.",
        incorrect:
          "Incorrect. While important, 'Trust' in this context refers to the confidence stakeholders have in the data itself.",
      },
    },
    {
      id: 4,
      questionText:
        "The 'Golden Thread' of building information is a concept primarily focused on:",
      options: [
        "Marketing and brand consistency",
        "Maintaining a complete and accurate digital record of a building's data across its lifecycle",
        "Tracking employee performance on data entry tasks",
        "A premium, high-cost data storage solution",
      ],
      correctAnswer:
        "Maintaining a complete and accurate digital record of a building's data across its lifecycle",
      feedback: {
        correct:
          "Exactly! The Golden Thread is vital for building safety, management, and compliance, ensuring information is always up-to-date.",
        incorrect:
          "That's not its main purpose. The Golden Thread is about having a reliable, single source of truth for all building information.",
      },
    },
    {
      id: 5,
      questionText:
        "Which of these is NOT considered a core pillar of data integrity in housing?",
      options: [
        "Tenant & Household Data",
        "Property Information",
        "Social Media Engagement Metrics",
        "Compliance and Safety Records",
      ],
      correctAnswer: "Social Media Engagement Metrics",
      feedback: {
        correct:
          "Correct! While potentially useful for communications, social media metrics are not a core component of housing data integrity.",
        incorrect:
          "That's incorrect. Tenant, property, and compliance data are all essential pillars.",
      },
    },
  ],
  completionMessage:
    "You've completed the 'Data Integrity Builds Trust' module. You now understand the key principles of maintaining accurate and reliable data in the housing sector.",
  footerText: "© Clarion Housing Learning",
};

export async function getCourseData(): Promise<CourseData> {
  // This is a mock fetch. In a real app, you would fetch from Firestore.
  // We'll simulate a network delay to mimic real-world fetching.
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockCourseData);
    }, 1000);
  });
}
