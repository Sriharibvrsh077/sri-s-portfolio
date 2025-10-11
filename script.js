AOS.init();

// Project Descriptions (Brief)
const projectDescriptions = {
  "aquabot-trash-collector": {
    title: "AI-Powered Robotic Trash Collector",
    description: "An AI-powered robotic system that autonomously detects and collects floating trash in water bodies using YOLOv5 for object detection. Features autonomous navigation, manual control via keyboard, and live camera feed with bounding boxes."
  },
  "visitor-counter": {
    title: "Visitor Counter Using Ultrasonic Sensors",
    description: "An Arduino-based automated visitor counter that tracks entries and exits in real-time using ultrasonic sensors, a servo motor gate, and a 7-segment display. Accurately monitors occupancy and prevents false positives."
  },
  "auto-power-bill-bot": {
    title: "Automated Power Control and Electricity Bill Prediction Bot Using LLM",
    description: "A smart system that predicts electricity bills using historical data and provides energy-saving suggestions. Combines AI and ML techniques to help users optimize energy consumption effectively."
  },
  "rag-voice-assistant": {
    title: "RAG-Enhanced Voice Assistant",
    description: "A speech-to-speech AI assistant powered by Whisper ASR, FAISS for context retrieval, FLAN-T5 for response generation, and Coqui TTS for speech synthesis. Interacts through a Gradio web interface for real-time answers."
  }
};

// Fetch GitHub Repos
fetch('https://api.github.com/users/sriharibvrsh077/repos')
  .then(response => response.json())
  .then(data => {
    const projectsContainer = document.getElementById('projects-list');

    // Display only repos that exist in projectDescriptions
    Object.keys(projectDescriptions).forEach(key => {
      const repo = data.find(r => r.name.toLowerCase() === key.toLowerCase());

      const projectCard = document.createElement('div');
      projectCard.className = 'bg-white/20 dark:bg-gray-800/60 rounded-xl shadow-lg overflow-hidden transform hover:scale-105 hover:shadow-2xl transition p-6';

      projectCard.innerHTML = `
        <h3 class="text-xl font-semibold mb-2 text-white">${projectDescriptions[key].title}</h3>
        <p class="text-gray-200">${projectDescriptions[key].description}</p>
        <a href="${repo ? repo.html_url : '#'}" class="text-blue-300 font-semibold mt-2 inline-block hover:underline">View on GitHub</a>
      `;

      projectsContainer.appendChild(projectCard);
    });
  })
  .catch(error => console.error('Error fetching GitHub repositories:', error));
