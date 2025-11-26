const feedQuestion = document.getElementById("feed-question");
const feedAnswers = document.getElementById("feed-answers");

const feedData = [
  {
    question: "What small habit instantly improves your morning?",
    answers: [
      {
        perspective: "Night-shift nurse",
        text: "I open the blinds before bed so sunrise forces me up gently."
      },
      {
        perspective: "Remote engineer",
        text: "I leave a single question to solve from the night before. Momentum beats motivation."
      },
      {
        perspective: "Parent of twins",
        text: "I prep a 'questions bowl' for the kids. We answer one together before breakfast."
      }
    ]
  },
  {
    question: "How do you keep friendships thriving across distance?",
    answers: [
      {
        perspective: "Military spouse",
        text: "We rotate who picks a theme for our weekly 7-minute voice note."
      },
      {
        perspective: "Grad student abroad",
        text: "I mail disposable cameras to friends. They return them whenever—they become shared timelines."
      },
      {
        perspective: "Salsa instructor",
        text: "I host 'bad idea brainstorms' on video. Laughing together keeps the thread alive."
      }
    ]
  },
  {
    question: "What do you listen to when you need calm but not silence?",
    answers: [
      {
        perspective: "Archivist",
        text: "Digitized whale songs layered under vinyl crackle. It feels timeless."
      },
      {
        perspective: "Hospital chaplain",
        text: "Field recordings of rain on different roofs. Tin roofs are grounding."
      },
      {
        perspective: "Startup founder",
        text: "Public-library ambience. The subtle page turns remind me I'm not alone."
      }
    ]
  },
  {
    question: "How do you make asking for help feel less intimidating?",
    answers: [
      {
        perspective: "High school teacher",
        text: "I script the first sentence ahead of time so the conversation starts warm."
      },
      {
        perspective: "Industrial designer",
        text: "I offer a 'trade'—you help me with ideation, I cook you dinner. It feels collaborative."
      },
      {
        perspective: "Community organizer",
        text: "We normalize it by sharing weekly 'help wanted' lists. Everyone posts, everyone gives."
      }
    ]
  }
];

let feedIndex = 0;

const renderFeed = () => {
  const entry = feedData[feedIndex];
  feedQuestion.textContent = entry.question;
  feedAnswers.innerHTML = entry.answers
    .map(
      (answer) => `
        <article class="feed-answer">
          <div class="answer-label">${answer.perspective}</div>
          <p>${answer.text}</p>
        </article>
      `
    )
    .join("");
  feedIndex = (feedIndex + 1) % feedData.length;
};

renderFeed();
setInterval(renderFeed, 7000);

