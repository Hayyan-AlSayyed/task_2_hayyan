import type { IBenefit } from '../../../types';
import './BenefitCard.css';

const BenifitCard = ({ title, description, icon }: IBenefit) => {
  return (
    <div className="benefit-card p-relative">
      <div className="benefit-card__icon-box center-flex">
        <img src={icon} alt={title} />
      </div>
      <h3 className="benefit-card__title">{title}</h3>
      <p className="benefit-card__description">{description}</p>
    </div>
  );
};

export default BenifitCard;
