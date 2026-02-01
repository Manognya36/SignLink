const SIGNS = [
  {img:'static/images/learning/bad.png', answer:'BAD'},
  {img:'static/images/learning/call.png', answer:'CALL'},
  {img:'static/images/learning/friend.png', answer:'FRIEND'},
  {img:'static/images/learning/stop.png', answer:'STOP'},
  {img:'static/images/learning/good.png', answer:'GOOD'},
  {img:'static/images/learning/hello.png', answer:'HELLO'},
  {img:'static/images/learning/help.png', answer:'HELP'},
  {img:'static/images/learning/no.png', answer:'NO'},
  {img:'static/images/learning/yes.png', answer:'YES'},
  {img:'static/images/learning/ok.png', answer:'OK'}
];

let qi = 0, score = 0;
let usedIndexes = [];

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function renderQ() {
  if (usedIndexes.length === SIGNS.length) {
    finishQuiz();
    return;
  }

  // pick random unused index
  let idx;
  do { idx = Math.floor(Math.random() * SIGNS.length); } while (usedIndexes.includes(idx));
  usedIndexes.push(idx);

  const q = SIGNS[idx];
  document.getElementById('qimg').src = q.img;
  const opts = document.getElementById('options');
  opts.innerHTML = '';

  const shuffledOpts = shuffle(SIGNS.map(s => s.answer)).slice(0, 4);
  if (!shuffledOpts.includes(q.answer)) shuffledOpts[Math.floor(Math.random() * 4)] = q.answer;

  shuffledOpts.forEach(o => {
    const b = document.createElement('button');
    b.className = 'option-btn';
    b.innerText = o;
    b.onclick = () => {
      Array.from(opts.children).forEach(x => x.disabled = true);
      if (o === q.answer) {
        b.classList.add('correct');
        document.getElementById('feedback').innerText = '✅ Correct!';
        score++;
      } else {
        b.classList.add('wrong');
        document.getElementById('feedback').innerText = '❌ Wrong — Answer: ' + q.answer;
      }
      document.getElementById('nextq').disabled = false;
    };
    opts.appendChild(b);
  });

  document.getElementById('nextq').disabled = true;
  document.getElementById('feedback').innerText = '';
}

document.getElementById('nextq').addEventListener('click', () => {
  renderQ();
});

async function finishQuiz() {
  const user = localStorage.getItem('currentUser');
  if (!user) return alert('Not logged in');

  const prog = await fetch('/api/get_progress/' + user).then(r => r.json());
  prog.quizzes_completed = (prog.quizzes_completed || 0) + 1;
  prog.quiz_history = prog.quiz_history || [];
  prog.quiz_history.push({
    date: new Date().toISOString(),
    score: score,
    total: SIGNS.length
  });

  await fetch('/api/update_progress', {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify({
      username: user,
      words_learned: prog.words_learned || 0,
      quizzes_completed: prog.quizzes_completed,
      quiz_history: prog.quiz_history
    })
  });

  alert(`🎉 Quiz Complete! You scored ${score}/${SIGNS.length}`);
  window.location.href = 'progress.html';
}

renderQ();
