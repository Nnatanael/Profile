// Mock data for portfolio

// Mock projects - template for future use
export const mockProjects = [
  {
    title: 'Real-time Data Pipeline',
    description: 'Designed and implemented a scalable data pipeline processing real-time transactions from multiple store locations using Apache Kafka and AWS Lambda.',
    technologies: ['Python', 'Apache Kafka', 'AWS Lambda', 'PostgreSQL']
  },
  {
    title: 'ETL Automation Framework',
    description: 'Built an automated ETL framework that reduced data processing time by 60% using Apache Airflow and optimized SQL queries.',
    technologies: ['Python', 'Apache Airflow', 'Oracle', 'FastAPI']
  },
  {
    title: 'Data Quality Monitoring System',
    description: 'Developed a comprehensive data quality monitoring system to ensure data integrity across multiple data sources and pipelines.',
    technologies: ['Python', 'Flask', 'PostgreSQL', 'RabbitMQ']
  }
];

// Mock contact form submission
export const mockContactSubmit = async (formData) => {
  // Simulate API call delay
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Contact form submitted (MOCK):', formData);
      resolve({
        success: true,
        message: 'Message received! (This is a mock submission)'
      });
    }, 1000);
  });
};

// Future backend integration notes:
// - Replace mockProjects with API call to /api/projects
// - Replace mockContactSubmit with actual POST to /api/contact
// - Add authentication if needed for project management