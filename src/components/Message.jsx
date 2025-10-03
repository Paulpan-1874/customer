function Message({ message }) {
  if (!message) return null
  
  const isError = message.includes('失败')
  
  return (
    <div className={`message ${isError ? 'error' : 'success'}`}>
      {message}
    </div>
  )
}

export default Message