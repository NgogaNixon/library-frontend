import React, { useState, useEffect } from 'react'
import Button from './Button'

function OfficeList(props) {

    const [offices, setOffices] = useState([]);
    const [search, setSearch] = useState("");

    // load all offices when the page opens
    useEffect(() => {
        loadOffices();
    }, []);

    function loadOffices(){
        fetch("http://localhost:8083/api/office/all")
        .then(res => res.json())
        .then(data => setOffices(data))
        .catch(err => console.log("Error:", err));
    }

    function handleDelete(officeNumber){
        if (!window.confirm("Delete this office?")) {
            return;
        }

        fetch("http://localhost:8083/api/office/delete/" + officeNumber, {
            method: "DELETE"
        })
        .then(res => res.text())
        .then(message => {
            alert(message);
            loadOffices();
        })
        .catch(err => {
            console.log("Error:", err);
            alert("Could not delete");
        });
    }

    // search by office name or office number
    const filteredOffices = offices.filter(office =>
        office.name.toLowerCase().includes(search.toLowerCase()) ||
        String(office.officeNumber).includes(search)
    );

  return (
    <div>
        <h1>ALL OFFICES</h1>

        <input
            type="text"
            placeholder="Search by office name or number"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
        />
        <br/><br/>

        <table border="1" style={{ margin: '0 auto' }}>
            <thead>
                <tr>
                    <th>Office Number</th>
                    <th>Office Name</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {
                    filteredOffices.map(office =>
                        <tr key={office.id}>
                            <td>{office.officeNumber}</td>
                            <td>{office.name}</td>
                            <td>
                                <Button text="Update" onClick={() => console.log("Update later")}/>
                                <Button text="Delete" onClick={() => handleDelete(office.officeNumber)}/>
                            </td>
                        </tr>
                    )
                }
            </tbody>
        </table>

        <br/>
        <Button text="Back to home" onClick={props.onBack}/>
    </div>
  )
}

export default OfficeList
