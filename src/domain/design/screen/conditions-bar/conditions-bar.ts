import './conditions-bar.css'
import type { Conditions } from '../../../conditions/conditions.ts'
import * as roads from '../../../conditions/road/api.ts'
import * as timeOfDay from '../../../conditions/weather/time-of-day/api.ts'
import * as weathers from '../../../conditions/weather/api.ts'

const CLOUD = '<path d="M27 62a16 16 0 0 1 2-32 21 21 0 0 1 40-2 17 17 0 0 1 4 34z" fill="#bccbe4" stroke="#1f2740" stroke-width="5" stroke-linejoin="round"/>'
const ICONS = {
  sun: '<g stroke="#ff9d1f" stroke-width="7" stroke-linecap="round">' + Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5; return '<path d="M' + (50 + Math.cos(a) * 36) + ' ' + (50 + Math.sin(a) * 36) + 'L' + (50 + Math.cos(a) * 44) + ' ' + (50 + Math.sin(a) * 44) + '"/>' }).join('') + '</g><circle cx="50" cy="50" r="24" fill="#ffcf33" stroke="#1f2740" stroke-width="5"/>',
  sunset: '<path d="M22 62a28 28 0 0 1 56 0z" fill="#ff9c46" stroke="#1f2740" stroke-width="5"/><path d="M10 74h80M26 86h48" stroke="#e0632c" stroke-width="6" stroke-linecap="round"/>',
  moon: '<path d="M62 14a38 38 0 1 0 26 54A32 32 0 0 1 62 14z" fill="#ffe08a" stroke="#1f2740" stroke-width="5" stroke-linejoin="round"/>',
  rain: CLOUD + '<path d="M32 74l-6 14M52 74l-6 14M72 74l-6 14" stroke="#3b94f0" stroke-width="7" stroke-linecap="round"/>',
  snow: CLOUD + '<g fill="#fff" stroke="#1f2740" stroke-width="3"><circle cx="30" cy="78" r="6"/><circle cx="52" cy="86" r="6"/><circle cx="72" cy="76" r="6"/></g>',
  fog: CLOUD + '<path d="M20 76h60M30 88h42" stroke="#9a9c98" stroke-width="6" stroke-linecap="round"/>',
  sand: '<path d="M10 34h58a11 11 0 1 0-11-11M8 52h78M20 70h60M34 86h34" fill="none" stroke="#c98a3c" stroke-width="8" stroke-linecap="round"/>',
  wind: '<path d="M12 36h46a13 13 0 1 0-13-13M12 54h64a13 13 0 1 1-13 13M12 72h32a11 11 0 1 1-11 11" fill="none" stroke="#1f2740" stroke-width="7" stroke-linecap="round"/>',
}
const iconFor = (name: string): keyof typeof ICONS => name === 'Snow' ? 'snow' : name === 'Sandstorm' || name === 'Dusty' ? 'sand' : /rain/i.test(name) ? 'rain' : /fog/i.test(name) ? 'fog' : name === 'Windy' ? 'wind' : name === 'Sunset' ? 'sunset' : name === 'Clear night' ? 'moon' : 'sun'

/** The bar at the top: the weather now, the air, the forecast and the road. Both players share it. */
export function createConditionsBar() {
  const root = document.createElement('div')
  root.className = 'conditions-bar'
  const row = (name: string) => '<div class="row"><span>' + name + '</span><i class="meter ' + name.toLowerCase() + '"><b></b></i><span class="value"></span></div>'
  root.innerHTML = '<section class="now"><svg viewBox="0 0 100 100" aria-hidden="true"></svg><div><strong></strong><time></time></div></section>'
    + '<section class="air"><div class="line"><span>Air</span><span class="temperature"></span></div><div class="line"><span>Humidity</span><span class="humidity"></span></div><i class="meter"><b></b></i></section>'
    + '<section class="forecast"><em><strong>Forecast</strong>next minute</em><div>' + row('Fog') + row('Rain') + row('Wind') + '</div></section>'
    + '<section class="road"><div class="line"><span>Road</span><strong></strong></div><i class="meter"><b></b></i><div class="line small"><span class="ground">Asphalt</span><span class="asphalt"></span></div></section>'
  const find = (selector: string) => root.querySelector(selector) as HTMLElement
  const icon = find('.now svg'), name = find('.now strong'), time = find('.now time'), temperature = find('.temperature'), humidity = find('.humidity'), humidityBar = find('.air b'), road = find('.road strong'), roadBar = find('.road b'), asphalt = find('.asphalt')
  const rows = ['fog', 'rain', 'wind'].map(kind => ({ kind: kind as 'fog' | 'rain' | 'wind', bar: find('.' + kind + ' b'), value: find('.' + kind + ' + .value') }))
  const names = [...root.querySelectorAll<HTMLElement>('.row > span:first-child')], groundName = find('.ground')
  let shown = ''
  const text = (element: HTMLElement, value: string) => { if (element.textContent !== value) element.textContent = value }
  function update({ weather, forecast, road: ground }: Conditions) {
    const { wetness: wet, temperature: heat } = ground
    const desert = weather.climate === 'desert', now = weathers.describe(weather)
    text(names[0], desert ? 'Sand' : 'Fog'); names[1].parentElement!.hidden = desert; text(groundName, desert ? 'Ground' : 'Asphalt')
    if (now !== shown) { shown = now; icon.innerHTML = ICONS[iconFor(now)] }
    text(name, now); text(time, timeOfDay.clock(weather.hour))
    text(temperature, Math.round(forecast.temperature) + ' °C'); text(humidity, Math.round(forecast.humidity) + '%'); humidityBar.style.width = forecast.humidity + '%'
    for (const { kind, bar, value } of rows) { bar.style.width = forecast[kind] + '%'; text(value, String(Math.round(forecast[kind]))) }
    text(road, desert ? 'Sand' : roads.describe(ground)); road.dataset.wet = String(wet >= 12); roadBar.style.width = wet + '%'; text(asphalt, Math.round(heat) + ' °C')
  }
  return { root, update }
}
