import React from 'react'

export default function Textarea({ text, handleChange }) {
  return (
    <div>
      <div className="form-floating">
        <textarea
          className="form-control"
          placeholder="Leave a comment here"
          id="floatingTextarea"
          value={text}
          onChange={handleChange}
        ></textarea>

      </div>
    </div>
  )
}