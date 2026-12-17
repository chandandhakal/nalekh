import { HandRenderer } from './hand-renderer.js';
import { finger, needsShift, physicalKey } from './layouts.js';

const NS = 'http://www.w3.org/2000/svg';
const homeKeys = ['a', 's', 'd', 'f', ' ', 'j', 'k', 'l', ';', ' '];
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
const smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const rotatePoint = (point, pivot, angle) => {
  const x = point.x - pivot.x, y = point.y - pivot.y;
  return { x: pivot.x + x * Math.cos(angle) - y * Math.sin(angle), y: pivot.y + x * Math.sin(angle) + y * Math.cos(angle) };
};
const node = (name, attrs = {}) => {
  const element = document.createElementNS(NS, name);
  for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, value);
  return element;
};

// Persistent SVG: only its geometry changes, so rapid input never remounts the hands.
export class HandGuide {
  constructor(stage, keyboard, svg) {
    this.stage = stage;
    this.keyboard = keyboard;
    this.svg = svg;
    this.renderer = new HandRenderer(stage);
    this.enabled = true;
    this.expected = '';
    this.platform = 'windows';
    this.points = [];
    this.palmMotion = [{x:0,y:0,angle:0},{x:0,y:0,angle:0}];
    this.lastTime = null;
    this.frame = null;
    this.press = null;
    this.reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    this.parts = [];
    this.palms = [];
    this.creases = [];
    for (const side of ['left', 'right']) {
      const group = node('g', { class: `ghost-hand ${side}-ghost-hand` });
      const palm = node('path', { class: 'ghost-palm' });
      group.append(palm);
      this.palms.push(palm);
      const crease = node('path', { class: 'ghost-crease' });
      group.append(crease);
      this.creases.push(crease);
      const ids = side === 'left' ? [0, 1, 2, 3, 4] : [8, 7, 6, 5, 9];
      for (const id of ids) {
        const digit = node('g', { class: 'ghost-digit', 'data-finger': id });
        const body = node('path', { class: 'ghost-finger' });
        const joint = node('path', { class: 'ghost-joint' });
        const nail = node('ellipse', { class: 'ghost-nail' });
        const contact = node('circle', { class: 'ghost-contact', r: 0 });
        digit.append(body, joint, nail, contact);
        group.append(digit);
        this.parts[id] = { digit, body, joint, nail, contact };
      }
      svg.append(group);
    }
    this.resize = new ResizeObserver(() => { this.points = []; this.schedule(); });
    this.resize.observe(stage);
    this.reducedMotion.addEventListener('change', () => this.schedule());
  }

  setHint(key, { enabled, platform } = {}) {
    this.expected = key || '';
    if (enabled !== undefined) this.enabled = enabled;
    if (platform) this.platform = platform;
    this.svg.toggleAttribute('hidden', !this.enabled);
    if(this.renderer.ready)this.renderer.canvas.hidden=!this.enabled;
    this.stage.classList.toggle('hands-visible', this.enabled);
    if (!this.enabled) this.cancel();
    else this.schedule();
  }

  cancel() {
    this.press = null;
    if (this.frame !== null) cancelAnimationFrame(this.frame);
    this.frame = null;
  }

  reset() {
    this.cancel();
    this.points = [];
    this.schedule();
  }

  pressKey(key, correct = true, demo = false) {
    if (!this.enabled) return;
    this.press = { key, correct, demo, start: performance.now(), duration: demo ? 1300 : 310 };
    this.schedule();
  }

  schedule() {
    if (this.enabled && this.frame === null) this.frame = requestAnimationFrame(time => this.draw(time));
  }

  geometry() {
    const rect = this.stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    const keys = new Map();
    for (const el of this.keyboard.querySelectorAll('[data-key], [data-action="backspace"], [data-hand-key]')) {
      const bounds = el.getBoundingClientRect();
      const key = el.dataset.handKey || (el.dataset.action === 'backspace' ? 'Backspace' : physicalKey(el.dataset.key));
      keys.set(key, { x: bounds.left - rect.left + bounds.width / 2, y: bounds.top - rect.top + bounds.height / 2, width: bounds.width, height: bounds.height });
    }
    if (!keys.has('f') || !keys.has(' ')) return null;
    return { rect, keys, width: keys.get('f').width, height: keys.get('f').height };
  }

  draw(time) {
    this.frame = null;
    if (!this.enabled) return;
    const geo = this.geometry();
    if (!geo) return;
    const { keys, rect, width: w, height: h } = geo;
    const dt = clamp((time - (this.lastTime ?? time - 16.67)) / 1000, .001, .032);
    this.lastTime = time;
    let demoReach = 1;
    this.svg.setAttribute('viewBox', `0 0 ${rect.width} ${rect.height}`);
    this.renderer.begin(rect.width,rect.height);
    const space = keys.get(' ');
    const homes = homeKeys.map((key, id) => ({ ...keys.get(key), ...(key === ' ' ? { x: id === 4 ? keys.get('f').x+w*.8 : keys.get('j').x-w*.8 } : {}) }));
    let key = this.expected;
    let tap = 0;
    let wrong = false;
    let animating = false;
    if (this.press) {
      const age = time - this.press.start;
      if (age < this.press.duration) {
        key = this.press.key;
        wrong = !this.press.correct;
        const progress = age / this.press.duration;
        if (this.press.demo) {
          demoReach = smooth((progress - .10) / .28) * (1 - smooth((progress - .73) / .20));
          tap = smooth((progress - .39) / .10) * (1 - smooth((progress - .53) / .16));
        } else {
          tap = smooth(progress / .22) * (1 - smooth((progress - .32) / .55));
        }
        if (this.reducedMotion.matches) tap = 0;
        animating = true;
      } else this.press = null;
    }
    let active = key === 'Backspace' ? 8 : finger(key);
    let targetKey = key === 'Backspace' ? key : physicalKey(key);
    // The right thumb types Space. The left thumb stays comfortably at rest.
    if (key === ' ') active = 9;
    if (key === 'ª' && this.platform === 'mac') { active = 7; targetKey = '9'; }
    const targets = homes.map(point => ({ x: point.x, y: point.y }));
    const target = keys.get(targetKey);
    if (target && active >= 0) {
      targets[active] = {
        x: homes[active].x + ((key === ' ' ? homes[9].x : target.x) - homes[active].x) * demoReach,
        y: homes[active].y + (target.y - homes[active].y) * demoReach + tap * h * .055
      };
    }
    const shifted = needsShift(key);
    const shiftFinger = shifted ? (active >= 5 ? 0 : 8) : -1;
    if (shifted) {
      const shiftKey = keys.get(shiftFinger === 0 ? 'ShiftLeft' : 'ShiftRight');
      if (shiftKey) targets[shiftFinger] = { x: shiftKey.x, y: shiftKey.y };
    }
    const resting = !this.points.length || this.reducedMotion.matches;
    // The wrist follows a long reach slightly; neighbouring fingers move together.
    // Tips stay anchored to their actual keys, rather than scaling the whole hand.
    for (let side = 0; side < 2; side++) {
      const belongs = id => side === 0 ? id >= 0 && id <= 4 : id >= 5;
      const moving = belongs(active) ? active : belongs(shiftFinger) ? shiftFinger : -1;
      const dx = moving < 0 ? 0 : targets[moving].x - homes[moving].x;
      const dy = moving < 0 ? 0 : targets[moving].y - homes[moving].y;
      const desired = { x: clamp(dx * .28, -w * .72, w * .72), y: clamp(dy * .22, -h * .55, h * .4) + (belongs(active) ? tap * h * .025 : 0), angle: clamp(dx / (w * 16), -.13, .13) };
      // A far key moves the entire hand instead of lengthening a finger.
      if (moving >= 0 && moving !== 4 && moving !== 9) {
        const lengths=[1.57,1.94,2.12,1.92,1.40,1.92,2.12,1.94,1.57,1.40];
        const roots=[-.30,.05,.19,.03,0,.03,.19,.05,-.30,0];
        const rx=homes[moving].x+desired.x, ry=homes[moving].y+h*(1.65+roots[moving])+desired.y;
        const reachX=targets[moving].x-rx, reachY=targets[moving].y-ry;
        const reach=Math.hypot(reachX,reachY), comfortable=h*lengths[moving]*.86;
        if(reach>comfortable){desired.x+=reachX*(1-comfortable/reach);desired.y+=reachY*(1-comfortable/reach);}
      }
      const motion = this.palmMotion[side];
      for (const axis of ['x','y','angle']) {
        motion[axis] += (desired[axis] - motion[axis]) * (resting ? 1 : 1 - Math.exp(-13 * dt));
        if (Math.abs(desired[axis] - motion[axis]) > (axis === 'angle' ? .001 : .15)) animating = true;
      }
      for (const id of side === 0 ? [0,1,2,3,4] : [5,6,7,8,9]) {
        if (id !== active && id !== shiftFinger) {
          targets[id].x += motion.x * .78;
          targets[id].y += motion.y * .78 - (belongs(active) ? tap * h * .025 : 0);
        }
      }
    }
    targets.forEach((target, id) => {
      if (resting) this.points[id] = { ...target, vx: 0, vy: 0, lift: 0 };
      else {
        const point = this.points[id];
        // Damped motion preserves velocity across rapid keystrokes; no abrupt resets.
        for (const axis of ['x', 'y']) {
          const v = axis === 'x' ? 'vx' : 'vy';
          point[v] += ((target[axis] - point[axis]) * 240 - point[v] * 29) * dt;
          point[axis] += point[v] * dt;
        }
        const desiredLift = Math.min(h * .19, Math.hypot(point.vx, point.vy) * .026) * (1 - tap);
        point.lift += (desiredLift - point.lift) * (1 - Math.exp(-18 * dt));
        if (Math.hypot(target.x - point.x, target.y - point.y) > .12 || Math.hypot(point.vx, point.vy) > .7 || point.lift > .1) animating = true;
      }
    });
    this.svg.dataset.activeFinger = String(active);
    this.svg.dataset.shiftFinger = String(shiftFinger);
    this.svg.dataset.phase = this.press ? 'press' : 'guide';
    this.svg.setAttribute('aria-label', `Transparent hands showing ${key === '\n' ? 'Enter' : key === ' ' ? 'Space' : key || 'home position'}${shifted ? ' with opposite-hand Shift' : ''}`);

    for (let side = 0; side < 2; side++) {
      const ids = side === 0 ? [0, 1, 2, 3] : [5, 6, 7, 8];
      const first = homes[ids[0]], last = homes[ids[3]];
      const motion = this.palmMotion[side];
      const left = first.x - w * .34 + motion.x, right = last.x + w * .34 + motion.x;
      const top = first.y + h * 1.65 + motion.y;
      const bottom = space.y + h * 1.9 + motion.y;
      const middle = (left + right) / 2;
      const taper = (right - left) * .25;
      const pivot = { x: middle, y: bottom };
      const transform = `rotate(${motion.angle * 180 / Math.PI} ${middle} ${bottom})`;
      const outer = side === 0 ? left : right;
      const inner = side === 0 ? right : left;
      const sign = side === 0 ? 1 : -1;
      // Rounded thenar/thumb mound, a curved knuckle line, and a narrower wrist.
      this.palms[side].setAttribute('d', `M ${outer} ${top + h * .25}
        C ${outer + sign*w*.08} ${top-h*.12} ${middle} ${top-h*.26} ${inner} ${top}
        C ${inner+sign*w*.26} ${top+h*.25} ${inner+sign*w*.30} ${top+h*.65} ${inner-sign*w*.02} ${top+h*.9}
        C ${inner-sign*w*.15} ${bottom-h*.28} ${middle+sign*taper} ${bottom-h*.2} ${middle+sign*taper} ${bottom}
        Q ${middle} ${bottom+h*.07} ${middle-sign*taper} ${bottom}
        C ${middle-sign*taper} ${bottom-h*.4} ${outer-sign*w*.2} ${top+h*.95} ${outer} ${top+h*.25} Z`);
      this.palms[side].setAttribute('transform', transform);
      this.creases[side].setAttribute('d', `M ${middle - taper} ${bottom - h * .22} Q ${middle} ${bottom - h * .34} ${middle + taper} ${bottom - h * .22}
        M ${inner-sign*w*.14} ${top+h*.4} Q ${middle+sign*w*.3} ${top+h*.72} ${middle+sign*taper*.7} ${bottom-h*.45}`);
      this.creases[side].setAttribute('transform', transform);
      this.renderer.palm({x:middle,y:top+h*.65,width:right-left,height:bottom-top,z:h*.42,angle:motion.angle,side});
      for (const id of [...ids, side === 0 ? 4 : 9]) {
        const thumb = id === 4 || id === 9;
        const knuckleCurve = [-.30,.05,.19,.03,0,.03,.19,.05,-.30,0][id];
        const base = rotatePoint(thumb ? { x: inner - sign*w*.34, y: top + h * .65 } : { x: homes[id].x + motion.x, y: top + h * knuckleCurve }, pivot, motion.angle);
        const point = this.points[id];
        const tip = { x: point.x, y: point.y - point.lift };
        const radius = Math.min(w*.29,h*.30) * [ .73,.88,1,.95,1.12,.95,1,.88,.73,1.12 ][id];
        this.renderFinger(id, base, tip, radius, id === active, id === shiftFinger, wrong, tap, point.lift, h);
      }
    }
    this.renderer.end();
    if (animating) this.schedule();
  }

  renderFinger(id, base, tip, radius, active, shift, wrong, tap, lift, keyHeight) {
    const part = this.parts[id];
    const proportions=[1.57,1.94,2.12,1.92,1.40,1.92,2.12,1.94,1.57,1.40];
    this.renderer.finger(id,[base.x,base.y,keyHeight*.48],[tip.x,tip.y,radius*.70+lift*.5+(active?1-tap:1)*keyHeight*.06],radius,keyHeight*proportions[id],active,shift,wrong,tap,lift);
    const dx = tip.x - base.x, dy = tip.y - base.y;
    const length = Math.max(1, Math.hypot(dx, dy));
    const nx = -dy / length, ny = dx / length;
    const ux = dx / length, uy = dy / length;
    const thumb = id === 4 || id === 9;
    const side = id < 5 ? -1 : 1;
    const curl = clamp(keyHeight * 1.9 - length, 0, keyHeight) * .28 + (active ? tap * keyHeight * .15 : 0);
    // Three phalanges, with a soft bend at each joint. The distal segment rolls
    // down during contact while the other fingers remain gently curled.
    const bend = side * (radius * (thumb ? .65 : .36) + curl * .35);
    const joints = [
      base,
      { x: base.x + dx*.39 + nx*bend, y: base.y + dy*.39 + ny*bend - curl*.45 },
      { x: base.x + dx*.73 + nx*bend*.6, y: base.y + dy*.73 + ny*bend*.6 - curl*.32 },
      tip
    ];
    // Smooth centerline sampling and a tapered outline avoid straight tube fingers.
    const samples = [];
    for (let segment=0; segment<3; segment++) {
      const p0=joints[Math.max(0,segment-1)], p1=joints[segment], p2=joints[segment+1], p3=joints[Math.min(3,segment+2)];
      for(let step=0;step<5;step++) {
        const t=step/5, t2=t*t, t3=t2*t;
        const at=axis=>.5*(2*p1[axis]+(-p0[axis]+p2[axis])*t+(2*p0[axis]-5*p1[axis]+4*p2[axis]-p3[axis])*t2+(-p0[axis]+3*p1[axis]-3*p2[axis]+p3[axis])*t3);
        samples.push({x:at('x'),y:at('y')});
      }
    }
    samples.push(tip);
    const edges=[[],[]];
    samples.forEach((p,i)=>{
      const prev=samples[Math.max(0,i-1)], next=samples[Math.min(samples.length-1,i+1)];
      const len=Math.max(1,Math.hypot(next.x-prev.x,next.y-prev.y));
      const normal={x:-(next.y-prev.y)/len,y:(next.x-prev.x)/len};
      const t=i/(samples.length-1);
      const r=radius*(1.13-.37*t+.06*Math.sin(t*Math.PI*4))*(1+(active?tap*.04:0));
      edges[0].push({x:p.x+normal.x*r,y:p.y+normal.y*r});
      edges[1].push({x:p.x-normal.x*r,y:p.y-normal.y*r});
    });
    const tip1=edges[0].at(-1),tip2=edges[1].at(-1);
    const distal=joints[2], distalLength=Math.max(1,Math.hypot(tip.x-distal.x,tip.y-distal.y));
    const tx=(tip.x-distal.x)/distalLength,ty=(tip.y-distal.y)/distalLength;
    part.body.setAttribute('d', `M ${edges[0].map(p=>`${p.x} ${p.y}`).join(' L ')} C ${tip1.x+tx*radius} ${tip1.y+ty*radius} ${tip2.x+tx*radius} ${tip2.y+ty*radius} ${tip2.x} ${tip2.y} L ${edges[1].reverse().map(p=>`${p.x} ${p.y}`).join(' L ')} Z`);
    part.joint.setAttribute('d', joints.slice(1,3).map((p,i)=>`M ${p.x+nx*radius*.65} ${p.y+ny*radius*.65} Q ${p.x-ux*radius*.15} ${p.y-uy*radius*.15} ${p.x-nx*radius*.65} ${p.y-ny*radius*.65}`).join(' '));
    const nail={x:tip.x-tx*radius*.22,y:tip.y-ty*radius*.22};
    part.nail.setAttribute('cx', nail.x);
    part.nail.setAttribute('cy', nail.y);
    part.nail.setAttribute('rx', radius * .49);
    part.nail.setAttribute('ry', radius * (active ? .66-tap*.16 : .66));
    part.nail.setAttribute('transform', `rotate(${Math.atan2(ty,tx)*180/Math.PI+90} ${nail.x} ${nail.y})`);
    part.digit.classList.toggle('is-guiding', active);
    part.digit.classList.toggle('is-shift', shift);
    part.digit.classList.toggle('is-wrong', active && wrong);
    part.digit.classList.toggle('is-pressing', active && tap>.15);
    part.digit.style.filter = lift > .2 ? `drop-shadow(0 ${lift*.45}px ${lift*.3}px rgba(55,85,107,0.13))` : '';
    part.contact.setAttribute('cx', tip.x);
    part.contact.setAttribute('cy', tip.y);
    part.contact.setAttribute('r', active && tap>.1 ? radius*.9 : 0);
    part.contact.style.opacity=String(tap*.4);
  }
}
