import React, { FC, useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import styles from './index.module.scss';
import { EffectFade } from 'swiper/modules';
import CircleNavigation from './CircleNavigation';
import Slide from './Slide';

interface IProps {
  data: TimelinePeriod[];
  circleSize?: number;
}

const PeriodsSlider: FC<IProps> = ({ data, circleSize = 530 }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const [fromYear, setFromYear] = useState(data[0].from);
  const [toYear, setToYear] = useState(data[0].to);

  const swiperRef = useRef<SwiperType | null>(null);

  const periodsCount = data.length;

  useEffect(() => {
    const targetFrom = data[activeIndex].from;
    const targetTo = data[activeIndex].to;

    const intervalSpeed = 10;

    const createStepper = (
      current: number,
      target: number,
      setter: React.Dispatch<React.SetStateAction<number>>
    ) => {
      if (current === target) return undefined;

      const step = current < target ? 1 : -1;

      const id = window.setInterval(() => {
        setter((prev) => {
          if ((step > 0 && prev >= target) || (step < 0 && prev <= target)) {
            return target;
          }
          return prev + step;
        });
      }, intervalSpeed);

      return id;
    };

    const fromId = createStepper(fromYear, targetFrom, setFromYear);
    const toId = createStepper(toYear, targetTo, setToYear);

    return () => {
      if (fromId) window.clearInterval(fromId);
      if (toId) window.clearInterval(toId);
    };
  }, [activeIndex]);

  const handleCircleNavigationButtonClick = (index: number) => {
    setActiveIndex(index);
    swiperRef.current?.slideTo(index);
  };

  const handlePrev = () => {
    swiperRef.current?.slidePrev();
  };

  const handleNext = () => {
    swiperRef.current?.slideNext();
  };

  return (
    <div className={styles.periodsSliderWrap}>
      <div className={styles.title}>
        Исторические
        <br />
        даты
      </div>

      <CircleNavigation
        data={data}
        circleSize={circleSize}
        activeIndex={activeIndex}
        handleButtonClick={handleCircleNavigationButtonClick}
      />

      <h1 className={styles.years}>
        <span className={styles.from}>{fromYear}</span>
        {'  '}
        <span className={styles.to}>{toYear}</span>
      </h1>

      <div className={styles.bottom}>
        <div className={styles.pagination}>
          <span className={styles.slideCount}>
            {(activeIndex + 1).toString().padStart(2, '0')}/
            {periodsCount.toString().padStart(2, '0')}
          </span>

          <div className={styles.navButtons}>
            <button className={styles.navButton} disabled={activeIndex === 0} onClick={handlePrev}>
              <svg
                width="9"
                height="14"
                viewBox="0 0 9 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7.66418 0.707108L1.41419 6.95711L7.66418 13.2071"
                  stroke="#42567A"
                  strokeWidth="2"
                />
              </svg>
            </button>
            <button
              className={styles.navButton}
              disabled={activeIndex === periodsCount - 1}
              onClick={handleNext}
            >
              <svg
                width="9"
                height="14"
                viewBox="0 0 9 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0.707092 0.707108L6.95709 6.95711L0.707093 13.2071"
                  stroke="#42567A"
                  strokeWidth="2"
                />
              </svg>
            </button>
          </div>
        </div>

        <div>
          <Swiper
            modules={[Navigation, EffectFade]}
            onSwiper={(swiper: SwiperType) => (swiperRef.current = swiper)}
            onSlideChange={(swiper: SwiperType) => setActiveIndex(swiper.realIndex)}
            slidesPerView={1}
            allowTouchMove={false}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            speed={800}
          >
            {data.map((period) => (
              <SwiperSlide key={period.id}>
                <Slide events={period.events} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default PeriodsSlider;
