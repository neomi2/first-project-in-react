import * as React from 'react';
import OneDonation from "./OneDonation";
import "./List.css";
import Compaign from "./Compaign";
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

function List({ isDollar, sortedDonations, onSortChange, setSearchTerm }) {
    const [Sortt, setSortt] = React.useState("");

    const handleChange = (event) => {
        const value = event.target.value;//take the value of the event (the sort) if its 1/2/3
        setSortt(value);onSortChange(value);    //change the sort type
    };

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);//take the value of what writing in the input and update the value of search
    }

    return (<div>
        <div className='titlesort'>
            {/* desine by mui library  */}
            <h1 className="DonateTitle">רשימת התרומות </h1>
            <Box component="form" sx={{ '& > :not(style)': { m: 1, width: '15ch' } }} noValidate autoComplete="off" >
                <TextField label="חיפוש" variant="standard" color="warning" focused onChange={handleSearch} />{/*on change call the function  handleSearch of the search */}
            </Box>
            <FormControl sx={{ m: 1, minWidth: 80, marginLeft: 57, zIndex: 0 }} size="small">
                <InputLabel id="demo-select-small-label">מיון</InputLabel>
                <Select labelId="demo-select-small-label" id="demo-select-small" value={Sortt} label="Sortt"
                    onChange={handleChange}> {/*on change call the function  handleChange of the sort */}
                    <MenuItem value=""><em>בחר</em></MenuItem>{/*all the options of sort */}
                    <MenuItem value={1}>חדש</MenuItem>
                    <MenuItem value={2}>ישן</MenuItem>
                    <MenuItem value={3}>סכום</MenuItem>
                </Select>
            </FormControl>



        </div>
        <div className="oneDonation">
            {sortedDonations.map((donate,index) => (//Goes through each donation, sends it the props it needs
                <OneDonation isDollar={isDollar} key={index} donate={donate} />//and then returns the entire list with the donations shows
            ))}

        </div>
    </div>
    )
}
export default List;