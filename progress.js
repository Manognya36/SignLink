// progress.js
function updateProgress(type, id) {
  const user = localStorage.getItem('currentUser') || 'guest';
  const key = `${user}_progress`;
  const data = JSON.parse(localStorage.getItem(key)) || { lessons: {}, quizzes: {} };

  if (type === "lesson") data.lessons[id] = true;
  else if (type === "quiz") data.quizzes[id] = true;

  localStorage.setItem(key, JSON.stringify(data));
}

function getProgress() {
  const user = localStorage.getItem('currentUser') || 'guest';
  return JSON.parse(localStorage.getItem(`${user}_progress`)) || { lessons: {}, quizzes: {} };
}

function markCompletedButtons() {
  const progress = getProgress();
  document.querySelectorAll('[data-type][data-id]').forEach(btn => {
    const type = btn.getAttribute('data-type');
    const id = btn.getAttribute('data-id');
    const completed = progress[type + 's']?.[id];
    if (completed) {
      btn.classList.add('completed');
      btn.textContent += " ✓";
    }
  });
}
