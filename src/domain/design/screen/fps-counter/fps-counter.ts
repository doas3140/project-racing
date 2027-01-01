import './fps-counter.css'

/** Shows how many pictures per second the players really see, and the longest wait between two pictures. */
export function createFpsCounter() {
  const root = document.createElement('div')
  root.className = 'fps'
  root.innerHTML = '<strong>–</strong> FPS<br><span></span>'
  const number = root.querySelector('strong')!, wait = root.querySelector('span')!
  let began = 0, last = 0, pictures = 0, longest = 0
  /** Call this once for every picture. */
  function count(seconds: number) {
    if (!last || seconds - last > 1) { began = last = seconds; pictures = longest = 0; return }      // The page was hidden, or it just started
    pictures++
    longest = Math.max(longest, seconds - last)
    last = seconds
    if (seconds - began < 0.5) return
    const fps = Math.round(pictures / (seconds - began))
    number.textContent = String(fps)
    wait.textContent = 'longest wait ' + Math.round(longest * 1000) + ' ms'
    root.dataset.speed = fps < 24 ? 'bad' : fps < 28 ? 'slow' : 'good'
    began = seconds; pictures = longest = 0
  }
  return { root, count }
}
