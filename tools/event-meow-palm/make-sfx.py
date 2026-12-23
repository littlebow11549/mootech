"""Builds the sounds no existing library covers. Deterministic, no samples from outside. Usage: python3 make-sfx.py <out-dir>"""
import sys, wave
import numpy as np
SR = 44100
rng = np.random.default_rng(20261223)
t_ = lambda d: np.arange(int(SR * d)) / SR
def band(x, lo, hi):
    f = np.fft.rfftfreq(len(x), 1 / SR); s = np.fft.rfft(x)
    return np.fft.irfft(s / np.sqrt(1 + (lo / np.maximum(f, 1)) ** 6) / np.sqrt(1 + (f / hi) ** 6), len(x))
def save(name, x, peak):
    n = int(SR * .004); x = x - x.mean(); x[-n * 4:] *= np.linspace(1, 0, n * 4); x[:20] *= np.linspace(0, 1, 20)
    x = x / abs(x).max() * peak
    with wave.open(f'{sys.argv[1]}/{name}.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype('<i2').tobytes())

def crate(pitch):
    """A thump, damped plank modes and a scatter of splinters."""
    t = t_(.5); x = np.sin(2 * np.pi * (95 * pitch * t + 5 * (1 - np.exp(-t * 40)))) * np.exp(-t * 26) * .9
    for f, a, d in ((310, .5, 30), (520, .45, 36), (790, .35, 44), (1240, .25, 60), (1870, .16, 80)):
        x += a * np.sin(2 * np.pi * f * pitch * rng.uniform(.97, 1.03) * t + rng.uniform(0, 6)) * np.exp(-t * d)
    x += band(rng.normal(size=len(t)), 700, 5200) * np.exp(-t * 55) * .9
    for k in range(11):
        at = int(SR * (.03 + .3 * rng.random() ** 1.6)); n = int(SR * rng.uniform(.012, .035)); n = min(n, len(t) - at); u = np.arange(n) / SR; f = rng.uniform(700, 2600) * pitch
        x[at:at + n] += (np.sin(2 * np.pi * f * u) + .7 * band(rng.normal(size=n), 900, 6000)) * np.exp(-u * 190) * rng.uniform(.12, .38)
    return x
for i, p in enumerate((1, 1.12, .9)): save(f'crate-break-{i + 1}', crate(p), .8)

def squeak():
    """Two falling chirps with a small wobble."""
    x = np.zeros(int(SR * .34))
    for at, d, lo, hi in ((0, .11, 1900, 3100), (.13, .17, 1500, 2700)):
        t = t_(d); u = t / d; f = lo + (hi - lo) * np.sin(np.pi * np.minimum(1, u * 1.15 + .12)) + 70 * np.sin(2 * np.pi * 38 * t); ph = 2 * np.pi * np.cumsum(f) / SR
        i = int(SR * at); x[i:i + len(t)] += (np.sin(ph) + .28 * np.sin(2 * ph) + .1 * np.sin(3 * ph)) * np.sin(np.pi * u) ** .6 * (1 - .4 * u)
    return x
save('mouse-squeak', squeak(), .55)

def beam():
    """0.3 s charge, then a bright tone that holds through the 0.7 s sweep. Matches config.skills beam."""
    t = t_(1.3); f = np.where(t < .3, 180 + 520 * (t / .3) ** 2, 700 - 160 * (t - .3)); ph = 2 * np.pi * np.cumsum(f * (1 + .012 * np.sin(2 * np.pi * 23 * t))) / SR
    tone = sum(a * np.sin(k * ph + k) for k, a in ((.5, .8), (1, 1), (2, .45), (3.01, .28), (4.02, .14)))
    env = np.where(t < .3, .3 * (t / .3) ** 2, np.where(t < 1.0, 1, np.exp(-(t - 1) * 14))); hit = np.exp(-np.maximum(0, t - .3) * 22) * (t >= .3)
    return tone * env * (.86 + .14 * np.sin(2 * np.pi * 31 * t)) + band(rng.normal(size=len(t)), 1200, 6500) * (env * .5 + hit * 1.6) + 1.6 * np.sin(2 * np.pi * 70 * t) * hit
save('meow-beam', beam(), .7)

def empty():
    """Two soft falling notes."""
    x = np.zeros(int(SR * .7))
    for at, f in ((0, 392), (.17, 294)):
        t = t_(.5); i = int(SR * at); x[i:i + len(t)] += (np.sin(2 * np.pi * f * t) + .25 * np.sin(4 * np.pi * f * t)) * np.exp(-t * 9) * np.minimum(1, t / .008)
    return x
save('empty-box', empty(), .5)
