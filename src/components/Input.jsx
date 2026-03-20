import React from 'react'

const InputText = ({label, value, onChange, type}) => {
  return (
    <>
    <label>{label}</label>
    <input type={type || "text"} value={value} onChange={onChange} />
    </>
  )
}

export default InputText