import './Button.css';

/* ASSETS */
import WhiteArrow from '../../assets/white-arrow.svg'

function Button({ arrow, buttonStyle, children, ...props }) {
    return (
        <button className={`button ${buttonStyle}`} {...props}>
            {children} {arrow && <img src={WhiteArrow} />}
        </button>
    );
};

export default Button;