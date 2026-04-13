import { FadeIn } from '../../../Animation/FadeIn';
import type { BenefitsSectionProps } from '../../../types';
import SectionHeader from '../../SharedComponents/SectionHeader/SectionHeader';
import BenefitCard from '../BenifitCard/BenifitCard';
import './BenifitSection.css';

const BenefitsSection = ({ header: { title, subTitle, description }, benefits }: BenefitsSectionProps) => {
  return (
    <section className="benefits-section wrapper m-section" id="benefits">
      <SectionHeader
        subTitle={subTitle}
        title={title}
        description={description}
      />

      <div className="benefits-grid">
        {benefits.map((benefit) => (
          <FadeIn>
            <BenefitCard
              key={benefit.id}
              id={benefit.id}
              title={benefit.title}
              description={benefit.description}
              icon={benefit.icon}
            />
          </FadeIn>
        ))}
      </div>
    </section >
  );
};

export default BenefitsSection;
