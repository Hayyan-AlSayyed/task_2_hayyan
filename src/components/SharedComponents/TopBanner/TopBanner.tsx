import type { ITopBanner } from '../../../types';
import './TopBanner.css';
import { Link } from 'react-router-dom';


const TopBanner = ({ text, link, icon }: ITopBanner) => {
  return (
    <div className="TopBanner center-flex p-relative">
      <img className='bottom-vector p-absolute' src="./assets/imgs/BottomTopBannnerAbstract.png" />
      <img className='top-vector p-absolute' src="./assets/imgs/AbstractDesign.png" />
      <img className='right-vector p-absolute' src="./assets/imgs/right-vector.png" />
      <img className='left-vector p-absolute' src="./assets/imgs/left-vector.png" />

      <Link to={link} className="TopBannerContent p-relative flex">
        <span>{text}</span>
        <span className="top-banner-icon center-flex">
          <img src={icon} alt="arrow" />
        </span>
      </Link>
    </div>
  );
};

export default TopBanner;
