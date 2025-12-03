import { fromShekelToDolar, fromDolarToShekel } from './dolarFunction';
import "./Price.css"; 

function Price({ donatePrice, isDollar }) {
    const dollarGate = 3.25;
//if its dollar send to the function fromShekelToDolar with the new value else show the regular price
    const convertedPrice = isDollar ? fromShekelToDolar(donatePrice, dollarGate) : donatePrice;
    //style the price 3 numbers after point and add ","
    const formattedPrice = convertedPrice.toLocaleString(undefined, { maximumFractionDigits: 0 });

    return (
        <span className='price'>
            {formattedPrice} {isDollar ? '$' : '₪'}{/* on the screen we see if its dollar $ or ₪ and the price*/}
        </span>
    );
}

export default Price;





