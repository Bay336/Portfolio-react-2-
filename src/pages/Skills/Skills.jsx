import { useState, useEffect, useRef } from 'react';
import Header from '../../components/Header/Header';
import siteData from '../../siteData';
import './Skills.scss';

const BAR_DURATION = 1200;
const STAGGER_STEP = 100;

/* Точное совпадение с CSS cubic-bezier(0.22, 1, 0.36, 1) */
const easeOutQuintApprox = (t) => 1 - Math.pow(1 - t, 3.6);

const SkillPercent = ({ target, delay, active }) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) {
      setValue(0);
      return;
    }

    let rafId;
    const startTime = performance.now() + delay;

    const tick = (now) => {
      const elapsed = now - startTime;

      if (elapsed <= 0) {
        setValue(0);
        rafId = requestAnimationFrame(tick);
        return;
      }

      const progress = Math.min(elapsed / BAR_DURATION, 1);
      const eased = easeOutQuintApprox(progress);
      setValue(Math.round(target * eased));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [target, delay, active]);

  return <span className="skills__group-procent">{value}%</span>;
};

const Skills = () => {
  const [showDetails, setShowDetails] = useState(true);
  const [visibleGroups, setVisibleGroups] = useState({});
  const groupRefs = useRef([]);
  const skillsList = siteData.skillsData || [];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = entry.target.dataset.groupIdx;
            setVisibleGroups((prev) =>
              prev[idx] ? prev : { ...prev, [idx]: true }
            );
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    groupRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [skillsList.length]);

  return (
    <div className="skills">
      <Header />
      <main className="skills__content container">
        <h1 className="skills__title">Навыки</h1>

        <div className="skills__btn">
          <button
            type="button"
            className="skills__toggle"
            onClick={() => setShowDetails((prev) => !prev)}
          >
            {showDetails ? 'Свернуть детали' : 'Показать детали'}
          </button>
        </div>

        {skillsList.map((group, idx) => {
          const isVisible = Boolean(visibleGroups[idx]);

          return (
            <section
              className={`skills__group${isVisible ? ' is-visible' : ''}`}
              key={group.category}
              data-group-idx={idx}
              ref={(el) => {
                groupRefs.current[idx] = el;
              }}
            >
              <h3 className="skills__group-category">{group.category}</h3>
              <div className="skills__group-item">
                {group.items.map((skill, skillIdx) => (
                  <div className="skills__group-name" key={skill.name}>
                    <h3>{skill.name}</h3>

                    {showDetails && (
                      <>
                        <div className="skills__group-risk">
                          <div
                            className="skills__group-fill"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                        <SkillPercent
                          target={Number(skill.level) || 0}
                          delay={Math.min(skillIdx, 7) * STAGGER_STEP}
                          active={isVisible}
                        />
                      </>
                    )}
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </main>
    </div>
  );
};

export default Skills;


