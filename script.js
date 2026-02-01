let model, webcam, maxPredictions;
let lastDetected = null;
let detectionCooldown = false;

async function init() {
  const modelURL = "model/model.json";
  const metadataURL = "model/metadata.json";
  const container = document.getElementById('webcam');

  try {
    model = await tmImage.load(modelURL, metadataURL);
    maxPredictions = model.getTotalClasses();
  } catch (e) {
    console.error(e);
    container.innerText = "Model not found. Please add your Teachable Machine exported model to /model";
    return;
  }

  webcam = new tmImage.Webcam(480, 360, true);
  await webcam.setup();
  await webcam.play();
  container.innerHTML = '';
  container.appendChild(webcam.canvas);
  window.requestAnimationFrame(loop);
}

async function loop() {
  webcam.update();
  await predict();
  window.requestAnimationFrame(loop);
}

async function predict() {
  if (!model || !webcam) return;

  const preds = await model.predict(webcam.canvas);
  preds.sort((a, b) => b.probability - a.probability);
  const best = preds[0];

  if (best.probability > 0.8) {
    const detected = best.className.toUpperCase();

    // Only update when the word actually changes
    if (detected !== lastDetected) {
      showTranslation(detected);
      lastDetected = detected;

      // small cooldown to prevent flicker
      detectionCooldown = true;
      setTimeout(() => {
        detectionCooldown = false;
      }, 800);
    }
  }
}

function showTranslation(word) {
  const area = document.getElementById('translation-area');
  if (!area) return;

  // ✅ Show only the latest word, replacing old text
  area.innerText = word;
}
