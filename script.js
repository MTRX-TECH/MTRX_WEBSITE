document.addEventListener('DOMContentLoaded', () => {
    // Subtle Three.js Gold Particle Field
    const canvas = document.getElementById('webgl-canvas');
    if (canvas && typeof THREE !== 'undefined') {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        const count = 900;
        const positions = new Float32Array(count * 3);
        for (let i = 0; i < count * 3; i++) {
            positions[i] = (Math.random() - 0.5) * 16;
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const mat = new THREE.PointsMaterial({
            size: 0.025,
            color: 0xD6B65C,
            transparent: true,
            opacity: 0.65
        });
        const points = new THREE.Points(geo, mat);
        scene.add(points);
        camera.position.z = 4;

        let mouseX = 0;
        let mouseY = 0;
        window.addEventListener('mousemove', (e) => {
            mouseX = (e.clientX / window.innerWidth - 0.5) * 0.3;
            mouseY = (e.clientY / window.innerHeight - 0.5) * 0.3;
        });

        const animate = () => {
            requestAnimationFrame(animate);
            points.rotation.y += 0.0007;
            points.rotation.x += (mouseY - points.rotation.x) * 0.03;
            points.rotation.y += (mouseX - points.rotation.y) * 0.03;
            renderer.render(scene, camera);
        };
        animate();

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }

    // GSAP Scroll Reveals
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
        gsap.utils.toArray('.card, .labs-banner, .contact-box').forEach((el) => {
            gsap.from(el, {
                scrollTrigger: { trigger: el, start: 'top 88%' },
                y: 24,
                opacity: 0,
                duration: 0.65,
                ease: 'power2.out'
            });
        });
    }

    // Contact Form Handler
    const form = document.getElementById('mtrx-contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const original = btn.innerHTML;
            btn.innerHTML = '<i class="fa-solid fa-check"></i> Inquiry Received';
            btn.disabled = true;
            setTimeout(() => {
                form.reset();
                btn.innerHTML = original;
                btn.disabled = false;
            }, 3000);
        });
    }
});
