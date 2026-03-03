import React from 'react'
import UseFetch from '../Utils/UseFetch'
import usePagination from '../Utils/UsePagination'
import { useNavigate } from 'react-router-dom'

const EmailPage = () => {
    const url = "https://jsonplaceholder.typicode.com/comments"
    const{data} = UseFetch(url)
    
    const{currentPage,totalPages, currentData,nextPage,prevPage} = usePagination(data)
    const navigate = useNavigate()

  return (
    <div>
      <button onClick={() => navigate('/')}>Name</button>
        <table cellPadding="10" border="1">
            <thead>
                <tr>
                    <th>S.No</th>
                    <th>Commentary Email</th>
                </tr>
            </thead>
            <tbody>
                {currentData.map((currentData) =>(
                    <tr key={currentData.id}>
                        <td>{currentData.id}</td>
                        <td>{currentData.email}</td>
                    </tr>
               
                ))}
            </tbody>
        </table>
        <button onClick={prevPage} disabled={currentPage === 1}>
        Prev
      </button>

      <span>
        Page {currentPage} of {totalPages}
      </span>

      <button onClick={nextPage} disabled={currentPage === totalPages}>
        Next
      </button>


    </div>
  )
}

export default EmailPage