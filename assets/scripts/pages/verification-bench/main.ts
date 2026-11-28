// Entry for /misc/verification-bench/: wires the viewer when it scrolls near.
// Shipped by layouts/partials/verification-bench/assets.html.
import { initViewer } from './viewer';

const viewer = document.getElementById('vb-viewer');
if (viewer) {
  if (!('IntersectionObserver' in window)) initViewer(viewer);
  else {
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      initViewer(viewer);
    }, { rootMargin: '200px' });
    io.observe(viewer);
  }
}
