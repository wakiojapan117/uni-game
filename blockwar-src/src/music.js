// Background music (pattern B, made by bgm/make/*.py: no recordings of anybody else in it). One piece at a time, picked from the state of the match:
// lobby: loop | getting ready: "start", its big beat falls on GO | last seconds: "last", its last beat falls on 0 | nearly won on points: "near", loop | end: win or lose
import lobby from './bgm/lobby.bin'; import start from './bgm/start.bin'; import last from './bgm/last.bin'; import near from './bgm/near.bin'; import win from './bgm/win.bin'; import lose from './bgm/lose.bin';
const RAW = { lobby, start, last, near, win, lose }, VOL = { lobby: .42, start: .85, last: .6, near: .5, win: .95, lose: .95 }, LOOP = { lobby: [.2, 20.2], near: [.2, .2 + 32 * 60 / 140] };
export const GO = 12 * 60 / 124, END = 64 * 60 / 140, NEAR = { tdm: 36, dom: 88 };
export class Music {
  constructor(ac, to) { this.ac = ac; this.v = ac.createGain(); this.v.gain.value = 0; this.v.connect(to); this.b = {}; this.on = null; this.key = ''; for (const k in RAW) { const u = RAW[k]; ac.decodeAudioData(u.buffer.slice(u.byteOffset, u.byteOffset + u.byteLength)).then(b => { this.b[k] = b }, () => { }) } }
  // at: seconds into the piece; below 0 = wait so long
  play(k, key, at = 0, fade = .03) { const { ac } = this, b = this.b[k]; if (!b) return false; this.stop(.35); this.key = key; if (at > b.duration - .1) return true; const s = ac.createBufferSource(), g = ac.createGain(), T = ac.currentTime + Math.max(0, -at), L = LOOP[k]; s.buffer = b; if (L) { s.loop = true;[s.loopStart, s.loopEnd] = L; at = L[0] } g.gain.setValueAtTime(0, T); g.gain.linearRampToValueAtTime(VOL[k], T + (at > .3 ? Math.max(fade, .4) : fade)); s.connect(g); g.connect(this.v); s.start(T, Math.max(0, at)); const o = this.on = { k, s, g, t: T - Math.max(0, at) }; s.onended = () => { g.disconnect(); if (this.on === o) this.on = null }; return true }
  stop(f = .6) { const o = this.on; this.key = ''; if (!o) return; this.on = null; const T = this.ac.currentTime; o.g.gain.cancelScheduledValues(T); o.g.gain.setTargetAtTime(0, T, f / 3); try { o.s.stop(T + f * 1.7) } catch { } }
  // S: state of the match; left: seconds of this phase; goal; my: my side; res: how it ended (-1 draw) or null; vol 0..1
  tick(S, left, my, res, vol) {
    const T = this.ac.currentTime; this.v.gain.setTargetAtTime(document.hidden ? 0 : vol ** 1.5 * 1.5, T, .12); if (vol <= 0) { this.stop(); return }
    const p = S.phase, k = this.key, call = S.mode === 'card' && S.cd?.call;
    if (p === 'lobby') { if (k !== 'lobby') this.play('lobby', 'lobby', 0, 1.5) }
    else if (p === 'pre') { const n = 'start' + S.round; if (k !== n) this.play('start', n, GO - left) }
    else if (p === 'over') { if (res === null) return; if (k !== 'end') this.play(res === my ? 'win' : 'lose', 'end') }
    else if (p === 'play') {
      if (call) { const n = 'call' + call[0]; if (k !== n && call[2] >= 1500) this.play('last', n, END - this.left(call)) }
      else if (k.startsWith('call')) this.stop(.5)
      else if (S.mode === 'snd' ? left < END && !(S.b?.site >= 0) : left < END) { if (k !== 'time' && left > 1) this.play('last', 'time', END - left) }
      else if (k === 'time') this.stop(.4) // the bomb is down: its beeps must be heard
      else if (NEAR[S.mode] && Math.max(...S.score) >= NEAR[S.mode]) { if (k !== 'near') this.play('near', 'near') }
      else if (S.mode === 'snd' && k.startsWith('start') && this.on && T - this.on.t > GO + 3) { const n = this.key; this.stop(2.5); this.key = n } // no second life: steps count
    } else if (k) this.stop(.5)
  }
}
