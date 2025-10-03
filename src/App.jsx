import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import UserManagement from './components/UserManagement'
import CustomerManagement from './components/CustomerManagement'
import Message from './components/Message'

function App() {
  const [count, setCount] = useState(0)
  const [message, setMessage] = useState('')

  // 处理消息显示
  const handleMessage = (newMessage) => {
    setMessage(newMessage)
    // 3秒后自动清除消息
    setTimeout(() => {
      setMessage('')
    }, 3000)
  }

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React + Express + SQLite</h1>
      
      {/* 计数器部分 */}
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>

      {/* 消息显示组件 */}
      <Message message={message} />

      {/* 用户管理组件 */}
      <UserManagement onMessage={handleMessage} />

      {/* 客户管理组件 */}
      <CustomerManagement onMessage={handleMessage} />

      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
