import React from 'react'

const EmployeeRecord = ({salary, position, company}) => {
  return (
     <p>
      <span style={{ color: "red", fontWeight: "bold" }}>Salary:</span> {salary} -
      <span style={{ color: "red", fontWeight: "bold" }}> Position:</span> {position} -
      <span style={{ color: "red", fontWeight: "bold" }}> Company:</span> {company}
    </p>
  )
}

export default EmployeeRecord
