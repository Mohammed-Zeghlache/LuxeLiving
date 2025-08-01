import './About2.css';
import AbtImage from '../../../images/Abt2.png'; // Make sure the image is imported

const About2 = () => {
    return (
        <div className='container-abt2'>
            <div className='img-abt2'>
                <img src={AbtImage} alt="About Banner" />
            </div>

            <div className='content-abt2'>
                <div className='text-abt2'>
                    <h1>Functionality</h1>
                    <h1>meets perfection</h1>
                    <p>
                        We care about your comfort and style. Discover furniture that fits your home and personality.<br />
                        Designed with care to bring elegance and function to every corner of your home.<br />
                        Crafted for lasting comfort and timeless design.
                    </p>
                </div>

                <div className='abt2-icons'>
                    <div className='stat-item'>
                        <label>Quality</label>
                        <div className='progress-bar'>
                            <div className='progress-bar-fill' style={{ width: '92%' }}></div>
                        </div>
                    </div>
                    <div className='stat-item'>
                        <label>Creativity</label>
                        <div className='progress-bar'>
                            <div className='progress-bar-fill' style={{ width: '78%' }}></div>
                        </div>
                    </div>
                    <div className='stat-item'>
                        <label>Advertising</label>
                        <div className='progress-bar'>
                            <div className='progress-bar-fill' style={{ width: '80%' }}></div>
                        </div>
                    </div>
                    <div className='stat-item'>
                        <label>Design</label>
                        <div className='progress-bar'>
                            <div className='progress-bar-fill' style={{ width: '85%' }}></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default About2;
