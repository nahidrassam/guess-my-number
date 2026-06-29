import 'core-js/stable';
import 'regenerator-runtime/runtime';

function randomNumber() {
  return Math.trunc(Math.random() * 20) + 1;
}
let secretNumber = randomNumber();

let score = 20;

const displayMessage = function (message) {
  document.querySelector('.message').textContent = message;
};
document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);
  console.log(guess, typeof guess);

  if (score > 1) {
    if (guess === secretNumber) {
      displayMessage(`Correct Number 🎉`);
      document.querySelector('body').style.backgroundColor = '#60b347';
      document.querySelector('.number').textContent = secretNumber;

      if (document.querySelector('.highscore').textContent < score)
        document.querySelector('.highscore').textContent = score;
    } else if (guess !== secretNumber) {
      guess > secretNumber
        ? displayMessage(`📈 too high!`)
        : displayMessage(`📉 too low!`);
      score--;
      document.querySelector('.score').textContent = score;
    } else {
      score--;
      document.querySelector('.score').textContent = score;
      displayMessage(`GAME OVER 😭`);
    }
  }
});

document.querySelector('.again').addEventListener('click', function () {
  secretNumber = randomNumber();
  score = 20;
  document.querySelector('.score').textContent = score;
  displayMessage(`Start guessing...`);
  document.querySelector('.guess').value = ``;
  document.querySelector('.number').textContent = `?`;
  document.querySelector('body').style.backgroundColor = '#222';
});
