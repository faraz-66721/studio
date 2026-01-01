'use client';

import { useRef, useEffect } from 'react';
import { useToast } from "@/hooks/use-toast"
import { getDynamicColors } from '@/app/actions';

const FirewallAnimation = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { toast } = useToast();
  
  // Using refs to hold values that change in the animation loop
  const colorStateRef = useRef({
    hue: 0,
    brightness: 50,
    saturation: 100,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const particles: Particle[] = [];
    const particleCount = 100;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
      life: number;
      maxLife: number;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + Math.random() * 50;
        this.size = Math.random() * 5 + 1;
        this.speedX = Math.random() * 2 - 1;
        this.speedY = Math.random() * -3 - 1;
        const { hue, saturation, brightness } = colorStateRef.current;
        const h = hue + (Math.random() * 60 - 30);
        this.color = `hsl(${h}, ${saturation}%, ${brightness}%)`;
        this.life = 0;
        this.maxLife = 100 + Math.random() * 50;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.size *= 0.98;
        this.life++;
        if (this.life >= this.maxLife || this.size < 0.5) {
          this.reset();
        }
      }

      draw() {
        if (!ctx) return;
        ctx.fillStyle = this.color;
        ctx.globalAlpha = 1 - this.life / this.maxLife;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
      
      reset() {
        Object.assign(this, new Particle());
      }
    }

    const initParticles = () => {
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    initParticles();
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  useEffect(() => {
    const updateColors = async () => {
      try {
        const { hue, brightness, saturation } = colorStateRef.current;
        const result = await getDynamicColors({
            currentHue: hue,
            currentBrightness: brightness,
            currentSaturation: saturation,
        });

        if (result) {
            colorStateRef.current = {
                hue: result.newHue,
                brightness: result.newBrightness,
                saturation: result.newSaturation,
            };
        }
      } catch (error) {
        console.error("Failed to update firewall colors:", error);
        toast({
          title: "Animation AI Error",
          description: "Could not fetch dynamic colors. Using fallback.",
          variant: "destructive",
        })
      }
    };

    // Initial color generation after a short delay
    const initialTimeout = setTimeout(updateColors, 1000);
    // Set interval to update colors periodically
    const intervalId = setInterval(updateColors, 7000);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(intervalId);
    };
  }, [toast]);

  return <canvas ref={canvasRef} className="w-full h-full" />;
};

export default FirewallAnimation;
