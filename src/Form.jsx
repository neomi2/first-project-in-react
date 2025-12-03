import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Form.css";
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { Paper, Typography } from "@mui/material";
import moment from "moment";


function Form({ addFunc ,sortedDonations}) {//we get the function in props from app
    const [name, setname] = useState('');
    const [amount, setamount] = useState('');
    const [akdasha, setakdasha] = useState('');
    const [time, settime] = useState('');
    const [id, setId] = useState('4');//id start from 4 beacuse of the full arr until 3


    let navigate = useNavigate()//this is a dom router function that allows switching between pages.

    const nameOnChange = (e) => { //the function is updates  the name  
        setname(e.target.value);//by getting the value of the writing in input
    }

    const amountOnChange = (e) => {
        setamount(e.target.value);//כנ"ל
    }

    const akdashaOnChange = (e) => {
        setakdasha(e.target.value);//כנ"ל
    }

    const now = moment();//save the current time
    const formattedTimeWithHours = now.format("DD / MM / YYYY HH:mm");//give string of date like DD / MM / YYYY HH:mm

    return (
        <>
            <h1 className="head">טופס התרומה </h1>
            {/* all from the mui library  ,the paper is the frame מסגרת*/}
            <Paper elevation={6}
                sx={{ p: 4, borderRadius: 3, maxWidth: 600, margin: "auto", mt: 5, height: 410 }}>

                <li>
                    <Box sx={{ width: 500, maxWidth: '100%', margin: 5 }} dir="rtl">
                        <TextField fullWidth label="הכנס שם" id="fullWidth" className="EnterName" onChange={nameOnChange} dir="rtl" />
                        {/* on change we save the value of the writing in the input by calling the function */}
                    </Box>
                </li>
                <li>
                    <Box sx={{ width: 500, maxWidth: '100%', margin: 5 }}>
                        <TextField fullWidth label="הכנס סכום" id="fullWidth" className="EnterAmount" onChange={amountOnChange} />
                    </Box>
                </li>
                <li>
                    <Box sx={{ width: 500, maxWidth: '100%', margin: 5 }}>
                        <TextField fullWidth label="הכנס הקדשה" id="fullWidth" className="EnterAkdasha" onChange={akdashaOnChange} />
                    </Box>
                </li>
                <li>
                    <Button sx={{ height: 50, width: 500, maxWidth: '100%', margin: 5, color: " white", fontSize: 30, backgroundColor: "rgb(246, 104, 43)" }} variant="outlined" color="error"
                        className="buttondonate" onClick={() => {
                            addFunc({ id: sortedDonations.length + 1,name, amount: Number(amount), akdasha, time: formattedTimeWithHours });//returns the function to app with the new values ​​changed in the input
                            navigate("/List");//moves to list page
                        }}>
                        תרום עכשיו
                    </Button>
                </li>

            </Paper>





        </>
    )
}
export default Form;