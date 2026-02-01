(async function () {
  const user = localStorage.getItem('currentUser');
  if (!user) return;

  try {
    const prog = await fetch('/api/get_progress/' + user).then(r => r.json());
    document.getElementById('words').innerText = prog.words_learned || 0;
    document.getElementById('quizzes').innerText = prog.quizzes_completed || 0;

    const history = prog.quiz_history || [];
    let totalScore = 0;
    history.forEach(h => totalScore += h.score / h.total);
    const avg = history.length ? Math.round((totalScore / history.length) * 100) : 0;
    document.getElementById('avg').innerText = avg + "%";

    // ✅ QUIZ PERFORMANCE GRAPH (Line)
    const ctx1 = document.getElementById('progressChart').getContext('2d');
    const quizLabels = history.map((_, i) => `Quiz ${i + 1}`);
    const quizScores = history.map(h => (h.score / h.total) * 100);

    new Chart(ctx1, {
      type: 'line',
      data: {
        labels: quizLabels,
        datasets: [{
          label: 'Quiz Scores (%)',
          data: quizScores,
          borderColor: '#00BFFF',
          backgroundColor: 'rgba(0, 191, 255, 0.1)',
          fill: true,
          tension: 0.4,
          pointRadius: 5,
          pointBackgroundColor: '#007BFF',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: true, labels: { color: 'white' } },
          title: {
            display: true,
            text: 'Quiz Performance (Line Graph)',
            color: 'white',
            font: { size: 16, weight: 'bold' }
          }
        },
        scales: {
          x: {
            title: { display: true, text: 'Quiz Number', color: 'white' },
            ticks: { color: 'white', stepSize: 10 },
            grid: { color: 'rgba(255,255,255,0.1)' },
            beginAtZero: true
          },
          y: {
            beginAtZero: true,
            max: 100,
            title: { display: true, text: 'Score (%)', color: 'white' },
            ticks: { color: 'white', stepSize: 10 },
            grid: { color: 'rgba(255,255,255,0.1)' }
          }
        }
      }
    });

    // ✅ WORDS LEARNED GRAPH (Line)
    const ctx2 = document.getElementById('wordsChart').getContext('2d');
    const totalWords = prog.words_learned || 0;
    const wordsData = [];
    const step = 10;
    for (let i = 0; i <= totalWords; i += step) {
      wordsData.push(i);
    }

    new Chart(ctx2, {
      type: 'line',
      data: {
        labels: wordsData.map((_, i) => `Step ${i * step}`),
        datasets: [{
          label: 'Words Learned',
          data: wordsData,
          borderColor: '#32CD32',
          backgroundColor: 'rgba(50,205,50,0.1)',
          fill: true,
          tension: 0.4,
          pointRadius: 5,
          pointBackgroundColor: '#00FF7F',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: true, labels: { color: 'white' } },
          title: {
            display: true,
            text: 'Words Learned (Line Graph)',
            color: 'white',
            font: { size: 16, weight: 'bold' }
          }
        },
        scales: {
          x: {
            title: { display: true, text: 'Learning Steps (x10)', color: 'white' },
            ticks: { color: 'white', stepSize: 10 },
            grid: { color: 'rgba(255,255,255,0.1)' },
            beginAtZero: true
          },
          y: {
            beginAtZero: true,
            title: { display: true, text: 'Words Learned', color: 'white' },
            ticks: { color: 'white', stepSize: 10 },
            grid: { color: 'rgba(255,255,255,0.1)' }
          }
        }
      }
    });

    // ✅ QUIZ HISTORY TABLE
    const tbody = document.querySelector('#historyTable tbody');
    tbody.innerHTML = history.map((h, i) =>
      `<tr>
        <td>Quiz ${i + 1}</td>
        <td>${h.score}</td>
        <td>${h.total}</td>
      </tr>`
    ).join('');

  } catch (e) {
    console.warn("Error loading progress:", e);
  }
})();
