import React, { FC, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import styles from './index.module.scss';
import CircleNavigationButton from './CircleNavigationButton';

interface IProps {
  data: TimelinePeriod[];
  activeIndex: number;
  circleSize: number;
  handleButtonClick: (index: number) => void;
}

const CircleNavigation: FC<IProps> = ({ data, activeIndex, circleSize, handleButtonClick }) => {
  const ref = useRef<HTMLDivElement | null>(null);

  const periodsCount = data.length;
  const stepAngle = 360 / periodsCount;

  useEffect(() => {
    if (!ref.current) return;

    const targetRotation = periodsCount * (periodsCount - 1) - activeIndex * stepAngle;

    gsap.to(ref.current, {
      rotation: targetRotation,
      duration: 0.8,
      ease: 'power3.out',
    });

    gsap.to(`.${styles.circleNavigationButton}`, {
      rotation: -targetRotation,
      duration: 0.8,
      ease: 'power3.out',
      transformOrigin: '50% 50%',
    });
  }, [activeIndex, stepAngle]);

  return (
    <div
      ref={ref}
      className={styles.circleNavigation}
      style={{ width: circleSize, height: circleSize }}
    >
      {data.map((period, index) => (
        <CircleNavigationButton
          key={period.id}
          index={index}
          active={index === activeIndex}
          stepAngle={stepAngle}
          circleSize={circleSize}
          label={period.category}
          onClick={() => handleButtonClick(index)}
        />
      ))}
    </div>
  );
};

export default CircleNavigation;
