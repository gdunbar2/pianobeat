// going to have QWER be the drum set, going to bring in either notes played by keyPressed or bring in samples from a song to make a unique beat. Will have some form of visualization, likely mimicking. LogicPro or GarageBand interface. I wat to have things lighting up or moving when each key is pressed based on the note or beat, or the frequency
let synth;
let sound;
let amp;
let fft;
let PolySynth,distortion, distSlider;

function preload() {
  clap = loadSound("clap.wav");
  kick = loadSound("kick.wav");
  snare = loadSound("snare.wav");
  hihat = loadSound("HiHat.wav");
}

function setup() {
  createCanvas(400, 400);
  
  //synth
  synth = new p5.PolySynth();

  //fft

  fft = new p5.FFT();
  amp = new p5.Amplitude();
  // Create Oscillator
  osc = new p5.Oscillator("sine");
  // Initialize FFT
  fft = new p5.FFT();
  osc.start();
  osc.amp(0); // Start silent
}

function draw() {
  background("pink");
  // Get waveform data
  let waveform = fft.waveform();

  fill("pink");
  stroke("black");
  beginShape();
  for (let i = 0; i < waveform.length; i++) {
    // Map array index to canvas width and amplitude to height
    let x = map(i, 0, waveform.length, 0, width);
    let y = map(waveform[i], -1, 1, 0, height);
    vertex(x, y);
  }
  endShape();
  // Beat Maker
  push();
  noFill();
  rect(10, 10, 60, 30);
  textSize(10);
  text("Q for Kick", 17, 25);
  rect(70, 10, 60, 30);
  textSize(10);
  text("W for Snare", 74, 25);
  rect(130, 10, 60, 30);
  textSize(10);
  text("E for HiHat", 136, 25);
  rect(190, 10, 60, 30);
  textSize(10);
  text("R for Clap", 197, 25);

  //MIDI Keyboard
  //-------white keys
  textSize(15);
  rect(40, 340, 30, 50);
  text("Z", 50, 370);
  rect(80, 340, 30, 50);
  text("X", 90, 370);
  rect(120, 340, 30, 50);
  text("C", 130, 370);
  rect(160, 340, 30, 50);
  text("V", 170, 370);
  rect(200, 340, 30, 50);
  text("B", 210, 370);
  rect(240, 340, 30, 50);
  text("N", 250, 370);
  rect(280, 340, 30, 50);
  text("M", 290, 370);
  rect(320, 340, 30, 50);
  text(",", 332, 370);
  //------ black keys
  rect(60, 285, 30, 50);
  text("S", 70, 315);
  rect(100, 285, 30, 50);
  text("D", 110, 315);
  rect(180, 285, 30, 50);
  text("D", 190, 315);
  rect(220, 285, 30, 50);
  text("H", 230, 315);
  rect(260, 285, 30, 50);
  text("J", 270, 315);
  pop();
}
function keyTyped() {
  userStartAudio();

  if (key === "q") {
    amp.setInput(sound);
    kick.play();
  }

  if (key === "w") {
    amp.setInput(snare);
    snare.play();
  }
  if (key === "e") {
    amp.setInput(hihat);
    hihat.play();
  }

  if (key === "r") {
    amp.setInput(clap);
    clap.play();
  }

  //MIDI
  if (key === "z") {
    synth.play("C4", 0.5, 0, 0.5);
  }
  if (key === "s") {
    synth.play("C#4", 0.5, 0, 0.5);
  }
  if (key === "x") {
    synth.play("D4", 0.5, 0, 0.5);
  }
  if (key === "c") {
    synth.play("E4", 0.5, 0, 0.5);
  }
  if (key === "v") {
    synth.play("F4", 0.5, 0, 0.5);
  }
  if (key === "b") {
    synth.play("G4", 0.5, 0, 0.5);
  }
  if (key === "n") {
    synth.play("A5", 0.5, 0, 0.5);
  }
  if (key === "m") {
    synth.play("B5", 0.5, 0, 0.5);
  }
  if (key === ",") {
    synth.play("C5", 0.5, 0, 0.5);
  }
  if (key === "d") {
    synth.play("D#4", 0.5, 0, 0.5);
  }
  if (key === "g") {
    synth.play("F#4", 0.5, 0, 0.5);
  }
  if (key === "h") {
    synth.play("G#4", 0.5, 0, 0.5);
  }
  if (key === "j") {
    synth.play("A#5", 0.5, 0, 0.5);
  }
}
