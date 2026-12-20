let audioCtx;
function playNote(freq, start, duration) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.frequency.value = freq; osc.type ='sine';
    gain.gain.setValueAtTime(0.3, audioCtx.currentTime + start);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + start + duration);
    osc.start(audioCtx.currentTime + start);
    osc.stop(audioCtx.currentTime + start + duration);
}
function playHappyBithday(){
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const notes = [
        [392,0],[392,0.5],[440,1],[392,1.5],[523.25,2],[493.88,2.75],
        [392,3],[392,3.5],[440,4],[392,4.5],[587.33,5],[523.25,5.75],
        [392,6],[392,6.5],[659.25,7],[698.46,7.5],[587.33,8],[523.25,8.5],[493.88,9],[440,9.5],
        [523.25,10],[523.25,10.5],[523.25,11],[587.33,11.5],[523.25,12],[493.88,12.5],[440,13],[392,13.5]
    ];
    notes.forEach(([f,s]) => playNote(f, s, 0.6));
        
}
function createConfetti(){
    const colors = ['#ff0','#f00','#0f0','#00f','#f0f','#0ff','#fff'];
    for(let i=0;i<80;i++){
      const c = document.createElement('div');
      c.className='confetti';
      c.style.left = Math.random()*100+'vw';
      c.style.background = colors[Math.floor(Math.random()*colors.length)];
      c.style.animationDuration = (2+Math.random()*3)+'s';
      document.body.appendChild(c);
      setTimeout(()=>c.remove(), 5000);
    }
  }
  function startBirthday() {
  const song = document.getElementById("song");
  song.play();
  document.getElementById("lyrics").innerText = "Happy birthday to you Chinaza! 🎶";
}
