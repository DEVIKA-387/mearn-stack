import React from 'react'
import Button from 'react-bootstrap/Button';

export const Mycar = (props) => {
    const clickhandler=()=>{
        alert('Click event generated')
    }
    let login=true;
  return (
    <div>
      <h1 className='text-success'>Mycar's brand is{props.brand}</h1>
      <Button onClick={clickhandler} variant="primary">Click Me...</Button>
      {login?<h1>welcome...</h1>:<h1>Please login...</h1>}
    </div>
  )
}

export default Mycar
