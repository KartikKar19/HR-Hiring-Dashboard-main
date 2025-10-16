
import React, { useRef, useEffect, useState, useCallback, CSSProperties, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
// @ts-ignore
const gsap = window.gsap;

const DEFAULT_PARTICLE_COUNT = 12;
const DEFAULT_SPOTLIGHT_RADIUS = 300;
const DEFAULT_GLOW_COLOR = '132, 0, 255';
const MOBILE_BREAKPOINT = 768;

interface CardData {
    color: string;
    title: string;
    description: string;
    label: string;
    size: 'large' | 'medium';
    path: string;
    colSpan?: number;
}

const cardData: CardData[] = [
    { color: '#060010', title: 'Analytics Dashboard', description: 'Comprehensive recruitment metrics', label: 'Main', size: 'large', path: '/analytics', colSpan: 2 },
    { color: '#060010', title: 'Resume Screener', description: 'AI-powered resume analysis', label: 'AI Service', size: 'medium', path: '/resume-screener', colSpan: 1 },
    { color: '#060010', title: 'Bulk Screener', description: 'Scan multiple resumes for a role', label: 'HR Tool', size: 'medium', path: '/bulk-scanner', colSpan: 1 },
    { color: '#060010', title: 'Suggestions Generator', description: 'Get AI recommendations', label: 'AI Service', size: 'medium', path: '/suggestions', colSpan: 1 },
    { color: '#060010', title: 'Shortlisted Candidates', description: 'View top applicants (score > 80)', label: 'Filter', size: 'medium', path: '/shortlisted', colSpan: 1 }
];


const createParticleElement = (x: number, y: number, color = DEFAULT_GLOW_COLOR): HTMLDivElement => {
    const el = document.createElement('div');
    el.className = 'particle';
    el.style.cssText = `position: absolute; width: 4px; height: 4px; border-radius: 50%; background: rgba(${color}, 1); box-shadow: 0 0 6px rgba(${color}, 0.6); pointer-events: none; z-index: 100; left: ${x}px; top: ${y}px;`;
    return el;
};

const calculateSpotlightValues = (radius: number) => ({
    proximity: radius * 0.5,
    fadeDistance: radius * 0.75
});

const updateCardGlowProperties = (card: HTMLElement, mouseX: number, mouseY: number, glow: number, radius: number) => {
    const rect = card.getBoundingClientRect();
    const relativeX = ((mouseX - rect.left) / rect.width) * 100;
    const relativeY = ((mouseY - rect.top) / rect.height) * 100;

    card.style.setProperty('--glow-x', `${relativeX}%`);
    card.style.setProperty('--glow-y', `${relativeY}%`);
    card.style.setProperty('--glow-intensity', glow.toString());
    card.style.setProperty('--glow-radius', `${radius}px`);
};

interface ParticleCardProps {
    children: ReactNode;
    className?: string;
    disableAnimations?: boolean;
    style?: CSSProperties;
    particleCount?: number;
    glowColor?: string;
    onClick?: () => void;
}

const ParticleCard: React.FC<ParticleCardProps> = ({ children, className = '', disableAnimations = false, style, particleCount = DEFAULT_PARTICLE_COUNT, glowColor = DEFAULT_GLOW_COLOR, onClick }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const particlesRef = useRef<HTMLDivElement[]>([]);
    const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);
    const isHoveredRef = useRef(false);
    const memoizedParticles = useRef<HTMLDivElement[]>([]);
    const particlesInitialized = useRef(false);

    const initializeParticles = useCallback(() => {
        if (particlesInitialized.current || !cardRef.current) return;
        const { width, height } = cardRef.current.getBoundingClientRect();
        memoizedParticles.current = Array.from({ length: particleCount }, () => createParticleElement(Math.random() * width, Math.random() * height, glowColor));
        particlesInitialized.current = true;
    }, [particleCount, glowColor]);

    const clearAllParticles = useCallback(() => {
        timeoutsRef.current.forEach(clearTimeout);
        timeoutsRef.current = [];
        particlesRef.current.forEach(particle => {
            gsap.to(particle, { scale: 0, opacity: 0, duration: 0.3, ease: 'back.in(1.7)', onComplete: () => particle.parentNode?.removeChild(particle) });
        });
        particlesRef.current = [];
    }, []);

    const animateParticles = useCallback(() => {
        if (!cardRef.current || !isHoveredRef.current) return;
        if (!particlesInitialized.current) initializeParticles();
        memoizedParticles.current.forEach((particle, index) => {
            const timeoutId = setTimeout(() => {
                if (!isHoveredRef.current || !cardRef.current) return;
                const clone = particle.cloneNode(true) as HTMLDivElement;
                cardRef.current.appendChild(clone);
                particlesRef.current.push(clone);
                gsap.fromTo(clone, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(1.7)' });
                gsap.to(clone, { x: (Math.random() - 0.5) * 100, y: (Math.random() - 0.5) * 100, rotation: Math.random() * 360, duration: 2 + Math.random() * 2, ease: 'none', repeat: -1, yoyo: true });
                gsap.to(clone, { opacity: 0.3, duration: 1.5, ease: 'power2.inOut', repeat: -1, yoyo: true });
            }, index * 100);
            timeoutsRef.current.push(timeoutId);
        });
    }, [initializeParticles]);

    useEffect(() => {
        if (disableAnimations || !cardRef.current) return;
        const element = cardRef.current;
        const handleMouseEnter = () => { isHoveredRef.current = true; animateParticles(); };
        const handleMouseLeave = () => { isHoveredRef.current = false; clearAllParticles(); };
        element.addEventListener('mouseenter', handleMouseEnter);
        element.addEventListener('mouseleave', handleMouseLeave);
        return () => {
            isHoveredRef.current = false;
            element.removeEventListener('mouseenter', handleMouseEnter);
            element.removeEventListener('mouseleave', handleMouseLeave);
            clearAllParticles();
        };
    }, [animateParticles, clearAllParticles, disableAnimations]);

    return <div ref={cardRef} className={`${className} relative overflow-hidden`} style={style} onClick={onClick}>{children}</div>;
};

interface GlobalSpotlightProps {
    gridRef: React.RefObject<HTMLDivElement>;
    disableAnimations?: boolean;
    enabled?: boolean;
    spotlightRadius?: number;
    glowColor?: string;
}

const GlobalSpotlight: React.FC<GlobalSpotlightProps> = ({ gridRef, disableAnimations = false, enabled = true, spotlightRadius = DEFAULT_SPOTLIGHT_RADIUS, glowColor = DEFAULT_GLOW_COLOR }) => {
    const spotlightRef = useRef<HTMLDivElement | null>(null);
    useEffect(() => {
        if (disableAnimations || !gridRef?.current || !enabled) return;
        const spotlight = document.createElement('div');
        spotlight.style.cssText = `position: fixed; width: ${spotlightRadius * 2}px; height: ${spotlightRadius * 2}px; border-radius: 50%; pointer-events: none; background: radial-gradient(circle, rgba(${glowColor}, 0.15) 0%, rgba(${glowColor}, 0.0) 70%); z-index: -1; opacity: 0; transform: translate(-50%, -50%); mix-blend-mode: screen;`;
        document.body.appendChild(spotlight);
        spotlightRef.current = spotlight;
        const handleMouseMove = (e: MouseEvent) => {
            if (!spotlightRef.current || !gridRef.current) return;
            gsap.to(spotlightRef.current, { left: e.clientX, top: e.clientY, duration: 0.1, ease: 'power2.out' });
            const cards = gridRef.current.querySelectorAll('.card') as NodeListOf<HTMLElement>;
            let minDistance = Infinity;
            cards.forEach(card => {
                const rect = card.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                const dist = Math.hypot(e.clientX - centerX, e.clientY - centerY);
                minDistance = Math.min(minDistance, dist);
                const { proximity, fadeDistance } = calculateSpotlightValues(spotlightRadius);
                let glow = 0;
                if (dist < proximity) glow = 1;
                else if (dist < fadeDistance) glow = 1 - (dist - proximity) / (fadeDistance - proximity);
                updateCardGlowProperties(card, e.clientX, e.clientY, glow, spotlightRadius);
            });
            gsap.to(spotlightRef.current, { opacity: minDistance < spotlightRadius ? 1 : 0, duration: 0.3 });
        };
        const handleMouseLeave = () => {
            if (spotlightRef.current) gsap.to(spotlightRef.current, { opacity: 0, duration: 0.3 });
        };
        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseleave', handleMouseLeave);
        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseleave', handleMouseLeave);
            spotlightRef.current?.remove();
        };
    }, [gridRef, disableAnimations, enabled, spotlightRadius, glowColor]);
    return null;
};

const useMobileDetection = () => {
    const [isMobile, setIsMobile] = useState(false);
    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth <= MOBILE_BREAKPOINT);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);
    return isMobile;
};

const MagicBento: React.FC = () => {
    const gridRef = useRef<HTMLDivElement>(null);
    const isMobile = useMobileDetection();
    const shouldDisableAnimations = isMobile;
    const navigate = useNavigate();
    const handleCardClick = (path: string) => navigate(path);

    return (
        <>
            <style>{`
              .bento-section { --glow-color: ${DEFAULT_GLOW_COLOR}; --border-color: #392e4e; --background-dark: #060010; }
              .card { cursor: pointer; }
              .card--border-glow::after {
                  content: ''; position: absolute; inset: 0; padding: 2px; border-radius: 20px;
                  background: radial-gradient(var(--glow-radius, 200px) circle at var(--glow-x, 50%) var(--glow-y, 50%), rgba(var(--glow-color), calc(var(--glow-intensity, 0) * 0.8)), transparent 60%);
                  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude;
                  pointer-events: none; transition: opacity 0.3s ease; z-index: -1;
              }
            `}</style>
            <GlobalSpotlight gridRef={gridRef} disableAnimations={shouldDisableAnimations} />
            <div ref={gridRef} className="bento-section p-4">
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {cardData.map((card, index) => (
                         <div key={card.path} className={card.colSpan === 2 ? 'md:col-span-2' : ''}>
                            <ParticleCard 
                                onClick={() => handleCardClick(card.path)} 
                                className="card card--border-glow h-full flex flex-col justify-between p-6 rounded-2xl border border-solid border-[var(--border-color)] bg-[var(--background-dark)] transition-transform duration-300 hover:-translate-y-1" 
                                disableAnimations={shouldDisableAnimations}
                            >
                               <div className="flex justify-between text-sm text-gray-400">{card.label}</div>
                               <div>
                                    <h3 className="text-xl font-bold">{card.title}</h3>
                                    <p className="text-gray-300 text-sm mt-1">{card.description}</p>
                               </div>
                            </ParticleCard>
                         </div>
                    ))}
                 </div>
            </div>
        </>
    );
};

export default MagicBento;