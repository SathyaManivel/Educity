import './Campus.css';
import gallery_1 from '../../assets/cimage.jpg';
import gallery_2 from '../../assets/c2image.png';
import gallery_3 from '../../assets/c3image.jpg';
import gallery_4 from '../../assets/c4image.avif';
import white_arrow from '../../assets/whitearrow.png';

export default function Campus() {
  return (
    <div className='campus'>
      <div className="gallery">
        <img src={gallery_1} alt="" />
        <img src={gallery_2} alt="" />
        <img src={gallery_3} alt="" />
        <img src={gallery_4} alt="" />
      </div>
      <button className='btn dark-btn'>See more here <img src={white_arrow} alt="" /></button>
    </div>
  )
}
