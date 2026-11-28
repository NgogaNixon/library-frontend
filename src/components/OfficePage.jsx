import React, { useState } from 'react'
import Button from './Button'

function OfficePage(props) {

    const [officeNumber, setOfficeNumber] = useState("");
    const [name, setName] = useState("");

    function handleSave(){
        const office = {
            officeNumber: Number(officeNumber),
            name: name
        };

        fetch("http://localhost:8083/api/office/save", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(office)
        })
        .then(res => res.text())
        .then(message => {
            alert(message);
            setOfficeNumber("");
            setName("");
        })
        .catch(err => {
            console.log("Error:", err);
            alert("Could not save");
        });
    }

  return (
    <div>
        <h1>OFFICE</h1>

        <div>
            <label>Office Number</label>
            <br/>
            <input
                type="text"
                value={officeNumber}
                onChange={(e) => setOfficeNumber(e.target.value)}
            />
        </div>
        <br/>
        <div>
            <label>Office Name</label>
            <br/>
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
        </div>
        <br/>

        <Button text="SAVE" onClick={handleSave}/>
        <br/>
        <Button text="Back to home" onClick={props.onBack}/>
    </div>
  )
}

export default OfficePage
