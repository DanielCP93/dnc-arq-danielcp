import './LoadingSpinner.css';

// ASSETS
import LoadingSpinnerGif from '../../assets/loading-spinner.gif'

// CONTEXT
import { useContext } from 'react';
import { AppContext } from '../../contexts/AppContext';

function LoadingSpinner() {
    const appContext = useContext(AppContext)
    return (
        <div className="d-flex al-center jc-center loading-overlay-container">
            <img src={LoadingSpinnerGif} alt="Loading" height="150px" />
        </div>
    );
};

export default LoadingSpinner;