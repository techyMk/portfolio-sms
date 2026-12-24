"""
Generates the site's flow images from real 2D simulations.

  python scripts/simulate_flows.py vortex | jet

Pseudo-spectral vorticity-streamfunction solver, RK2 in time, 2/3 dealiasing.
These are illustrations made for the website, not research results.
Requires numpy, scipy and Pillow. Each run takes about a minute or less.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import fft

ASSETS = Path(__file__).resolve().parent.parent / "public" / "assets"

STOPS = np.array([0, 0.12, 0.34, 0.5, 0.64, 0.82, 1.0])
COLORS = np.array([
    [4, 10, 60], [10, 50, 235], [0, 200, 255], [60, 235, 90],
    [250, 240, 30], [255, 110, 0], [225, 15, 10],
], float)


def rainbow(t):
    t = np.clip(t, 0, 1)
    return np.stack([np.interp(t, STOPS, COLORS[:, c]) for c in range(3)], -1)


def palette(t, *hexes):
    """Evenly spaced colour stops, dark first."""
    c = np.array([[int(h[i:i + 2], 16) for i in (0, 2, 4)] for h in hexes], float)
    x = np.linspace(0, 1, len(hexes))
    t = np.clip(t, 0, 1)
    return np.stack([np.interp(t, x, c[:, k]) for k in range(3)], -1)


MAGMA = ("0a0a0c", "2a1150", "7b1f78", "d8456c", "fb9a5f", "fdf0c4")


def save(rgb, name, size):
    img = Image.fromarray(rgb.clip(0, 255).astype("uint8")).resize(size, Image.LANCZOS)
    img.save(ASSETS / "flows" / name, quality=86)


class Solver:
    def __init__(self, nx, ny, lx, ly, nu):
        self.shape = (ny, nx)
        kx = np.fft.rfftfreq(nx, lx / nx) * 2 * np.pi
        ky = np.fft.fftfreq(ny, ly / ny) * 2 * np.pi
        self.kx, self.ky = np.meshgrid(kx, ky)
        k2 = self.kx**2 + self.ky**2
        self.k2 = k2
        self.inv = np.where(k2 > 0, 1 / np.where(k2 > 0, k2, 1), 0)
        self.mask = (self.kx < kx.max() * 2 / 3) & (abs(self.ky) < abs(ky).max() * 2 / 3)
        self.nu = nu

    def inverse(self, h):
        return fft.irfft2(h, s=self.shape, workers=2)

    def rhs(self, fields, source=None):
        w = fields[0]
        psi = w * self.inv
        u = self.inverse(1j * self.ky * psi)
        v = self.inverse(-1j * self.kx * psi)
        out = []
        for i, f in enumerate(fields):
            n = -(u * self.inverse(1j * self.kx * f) + v * self.inverse(1j * self.ky * f))
            if source:
                n += source(i, f)
            out.append(fft.rfft2(n, workers=2) * self.mask - self.nu * self.k2 * f)
        return out

    def step(self, fields, dt, source=None):
        k1 = self.rhs(fields, source)
        mid = [f + dt / 2 * k for f, k in zip(fields, k1)]
        k2 = self.rhs(mid, source)
        return [f + dt * k for f, k in zip(fields, k2)]


def vortex():
    n, length = 384, 2 * np.pi
    s = Solver(n, n, length, length, nu=6e-4)
    x = np.arange(n) * length / n - np.pi
    X, Y = np.meshgrid(x, x)
    a, b = 0.36, 1.35  # core radius, separation
    w = sum(np.exp(-((X - sx * b / 2) ** 2 + (Y - sx * 0.12) ** 2) / a**2) for sx in (-1, 1)) * 6
    f = [fft.rfft2(w)]
    for _ in range(620):
        f = s.step(f, 0.006)
    w = s.inverse(f[0])
    half, c = int(n * 0.36), n // 2
    crop = w[c - int(half * 0.75):c + int(half * 0.75), c - half:c + half]
    t = np.clip(crop / w.max() - 0.012, 0, 1) ** 0.55
    save(palette(t, *MAGMA), "vortex.webp", (1400, 1050))


def jet():
    nx, ny, lx, ly = 432, 240, 9.0, 5.0
    s = Solver(nx, ny, lx, ly, nu=1e-3)
    x, y = np.arange(nx) * lx / nx, np.arange(ny) * ly / ny - ly / 2
    X, Y = np.meshgrid(x, y)
    r, d = 0.42, 0.07
    profile = 0.5 * (np.tanh((Y + r) / d) - np.tanh((Y - r) / d))
    target_w = -np.gradient(profile, y, axis=0)
    inlet = 14 * np.exp(-((X - 0.35) / 0.22) ** 2)
    sponge = 8 * (1 / (1 + np.exp(-(X - 8.45) / 0.09)))
    clock = [0.0]

    def source(i, f):
        val = s.inverse(f)
        if i == 0:
            wob = 1 + 0.35 * np.sin(2.6 * clock[0]) * np.sign(Y) + 0.12 * np.sin(6.1 * clock[0])
            return inlet * (target_w * wob - val) - sponge * val
        return inlet * (profile - val) - sponge * val

    # Start from an established jet whose centreline wobbles more downstream
    grow = 0.22 * (X / lx) ** 1.2
    yc = Y - grow * (np.sin(2.1 * X) + 0.6 * np.sin(3.7 * X + 1) + 0.3 * np.sin(6.3 * X + 2))
    p0 = 0.5 * (np.tanh((yc + r) / d) - np.tanh((yc - r) / d))
    f = [fft.rfft2(-np.gradient(p0, y, axis=0)), fft.rfft2(p0)]
    dt = 0.009
    steps = int(sys.argv[2]) if len(sys.argv) > 2 else 850
    for i in range(steps):
        clock[0] = i * dt
        f = s.step(f, dt, source)
    th = np.clip(s.inverse(f[1]), 0, 1)
    x0, x1 = int(0.45 / lx * nx), int(8.2 / lx * nx)
    th = th[:, x0:x1]
    size = (1600, round(1600 * th.shape[0] / th.shape[1]))
    up = np.asarray(Image.fromarray(th.astype("float32")).resize(size, Image.BICUBIC))
    rgb = rainbow(0.1 + 0.95 * up) * np.clip((up - 0.02) / 0.2, 0, 1)[..., None] + 10
    save(rgb, "jet.webp", size)


if __name__ == "__main__":
    (ASSETS / "flows").mkdir(exist_ok=True)
    {
        "vortex": vortex,
        "jet": jet,
    }[sys.argv[1]]()
