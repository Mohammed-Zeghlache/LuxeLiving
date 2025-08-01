import './About3.css'
import Abt4 from '../../../images/Abt4.png';
import Abt5 from '../../../images/Abt5.png';
import BReac2 from '../../../images/BReac2.png';

const About3 = () => {

    return (
        <div className='container-abt3' >
            <h3>Last blog post</h3>
            <div className='img1-abt3' >
                <img src={BReac2} alt="About 3" />
                <p>sept 26</p>
                <p>Paint your office in natural </p>
                <p>colors only</p>
                <button className='btn-abt3' type='button' >Read more</button>
            </div>
            <div className='img2-abt3' >
                <img src={Abt4} alt="About 3" />
                <p>sept 26</p>
                <p>Paint your office in natural </p>
                <p>colors only</p>
                <button className='btn-abt3' type='button' >Read more</button>

            </div>
            <div className='img3-abt3' >
                <img src={Abt5} alt="About 3" />
                <p>sept 26</p>
                <p>Paint your office in natural </p>
                <p>colors only</p>
                <button className='btn-abt3' type='button' >Read more</button>

            </div>
        </div>
    )
}
export default About3;