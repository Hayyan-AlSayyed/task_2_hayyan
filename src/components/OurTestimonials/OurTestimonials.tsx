import { useState } from 'react';
import TestimonialCard from '../TestimonialCard/TestimonialCard';
import type { TestimonialsSectionProps } from '../../types';
import arrowLeft from '/assets/imgs/arrow-left.png';
import arrowRight from '/assets/imgs/arrow-right.png';
import './OurTestimonials.css';
import SectionHeader from '../SharedComponents/SectionHeader/SectionHeader';
import { FadeIn } from '../../Animation/FadeIn';

const OurTestimonials = ({ header: { title, subTitle, description }, testimonials }: TestimonialsSectionProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const totalItems = testimonials.length;



  const nextSlide = () => {
    if (currentIndex < totalItems - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  return (
    <section className="testimonials-section wrapper m-section" id='testimonials'>
      <SectionHeader
        title={title}
        subTitle={subTitle}
        description={description}
      />

      <FadeIn>
        <div className="slider-container">
          <div className="slider-viewport">
            <div
              className="slider-track"
              style={{
                transform: `translateX(calc(-${currentIndex} * (100% / var(--items-per-view))))`,
              }}
            >
              {testimonials.map((testimonial) => (
                <div className="slider-item" key={testimonial.id}>
                  <TestimonialCard {...testimonial} />
                </div>
              ))}
            </div>
          </div>

          <div className="control__Buttons">
            <button className="slider-btn prev center-flex" onClick={prevSlide} disabled={currentIndex === 0}>
              <img src={arrowLeft} alt="Previous" />
            </button>
            <button className="slider-btn next center-flex" onClick={nextSlide} disabled={currentIndex >= totalItems - 1}>
              <img src={arrowRight} alt="Next" />
            </button>
          </div>
        </div>
      </FadeIn>

    </section>
  );
};

export default OurTestimonials;
