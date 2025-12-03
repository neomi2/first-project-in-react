import "./Compaign.css";
import React from 'react';
import LinearProgress from '@mui/material/LinearProgress';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Price from "./Price";

function Compaign({ DonateArr, isDollar }) {


  let sum = 0;
  let NewPrecent = 0;
  let totalPrice = 120000;
  for (let i = 0; i < DonateArr.length; i++) {//going over the arr and take the amount 
    sum += Number(DonateArr[i].amount);//and Calculate total amount
    NewPrecent = Math.round((sum / 120000) * 100);//Calculate the precent

    if (NewPrecent > 100) {
      NewPrecent = 100;
    }
  }




  return (<div>
    <img className="img1" src="https://1221.org.il/app/uploads/2023/01/%D7%9B%D7%93%D7%99-%D7%9C%D7%98%D7%A4%D7%9C-%D7%91%D7%97%D7%95%D7%9C%D7%99%D7%9D-%D7%95%D7%A4%D7%A6%D7%95%D7%A2%D7%99%D7%9D-%D7%92%D7%9D-%D7%91%D7%96%D7%9E%D7%9F-%D7%9E%D7%9C%D7%97%D7%9E%D7%94.gif" />
    <h1 className="title" style={{ color: "rgb(242 85 19)" }}>
      סכום היעד הוא <Price isDollar={isDollar} donatePrice={totalPrice} />{/* Sends the data to the price by props and gets the result of the calculation*/}
    </h1>
    {/* mui library the precent graf, The precent is what we calculated above */}
    <Box sx={{ width: '80%', margin: '20px auto', textAlign: 'center' }}>
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Box sx={{ width: '100%', mr: 1 }}>
          <LinearProgress variant="determinate" value={NewPrecent} sx={{ height: 15, borderRadius: 5, backgroundColor: '#eee', '& .MuiLinearProgress-bar': { backgroundColor: '#f25513', }, }} />
        </Box>
        <Box sx={{ minWidth: 35 }}>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {`${Math.round(NewPrecent)}%`}    {/* the precent we calculate above */}
          </Typography>
        </Box>
      </Box>
    </Box>
   <h2> 
    סה"כ סכום התרומות <Price isDollar={isDollar} donatePrice={sum} /></h2>{/* Sends the data to the price by props and gets the result of the calculation */}
    <h2>מספר התרומות {DonateArr.length}</h2>


  </div>

  )
}
export default Compaign;