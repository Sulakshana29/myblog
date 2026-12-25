/* ============================================================
   MAIN — Entry point, initialize all modules
   ============================================================ */

import { initNavigation } from './navigation.js';
import { initAnimations } from './animations.js';
import { initProjects } from './projects.js';
import { initContact } from './contact.js';
import { initWriteups } from './writeups.js';

// Single configurable path for your CV PDF (place file inside public/assets/)
const CV_CONFIG = {
  path: '/assets/Sulakshana-Karunarathne-CV.pdf',
  email: 'sula2001karunarathne@gmail.com',
};

function initCvButton() {
  const btn = document.getElementById('hero-cta-cv');
  if (!btn) return;

  btn.addEventListener('click', async (e) => {
    // Check whether the configured CV file exists before downloading so visitors never hit a 404 page
    try {
      const res = await fetch(CV_CONFIG.path, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('pdf')) {
        return; // Allow native download
      }
    } catch {
      // Fall through to helpful toast notice
    }

    e.preventDefault();
    const toast = document.getElementById('toast');
    if (toast) {
      toast.textContent = `CV PDF isn't uploaded yet — email ${CV_CONFIG.email} to request the latest copy.`;
      toast.className = 'toast success show';
      setTimeout(() => toast.classList.remove('show'), 4500);
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initCvButton();
  initProjects();
  initWriteups();
  initContact();

  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  requestAnimationFrame(() => {
    initAnimations();
  });
});
