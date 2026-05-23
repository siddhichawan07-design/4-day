const reasons = [

"The way you make ordinary days feel softer 🌙",

"Your random excitement over tiny things ✨",

"How safe conversations feel with you 🫀",

"The way your voice calms my mind 🌧️",

"Because even silence feels comfortable with you",

"The way you care without making it obvious",

"You always listen to all my problems",

"The comfort i feel when you stay",

"The way you slowly became home",

"Because life genuinely feels better with you in it ✨",

"Your random cute anger 😭",

"The way you remember small things about me",

"Because you understand me differently",

"The way you always hold me in every situations",

"The way you never giveup on me",

"Your existence became part of my peace 🌌"

];

let usedReasons = [];

function newReason(){

  const reason =
  document.getElementById('reason');

  const button =
  document.getElementById('reasonBtn');

  // remove already used reasons

  const remainingReasons =

  reasons.filter(r =>
  !usedReasons.includes(r));

  // 🌙 when all reasons finish

  if(remainingReasons.length === 0){

    reason.innerHTML =

    "And maybe after all these reasons...<br><br>the biggest one is simply that life feels happier with you in it. 🫀✨";

    button.style.display = 'none';

    return;
  }

  // pick random unused reason

  const randomReason =

  remainingReasons[
  Math.floor(
  Math.random() *
  remainingReasons.length)
  ];

  usedReasons.push(randomReason);

  reason.style.opacity = 0;

  setTimeout(() => {

    reason.innerHTML = randomReason;

    reason.style.opacity = 1;

  }, 250);
}