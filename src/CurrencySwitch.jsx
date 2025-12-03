import React from "react";
import { styled } from "@mui/material/styles";
import Switch from "@mui/material/Switch";

const CustomSwitch = styled(Switch)(({ theme }) => ({
    width: 90,
    height: 40,
    padding: 0,
    "& .MuiSwitch-switchBase": {
        padding: 2,
        "&.Mui-checked": {
            transform: "translateX(50px)",
            "& + .MuiSwitch-track": { 
                backgroundColor: "rgb(159, 159, 159)",
            },
        },
    },
    "& .MuiSwitch-thumb": {
        width: 36,
        height: 36,
        backgroundColor: "#ff6f00",
    },
    "& .MuiSwitch-track": {
        borderRadius: 20,
        backgroundColor: "#ff6f00",
        position: "relative",
        "&:after, &:before": {
            content: '""',
            position: "absolute",
            top: "50%",
            transform: "translateY(-50%)",
            fontSize: 12,
            fontWeight: "bold",
            color: "white",
        },
        "&:before": {
            content: '"דולר"',
            left: 10,
        },
        "&:after": {
            content: '"שקל"',
            right: 10,
        }, 
    },
}));

export default function CurrencySwitch({ checked, onChange }) {
    return (
        <CustomSwitch checked={checked} onChange={(e) => onChange(e.target.checked)}/>//the komponnent send her if its dollar and function 
    );//take the value of isdollar and update the switch
}
