// 3D Interactive Canvas Particle Constellation Engine
export function init3DCanvas(canvasId = 'bg-3d-canvas') {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];
    let mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const particleCount = Math.min(Math.floor(window.innerWidth / 12), 100);
    function resize() {
      width = canvas.width = canvas.parentElement.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement.offsetHeight || window.innerHeight;
    }
    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = (Math.random() - 0.5) * width * 1.5;
        this.y = (Math.random() - 0.5) * height * 1.5;
        this.z = Math.random() * 1000 + 100; // 3D depth Z coordinate
        this.vx = (Math.random() - 0.5) * 0.8;
        this.vy = (Math.random() - 0.5) * 0.8;
        this.vz = (Math.random() - 0.5) * 1.5;
        this.radius = Math.random() * 2 + 1;
        this.colorHue = Math.floor(Math.random() * 60) + 180; // Cyan to Deep Blue range
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.z += this.vz;
        if (this.z <= 10) this.z = 1000;
        if (this.z > 1000) this.z = 10;
        if (Math.abs(this.x) > width) this.x = -this.x;
        if (Math.abs(this.y) > height) this.y = -this.y;
      }
      draw() {
        // Perspective projection formula: Xp = X * fov / Z
        const fov = 400;
        const scale = fov / (fov + this.z);
        const projX = (this.x + mouse.x * 0.15) * scale + width / 2;
        const projY = (this.y + mouse.y * 0.15) * scale + height / 2;
        const projRadius = this.radius * scale * 1.8;
        if (projX < -50 || projX > width + 50 || projY < -50 || projY > height + 50) return;
        const alpha = Math.min(1, Math.max(0.1, 1 - this.z / 1000));
        ctx.beginPath();
        ctx.arc(projX, projY, projRadius, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${this.colorHue}, 90%, 65%, ${alpha})`;
        ctx.shadowBlur = 10 * scale;
        ctx.shadowColor = `hsl(${this.colorHue}, 90%, 65%)`;
        ctx.fill();
        return { x: projX, y: projY, z: this.z, scale, alpha };
      }
    }
    function init() {
      resize();
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    }
    window.addEventListener('resize', () => {
      resize();
    });
    window.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left - width / 2;
      mouse.targetY = e.clientY - rect.top - height / 2;
    });
    function render() {
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;
      ctx.clearRect(0, 0, width, height);
      // Draw dark background gradient inside canvas
      const grad = ctx.createRadialGradient(
        width / 2 + mouse.x * 0.1,
        height / 2 + mouse.y * 0.1,
        50,
        width / 2,
        height / 2,
        Math.max(width, height) * 0.8
      );
      grad.addColorStop(0, 'rgba(10, 20, 40, 0.7)');
      grad.addColorStop(0.6, 'rgba(6, 11, 25, 0.95)');
      grad.addColorStop(1, 'rgba(3, 6, 15, 1)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
      const projectedPoints = [];
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.update();
        const proj = p.draw();
        if (proj) projectedPoints.push(proj);
      }
      // Draw interconnecting 3D geometric network lines
      ctx.shadowBlur = 0;
      for (let i = 0; i < projectedPoints.length; i++) {
        for (let j = i + 1; j < projectedPoints.length; j++) {
          const p1 = projectedPoints[i];
          const p2 = projectedPoints[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            const lineAlpha = (1 - dist / 110) * 0.25 * Math.min(p1.alpha, p2.alpha);
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(0, 242, 254, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(render);
    }
    init();
    render();
  }