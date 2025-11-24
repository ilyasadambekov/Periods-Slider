import React, { FC, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import styles from './index.module.scss';

interface IProps {
  index: number;
  active: boolean;
  stepAngle: number;
  circleSize: number;
  label: string;
  onClick: () => void;
}

const CircleNavigationButton: FC<IProps> = ({
  index,
  active,
  stepAngle,
  circleSize,
  label,
  onClick,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const numberRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLDivElement | null>(null);

  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (!ref.current || !numberRef.current) return;

    if (active || hover) {
      gsap.to(ref.current, {
        scale: 1,
        backgroundColor: 'white',
        borderColor: '#42567A',
        duration: 0.4,
        ease: 'power2.out',
      });

      gsap.to(numberRef.current, {
        color: '#42567A',
        duration: 0.4,
        ease: 'power2.out',
      });
    } else {
      gsap.to(ref.current, {
        scale: 6 / 56,
        backgroundColor: '#42567A',
        borderColor: 'transparent',
        duration: 0.4,
      });

      gsap.to(numberRef.current, {
        color: 'transparent',
        duration: 0.4,
      });
    }

    if (labelRef.current) {
      gsap.to(labelRef.current, {
        opacity: active ? 1 : 0,
        duration: 0.4,
        delay: 0.8,
        ease: 'power2.out',
      });
    }
  }, [active, hover]);

  const angleRad = ((index * stepAngle - 90) * Math.PI) / 180;
  const radius = circleSize / 2;
  const x = Math.cos(angleRad) * radius;
  const y = Math.sin(angleRad) * radius;

  return (
    <div
      ref={ref}
      className={
        active ? `${styles.circleNavigationButton} ${styles.active}` : styles.circleNavigationButton
      }
      style={{ transform: `translate(-50%, -50%) translate(${x}px, ${y}px)` }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={onClick}
    >
      <div ref={numberRef} className={styles.circleNavigationButtonNumber}>
        {index + 1}
      </div>
      <div ref={labelRef} className={styles.circleNavigationButtonLabel}>
        {label}
      </div>
    </div>
  );
};

export default CircleNavigationButton;
