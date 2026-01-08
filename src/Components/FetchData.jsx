import React from 'react'
import UseFetch from './UseFetch'

const FetchData = () => {
  const [data]=UseFetch('https://api.npoint.io/9045c260b1565daa9e15')
  console.log(data)
  return (
    <>
     <h1 className='usefetch_heading'>Use Fetch Custom Hook</h1>
     <ul className='list_data_main'>
       
        {data && data.map((item,index)=>(
          <li key={index} className='list_data'>
            <h3>{item.name}</h3>
            <p><strong>Importance: </strong>{item.importance}</p>
            <img src={item.image} alt={item.name} width={100}/>
            <p><strong>Benefits: </strong>{item.benefits}</p>
            <p><strong>Time to eat: </strong>{item.best_time_to_intake}</p>

          </li>
        ))}
     </ul>
    </>
  )
}

export default FetchData