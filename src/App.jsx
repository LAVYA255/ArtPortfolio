import React, { useState, useRef, useEffect } from 'react';
import './App.css';
import { motion, useScroll, useTransform, useSpring, AnimatePresence, useMotionValue } from 'framer-motion';

const IMAGES = [
  { id: 1, url: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&q=80&w=800&h=1200', title: 'T M', subtitle: 'AGENCY PORTFOLIO', bgColor: '#111111', textColor: '#ffffff', accentColor: '#ff4d4d' },
  { id: 2, url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800&h=1200', title: 'C R S A', subtitle: 'ARCHITECTURE', bgColor: '#f4f4f4', textColor: '#0d0d0d', accentColor: '#E24831' },
  { id: 3, url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=800&h=1200', title: 'N E V', subtitle: 'LANDSCAPE', bgColor: '#1c2331', textColor: '#ffffff', accentColor: '#4A90E2' },
  { id: 4, url: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&q=80&w=800&h=1200', title: 'A L P S', subtitle: 'MOUNTAIN', bgColor: '#e9ecef', textColor: '#212529', accentColor: '#6c757d' },
  { id: 5, url: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&q=80&w=800&h=1200', title: 'A R T', subtitle: 'MUSEUM', bgColor: '#2c1e16', textColor: '#f8f9fa', accentColor: '#d4a373' },
  { id: 6, url: 'https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&q=80&w=800&h=1200', title: 'D I R', subtitle: 'STUDIO', bgColor: '#0f172a', textColor: '#f1f5f9', accentColor: '#38bdf8' },
  { id: 7, url: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800&h=1200', title: 'F L O W', subtitle: 'MOTION', bgColor: '#fdfbf7', textColor: '#2d3748', accentColor: '#ed8936' },
  { id: 8, url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=800&h=1200', title: 'L U X', subtitle: 'FASHION', bgColor: '#1a202c', textColor: '#e2e8f0', accentColor: '#9f7aea' },
  { id: 9, url: 'https://images.unsplash.com/photo-1505909182942-e2f09aee3e89?auto=format&fit=crop&q=80&w=800&h=1200', title: 'V I E W', subtitle: 'URBAN', bgColor: '#ffffff', textColor: '#111827', accentColor: '#10b981' },
  { id: 10, url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800&h=1200', title: 'S P A C E', subtitle: 'INTERIOR', bgColor: '#18181b', textColor: '#fafafa', accentColor: '#f43f5e' },
  { id: 11, url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800&h=1200', title: 'A U R A', subtitle: 'NATURE', bgColor: '#192C23', textColor: '#F2F5E2', accentColor: '#439B54' },
  { id: 12, url: 'https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?auto=format&fit=crop&q=80&w=800&h=1200', title: 'A E R O', subtitle: 'AERIAL', bgColor: '#f6faff', textColor: '#0a1d30', accentColor: '#ff2a55' },
  { id: 13, url: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=800&h=1200', title: 'Z E N', subtitle: 'MINIMAL', bgColor: '#FDFCF0', textColor: '#41403E', accentColor: '#C43621' },
  { id: 14, url: 'https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?auto=format&fit=crop&q=80&w=800&h=1200', title: 'V I V A', subtitle: 'CULTURE', bgColor: '#2a1a1f', textColor: '#ffefd5', accentColor: '#ffa62b' },
  { id: 15, url: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&q=80&w=800&h=1200', title: 'V A S T', subtitle: 'SPACE', bgColor: '#111', textColor: '#eee', accentColor: '#fff' },
  { id: 16, url: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&q=80&w=800&h=1200', title: 'L U C E', subtitle: 'FOREST', bgColor: '#E6EFE2', textColor: '#193322', accentColor: '#28583B' },
  { id: 17, url: 'https://images.unsplash.com/photo-1482881497185-d4a9ddbe4151?auto=format&fit=crop&q=80&w=800&h=1200', title: 'I N K', subtitle: 'ART', bgColor: '#E6F4F1', textColor: '#021815', accentColor: '#00547A' },
  { id: 18, url: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&q=80&w=800&h=1200', title: 'H U E', subtitle: 'WATER', bgColor: '#F0F9FB', textColor: '#114D56', accentColor: '#028090' },
  { id: 19, url: 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&q=80&w=800&h=1200', title: 'F I R M', subtitle: 'BUILD', bgColor: '#1C1D21', textColor: '#D4D4D6', accentColor: '#F7C59F' },
  { id: 20, url: 'https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&q=80&w=800&h=1200', title: 'C O R E', subtitle: 'AUTO', bgColor: '#eff1f3', textColor: '#22223b', accentColor: '#0d3b66' },
  { id: 21, url: 'https://images.unsplash.com/photo-1550684376-efcbd6e3f031?auto=format&fit=crop&q=80&w=800&h=1200', title: 'N E O', subtitle: 'DIGITAL', bgColor: '#111111', textColor: '#00ffcc', accentColor: '#00ffcc' },
  { id: 22, url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800&h=1200', title: 'C I P', subtitle: 'CIRCUIT', bgColor: '#0a0a0a', textColor: '#ff00ff', accentColor: '#ff00ff' },
  { id: 23, url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800&h=1200', title: 'M A C', subtitle: 'MACHINE', bgColor: '#eeeeee', textColor: '#333333', accentColor: '#0066cc' },
  { id: 24, url: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&q=80&w=800&h=1200', title: 'F I N', subtitle: 'FINANCE', bgColor: '#121212', textColor: '#f0f0f0', accentColor: '#4CAF50' },
  { id: 25, url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800&h=1200', title: 'D A T', subtitle: 'DATA', bgColor: '#1a1a2e', textColor: '#fff', accentColor: '#e94560' },
];

const getDominantColors = (url) => {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "Anonymous"; // Allows processing remote Unsplash pixels natively
    img.src = url;
    
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      canvas.width = 16; 
      canvas.height = 16;
      ctx.drawImage(img, 0, 0, 16, 16);
      
      try {
        const data = ctx.getImageData(0, 0, 16, 16).data;
        let sumR = 0, sumG = 0, sumB = 0;
        let bestR = 200, bestG = 200, bestB = 200;
        let maxVibrance = -1;
        let pixelCount = 0;
        
        for (let i = 0; i < data.length; i += 4) {
          if (data[i+3] < 128) continue; 
          const r = data[i], g = data[i+1], b = data[i+2];
          sumR += r; sumG += g; sumB += b;
          pixelCount++;
          
          const max = Math.max(r, g, b);
          const min = Math.min(r, g, b);
          const vibrance = (max - min) * (max + min);
          
          if (vibrance > maxVibrance) {
            maxVibrance = vibrance;
            bestR = r; bestG = g; bestB = b;
          }
        }
        
        if (pixelCount === 0) throw new Error("Empty image");
        
        sumR = Math.round(sumR / pixelCount);
        sumG = Math.round(sumG / pixelCount);
        sumB = Math.round(sumB / pixelCount);
        
        const bgLuminance = 0.2126 * sumR + 0.7152 * sumG + 0.0722 * sumB;
        let finalBgObj;
        
        if (bgLuminance > 180) {
          finalBgObj = { r: Math.min(sumR+40, 245), g: Math.min(sumG+40, 245), b: Math.min(sumB+40, 245) };
        } else {
          finalBgObj = { r: Math.max(sumR-40, 15), g: Math.max(sumG-40, 15), b: Math.max(sumB-40, 15) };
        }
        const finalBg = `rgb(${finalBgObj.r}, ${finalBgObj.g}, ${finalBgObj.b})`;

        const finalLuma = 0.2126 * finalBgObj.r + 0.7152 * finalBgObj.g + 0.0722 * finalBgObj.b;
        const textColor = finalLuma > 128 ? '#0d0d0d' : '#ffffff';
        
        let accentColor = `rgb(${bestR}, ${bestG}, ${bestB})`;
        if (maxVibrance < 3000) {
          accentColor = finalLuma > 128 ? '#E24831' : '#ffaba1'; 
        }

        resolve({ bgColor: finalBg, textColor, accentColor });
      } catch (e) {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
  });
};

function Card({ data, index, progress, hoveredIndex, total, isActive, isHidden, onClick }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const angleStep = 360 / total; 
  
  // Automatically adjust math geometry if on mobile so it looks equally breathtaking
  const R = isMobile ? 100 : 40; 
  const cardWidth = isMobile ? 25 : 10;
  const cardHeight = isMobile ? "40vh" : "55vh";
  const flatSpacing = isMobile ? 27 : 10.5;
  const initialOffset = 0; // Lock the first frame dead center without laterally drifting the array

  const getD = (p) => {
    const scrollP = Math.min(Math.max((p - 0.15) / 0.85, 0), 1);
    const centerIdx = scrollP * (total - 1);
    // Determine mathematical distance from the scroll center
    let d = index - centerIdx;
    // Map bounds natively so cards on the far end loop seamlessly backwards instantly joining the circle tail to head
    if (d > total / 2) d -= total;
    if (d < -total / 2) d += total;
    return d;
  };

  const x = useTransform(progress, (p) => {
    const spread = Math.min(Math.max(p / 0.15, 0), 1);
    const d = getD(p);
    
    const flatX = d * flatSpacing;
    const clusterOffset = (1 - spread) * initialOffset; 
    
    const theta = d * angleStep * (Math.PI / 180);
    const cylX = R * Math.sin(theta);
    
    const currentX = flatX * (1 - spread) + cylX * spread;
    return `calc(-50% + ${currentX + clusterOffset}vw)`;
  });

  const z = useTransform(progress, (p) => {
    const spread = Math.min(Math.max(p / 0.15, 0), 1);
    const d = getD(p);
    
    const flatZ = Math.abs(d) * -0.5; 
    
    const theta = d * angleStep * (Math.PI / 180);
    const cylZ = R * Math.cos(theta) - R; 
    
    return (flatZ * (1 - spread)) + (cylZ * spread) + "vw";
  });

  const rotateY = useTransform(progress, (p) => {
    const spread = Math.min(Math.max(p / 0.15, 0), 1);
    const d = getD(p);
    
    const theta = d * -angleStep; 
    
    return theta * spread;
  });

  const zIndex = useTransform(progress, (p) => {
    const d = getD(p);
    return Math.round(1000 - Math.abs(d) * 10);
  });

  const rawColorPct = useTransform([progress, hoveredIndex], ([p, hIdx]) => {
    const scrollP = Math.min(Math.max((p - 0.15) / 0.85, 0), 1);
    const centerIdx = scrollP * (total - 1);
    
    const focusIdx = hIdx !== -1 ? hIdx : centerIdx;
    
    let absD = Math.abs(index - focusIdx);
    absD = Math.min(absD, total - absD);
    
    if (isMobile) {
      if (absD <= 0) return 100;
      if (absD <= 1) return 100 - (absD * 60);      
      if (absD <= 2) return 40 - ((absD - 1) * 40); 
      return 0;
    } else {
      if (absD <= 0) return 100;
      if (absD <= 1) return 100 - (absD * 45);      
      if (absD <= 2) return 55 - ((absD - 1) * 30); 
      if (absD <= 3) return 25 - ((absD - 2) * 25); 
      return 0;
    }
  });

  const smoothColorPct = useSpring(rawColorPct, { stiffness: 400, damping: 40 });
  
  // Volumetric Point-Light simulation: center is full brightness, edges sink into 40% darkness
  const filter = useTransform(smoothColorPct, pct => {
    const brightness = 0.4 + (pct * 0.006); // 1.0 at center, 0.4 at far edges
    return `grayscale(${100 - pct}%) contrast(1.05) brightness(${brightness})`;
  });

  return (
    <motion.div
      className={`card-container ${isActive ? 'invisible' : ''} ${isHidden ? 'fade-out' : ''}`}
      style={{
        width: `${cardWidth}vw`, 
        height: cardHeight,
        x,
        y: "-50%",
        z,
        rotateY,
        zIndex,
      }}
      onMouseEnter={() => hoveredIndex.set(index)}
      onMouseLeave={() => hoveredIndex.set(-1)}
      onClick={onClick}
    >
      <motion.img
        layoutId={`card-img-${data.id}`}
        src={data.url}
        alt={data.title}
        className={`card-img`}
        style={{ filter }}
      />
    </motion.div>
  );
}

function Carousel({ progress, activeId, onCardClick }) {
  const hoveredIndex = useMotionValue(-1);

  return (
    <div className="carousel-wrapper">
      <div className="carousel-track">
        {IMAGES.map((img, i) => {
          const isHidden = activeId !== null && activeId !== img.id;
          return (
            <Card 
              key={img.id} 
              data={img} 
              index={i} 
              progress={progress} 
              hoveredIndex={hoveredIndex}
              total={IMAGES.length}
              isActive={activeId === img.id}
              isHidden={isHidden}
              onClick={() => onCardClick(img.id)}
            />
          );
        })}
      </div>
    </div>
  );
}

function Navbar({ progress, total }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    return progress.onChange((v) => {
      const scrollP = Math.min(Math.max((v - 0.15) / 0.85, 0), 1);
      const idx = Math.round(scrollP * (total - 1));
      if (idx !== currentIndex && idx >= 0 && idx < total) {
        setCurrentIndex(idx);
      }
    });
  }, [progress, currentIndex, total]);

  return (
    <nav className="navbar" style={{ mixBlendMode: 'difference' }}>
      <div className="logo" style={{color: '#fff'}}>MANASI</div>
      <div className="progress-container">
        <div className="progress-bars">
          {Array.from({length: total}).map((_, i) => (
            <div key={i} className={`progress-bar ${i === currentIndex ? 'active' : ''}`} />
          ))}
        </div>
        <div className="progress-numbers">
          <span>{String(currentIndex + 1).padStart(2, '0')}</span>
          <span className="progress-box">{total}</span>
        </div>
      </div>
      <a href="#" className="nav-link">ABOUT</a>
    </nav>
  );
}

function ExpandedView({ data, onClose }) {
  const [theme, setTheme] = useState({
    bgColor: data.bgColor || '#f4f4f4',
    textColor: data.textColor || '#0d0d0d',
    accentColor: data.accentColor || '#E24831'
  });

  useEffect(() => {
    let active = true;
    
    // Perform super-fast local extraction to replace mock data reliably!
    getDominantColors(data.url).then(colors => {
      if (active && colors) setTheme(colors);
    });

    return () => { active = false; };
  }, [data.url]);

  useEffect(() => {
    document.body.style.backgroundColor = theme.bgColor;
    document.body.style.color = theme.textColor;
    return () => {
      document.body.style.backgroundColor = '#0d0d0d';
      document.body.style.color = '#ffffff';
    }
  }, [theme]);

  return (
    <motion.div 
      className="expanded-view"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.3 } }}
      onClick={onClose}
      style={{ '--accent': theme.accentColor }}
    >
      <div className="expanded-title-bg">
        {data.title.split(' ').map((char, i) => (
          <motion.span 
            key={i}
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 + (i * 0.1), type: 'spring' }}
          >
            {char}
          </motion.span>
        ))}
      </div>
      
      <motion.img
        layoutId={`card-img-${data.id}`}
        src={data.url}
        alt={data.title}
        className="expanded-img"
      />

      <div className="expanded-details">
        <div className="detail-col">
          <span>COMPLETED</span>
          <strong>JAN 2024</strong>
        </div>
        <div className="detail-col">
          <span>ROLE</span>
          <strong>FRONT-END DEV</strong>
        </div>
        <div className="detail-col">
          <span>CLIENT</span>
          <strong>{data.subtitle}</strong>
        </div>
        
        <div className="explore-btn">
          <span>EXPLORE</span>
          <div className="explore-line"></div>
          <span>+</span>
        </div>

        <div className="detail-col desc-col">
          <span>INDEPENDENT DESIGN &</span>
          <span>DEVELOPMENT BASED IN BENGALURU.</span>
        </div>
      </div>
    </motion.div>
  );
}

function App() {
  const [activeId, setActiveId] = useState(null);
  
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Inject Custom X-Axis to Y-Axis Touch/Swipe Mapping seamlessly 
  useEffect(() => {
    let lastTouchX = 0;
    
    const handleTouchStart = (e) => {
      lastTouchX = e.touches[0].clientX;
    };
    
    const handleTouchMove = (e) => {
      const currentX = e.touches[0].clientX;
      const deltaX = lastTouchX - currentX;
      
      // If horizontal swiping is detected, physically translate that to vertical scroll offset!
      if (Math.abs(deltaX) > 2) {
         window.scrollBy({ top: deltaX * 10, behavior: 'instant' }); // Highly increased touch sensitivity
         lastTouchX = currentX;
      }
    };

    const handleWheel = (e) => {
      // Maps horizontal mouse/trackpad swipe precisely to vertical scroll!
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        window.scrollBy({ top: e.deltaX * 5, behavior: 'instant' }); // Increased trackpad sensitivity
      }
    };

    window.addEventListener('touchstart', handleTouchStart);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('wheel', handleWheel);
    };
  }, []);

  useEffect(() => {
    if (activeId !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto'; // Horizontal scroll block is natively on wrapper css
    }
  }, [activeId]);

  return (
    <>
      <div 
        className="app-container" 
        ref={containerRef} 
        style={{ 
          height: activeId ? '100vh' : `${IMAGES.length * 100}vh`, 
        }}
      >
        <Navbar progress={smoothProgress} total={IMAGES.length} />

        <footer className="footer" style={{ mixBlendMode: 'difference' }}>
          <div className="footer-left">
            <strong>INDEPENDENT ARTIST</strong>
          </div>
          <div className="footer-right">
            <a href="#" className="nav-link">EMAIL</a>
            <a href="#" className="nav-link">INSTAGRAM</a>
            <a href="#" className="nav-link">TWITTER</a>
          </div>
        </footer>

        <Carousel progress={smoothProgress} activeId={activeId} onCardClick={setActiveId} />
      </div>

      <AnimatePresence>
        {activeId !== null && (
          <ExpandedView 
            data={IMAGES.find(i => i.id === activeId)} 
            onClose={() => setActiveId(null)} 
          />
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
