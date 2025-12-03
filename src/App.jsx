import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useState, useMemo } from 'react';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Compaign from './Compaign'
import List from './List'
import NavBar from "./NavBar";
import Form from "./Form";
import { fromDolarToShekel } from "./dolarFunction";

function App() {

  const [DonateArr, setDonateArr] = useState([
    //the arr
    { id: 1, name: 'נעמי', amount: 3000, akdasha: 'לעילוי נשמת', time: " 27 / 02 / 2025 16:12" },
    { id: 2, name: 'מיכל', amount: 500, akdasha: 'לרפואת חולים', time: "22 / 01 / 2024 12:30" },
    { id: 3, name: 'עדי', amount: 250, akdasha: 'לזיווגים', time: "17 / 05 / 2025 14:00" },])


  const addFunc = (donate) => {
    if (donate.name.length >= 2 && donate.amount > 10) {//check if the name is correct,and the amount  >10
      if (isDollar)//if the page is on dollar status
        donate.amount = fromDolarToShekel(donate.amount, 3.25);//call to function with new value
      let copy = [...DonateArr];//copy the arr
      copy.push(donate)//adds a new object
      setDonateArr(copy);//updating the state with the new copy
      setSearchTerm("");  //restart the search input
    } else {
      alert("יש להקליד שם פרטי ושם משפחה וסכום מעל 10 ש'ח")
    }
  }


  const [sortType, setSortType] = useState("");
  const sortedDonations = useMemo(() => {
    const arr = [...DonateArr];//copy of the arr

    switch (sortType) {
      case 1: // חדש קודם
        return arr.sort((a, b) => {
          const [da, ma, ya] = a.time.split('/').map(x => parseInt(x.trim()));//מפצל לפי "/" מסיר רווחים והופך למספר
          const [db, mb, yb] = b.time.split('/').map(x => parseInt(x.trim()));
          return new Date(yb, mb - 1, db) - new Date(ya, ma - 1, da);//מחזיר את ההפרש בין התאריך הראשון והשני כדי לסדר לפי חדש מול ישן
        });
      case 2: // ישן קודם
        return arr.sort((a, b) => {
          const [da, ma, ya] = a.time.split('/').map(x => parseInt(x.trim()));
          const [db, mb, yb] = b.time.split('/').map(x => parseInt(x.trim()));
          return new Date(ya, ma - 1, da) - new Date(yb, mb - 1, db);
        });
      case 3: // סכום גבוה לנמוך
        return arr.sort((a, b) => b.amount - a.amount);
      default:
        return arr;
    }
  }, [DonateArr, sortType]);//תריץ את החישוב של useMemo שוב רק אם אחד מהערכים ב־[DonateArr, sortType] השתנה


  const [isDollar, setIsDollar] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const filteredDonations = useMemo(() => {
    return sortedDonations.filter(donation =>//its filter the donate 
      donation.name.includes(searchTerm) ||//if the donate includes the name we write in the input
      donation.akdasha.includes(searchTerm)//or if the donate includes the akdasha we write in the input or letter
    );
  }, [sortedDonations, searchTerm]);


  const setIsDollarChanged = (isDollar) => {//get if its dollar or shekel by true or false
    setIsDollar(isDollar)//Updating the state 
  }

  return (
    <div className="page"><BrowserRouter>
      <NavBar isDollar={isDollar} setIsDollar={setIsDollarChanged} />{/* send as props boolean if its dollar or shekel and the function setIsDollarChanged */}
      <Compaign DonateArr={DonateArr} isDollar={isDollar} />{/*send as props the arr  and boolean if its dollar or shekel  */}


      <Routes>{/* Allows you to move between pages and sending by props the functions*/}
        <Route path="/List" element={<List isDollar={isDollar} sortedDonations={filteredDonations} onSortChange={setSortType} setSearchTerm={setSearchTerm} />} />
        <Route path="/Form" element={<Form addFunc={addFunc} sortedDonations={filteredDonations}/>} />
      </Routes>
    </BrowserRouter>
    </div>
  )
}

export default App
