import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import CardActions from '@mui/material/CardActions';
import Button from '@mui/material/Button';
import Price from './Price';
import moment from 'moment';

export default function OneDonation({ isDollar, donate }) {//we get in props from list the donate
    const getTimeAgo = (time) => {//gets the time \/ and calculate the time that over
        const parsedDate = moment(time, "DD / MM / YYYY HH:mm");//save a string of date like DD / MM / YYYY HH:mm
        const now = moment();//save the current time
        const duration = moment.duration(now.diff(parsedDate));//calculate the time between new to the date

        const days = Math.floor(duration.asDays());//return the diffrence by days
        const hours = duration.hours();//return the diffrence by hours
        const minutes = duration.minutes();//return the diffrence by minutes

        return `${days} ימים ${hours} שעות ${minutes} דקות`;
    };

    return ( 
        //all from the mui library
        <Box sx={{ minWidth: 275, width: 650, margin: '20px auto' }}>
            <Card variant="outlined" sx={{ borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.15)', backgroundColor: 'white', }}>
                <CardContent sx={{ direction: 'rtl', marginRight: 5 }}>
                    <Typography variant="h5" component="div" sx={{ color: '#f25513', fontWeight: 'bold' }}>
                        שם התורם: {donate.name}{/* we show the name that we gets from props */}
                    </Typography>
                    <Typography sx={{ color: 'text.secondary', mb: 1.5 }}>
                        סכום התרומה:
                        <Price isDollar={isDollar} donatePrice={donate.amount} />{/* Sends the data to the price by props and gets the result of the calculation */}
                    </Typography>
                    <Typography variant="body2">
                        הקדשה: {donate.akdasha}{/* כנ"ל */}
                    </Typography>
                    <Typography variant="body2">
                        תאריך התרומה: {donate.time}{/* כנ"ל */}
                    </Typography>
                    <Typography variant="body2">
                        נתרם לפני: {getTimeAgo(donate.time)} {/*call the function getTimeAgo and give the time of the donate*/}
                    </Typography>
                </CardContent>
                <CardActions>
                    <Button sx={{ marginRight: 60 }} size="small" color="warning"> תודה על התרומה❤️</Button>
                </CardActions>
            </Card>
        </Box>
    );
}
