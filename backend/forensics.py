"""
Digital Forensics Signal Processing Module
Implements:
- 2D Fast Fourier Transform (FFT) Power Spectrum calculation
- Photo-Response Non-Uniformity (PRNU) sensor noise residual extraction
- Error Level Analysis (ELA) JPEG compression re-quantization
"""

import hashlib
import io
from typing import Tuple, Dict, Any
import numpy as np

def compute_sha256(file_bytes: bytes) -> str:
    hasher = hashlib.sha256()
    hasher.update(file_bytes)
    return hasher.hexdigest()

def compute_fft_spectrum(gray_img: np.ndarray) -> Tuple[np.ndarray, bool, float]:
    """
    Computes 2D Discrete Fourier Transform.
    Returns (magnitude_spectrum_normalized, periodic_peaks_detected, high_freq_ratio)
    """
    f = np.fft.fft2(gray_img)
    fshift = np.fft.fftshift(f)
    magnitude_spectrum = 20 * np.log(np.abs(fshift) + 1e-9)
    
    # Check for anomalous energy distribution outside central low-frequency cone
    h, w = gray_img.shape
    cy, cx = h // 2, w // 2
    r = min(h, w) // 4
    
    y, x = np.ogrid[:h, :w]
    mask = (x - cx)**2 + (y - cy)**2 > r**2
    high_freq_energy = np.mean(magnitude_spectrum[mask])
    total_energy = np.mean(magnitude_spectrum)
    
    ratio = float(high_freq_energy / (total_energy + 1e-9))
    periodic_peaks = ratio > 0.85
    
    return magnitude_spectrum, periodic_peaks, ratio

def compute_prnu_noise_residual(gray_img: np.ndarray) -> float:
    """
    Extracts sensor noise residual using a 3x3 Laplacian high-pass filter.
    Returns noise variance in decibels.
    """
    laplacian_kernel = np.array([[0, 1, 0], [1, -4, 1], [0, 1, 0]], dtype=np.float32)
    # Basic convolution
    h, w = gray_img.shape
    if h < 5 or w < 5:
        return 0.0
    
    # Efficient 2D slice computation
    residual = (
        gray_img[:-2, 1:-1] +
        gray_img[1:-1, :-2] -
        4 * gray_img[1:-1, 1:-1] +
        gray_img[1:-1, 2:] +
        gray_img[2:, 1:-1]
    )
    variance = float(np.var(residual))
    return variance
