import React from 'react'
import Button from 'react-bootstrap/Button';
import{useState}from'react'
const Mycar1 = () => {
//     var company="abc"
//     const onchangevalue=()=>{
//     company="tata"
//     console.log(company)
// };

    const[company,setCompany]=useState('abc')
     const onchangevalue=()=>{
     setCompany("tata")
     console.log(company)
    };
  return (
    <div>
       <Button onClick={onchangevalue} variant="primary">Click Me...</Button>
       <h2 className='text-danger'>Company name is {company}</h2>
    </div>
  )
}

export default Mycar1
