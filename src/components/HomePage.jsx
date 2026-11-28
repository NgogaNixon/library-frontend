import React from 'react'

function HomePage() {

    const gender = 'F';

    const courses = [
        {
            code: "INSY188",
            name: "Web Technology and Internet",
            time: "16:00 - 21:00"
        },
        {
            code: "INSY189",
            name: "Software Testing",
            time: "16:00 - 21:00"
        }
    ]

    const books = [
        {
            code: "Web001",
            name: "Full stack web technology",
            author: "Shema",
            price: 200
        },
        {
            code: "SOD001",
            name: "Mastering Software engineering",
            author: "Ines",
            price: 190
        },
        {
            code: "FIN001",
            name: "Foundation of Finance",
            author: "Eric",
            price: 100
        }
    ]

  return (
    <div>
        <div><h2>This is the home page</h2></div>
        <div><p>These are the available books :<br/></p></div>

        <div>{
            gender === 'F' ? <div>hello </div> : <div>hello Boy</div>
        }</div>

        <h2>All Courses</h2>
        <div>
            {
                courses.map(course =>
                    <div key={course.code} style={{ border: '2px solid blue', margin: '10px 0' }}>
                        <p>{course.code}</p>
                        <p>{course.name}</p>
                        <p>{course.time}</p>
                    </div>
                )
            }
        </div>

        <div><p>This is the available books:</p></div>
        <div>
            <ol>
            {
                books.map(book =>
                    <li key={book.code}>
                        This is the name of {book.name}, its author is {book.author}, and its price is {book.price}
                    </li>
                )
            }
            </ol>
        </div>
    </div>
  )
}

export default HomePage