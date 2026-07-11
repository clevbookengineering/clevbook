class TimerTemplate {
  constructor(interval, initial, final) {
    this.interval = interval;
    this.initial = initial;
    this.final = final;
  }

  async count() {
    const counter = setInterval(() => {
      let cachedInitial = this.initial;
      this.initial++;
      console.log("count " + cachedInitial);
      if (cachedInitial >= 20) {
        clearInterval(counter);
      }
    }, this.interval);
    return counter;
  }
}

let i = 0;
const counter = setInterval(() => {
  let inI = i;
  i++;
  console.log("Count " + inI);
  if (inI > 20) clearInterval(counter);
}, 1000);

console.log(counter);
