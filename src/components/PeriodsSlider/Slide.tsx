import React, { FC, useRef, useState } from 'react';
import styles from './index.module.scss';

interface IProps {
  events: TimelineEvent[];
}

const Slide: FC<IProps> = ({ events }) => {
  const ref = useRef<HTMLDivElement | null>(null);

  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const handleScroll = () => {
    const el = ref.current;
    if (!el) return;

    const start = el.scrollLeft <= 0;
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;

    setAtStart(start);
    setAtEnd(end);
  };

  const scrollLeft = () => {
    if (!ref.current) return;
    ref.current.scrollBy({
      left: -400,
      behavior: 'smooth',
    });
  };

  const scrollRight = () => {
    if (!ref.current) return;
    ref.current.scrollBy({
      left: 400,
      behavior: 'smooth',
    });
  };

  return (
    <div className={styles.slideWrap}>
      <div ref={ref} className={styles.slide} onScroll={handleScroll}>
        {events.map((event) => (
          <div key={event.id} className={styles.eventBlock}>
            <h4 className={styles.year}>{event.year}</h4>
            <p className={styles.text}>{event.text}</p>
          </div>
        ))}
      </div>

      {!atStart && (
        <button className={`${styles.scrollableNavButton} ${styles.left}`} onClick={scrollLeft}>
          <svg
            width="8"
            height="12"
            viewBox="0 0 8 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7.29291 0.707093L2.29291 5.70709L7.29291 10.7071"
              stroke="#3877EE"
              strokeWidth="2"
            />
          </svg>
        </button>
      )}

      {!atEnd && (
        <button className={`${styles.scrollableNavButton} ${styles.right}`} onClick={scrollRight}>
          <svg
            width="8"
            height="12"
            viewBox="0 0 8 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0.707092 0.707093L5.70709 5.70709L0.707093 10.7071"
              stroke="#3877EE"
              strokeWidth="2"
            />
          </svg>
        </button>
      )}
    </div>
  );
};

export default Slide;
