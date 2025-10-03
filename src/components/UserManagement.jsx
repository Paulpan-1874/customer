import { useState, useEffect } from 'react'

function UserManagement({ onMessage }) {
  const [users, setUsers] = useState([])
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  // 获取用户列表
  const fetchUsers = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/users')
      const data = await response.json()
      setUsers(data)
      onMessage('获取用户列表成功')
    } catch (error) {
      onMessage('获取用户列表失败：' + error.message)
      console.error('获取用户列表失败:', error)
    } finally {
      setLoading(false)
    }
  }

  // 创建新用户
  const handleCreateUser = async (e) => {
    e.preventDefault()
    
    if (!username || !email) {
      onMessage('请输入用户名和电子邮件')
      return
    }

    try {
      setLoading(true)
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, email }),
      })
      
      if (response.ok) {
        const data = await response.json()
        onMessage(`用户创建成功: ${data.username}`)
        setUsername('')
        setEmail('')
        fetchUsers() // 重新获取用户列表
      } else {
        const errorData = await response.json()
        onMessage('创建用户失败：' + errorData.message)
      }
    } catch (error) {
      onMessage('创建用户失败：' + error.message)
      console.error('创建用户失败:', error)
    } finally {
      setLoading(false)
    }
  }

  // 组件挂载时获取用户列表
  useEffect(() => {
    fetchUsers()
  }, [])

  return (
    <div className="user-management">
      <h2>用户管理</h2>
      
      {/* 创建用户表单 */}
      <form onSubmit={handleCreateUser} className="create-user-form">
        <h3>创建新用户</h3>
        <div>
          <label>用户名:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="输入用户名"
            disabled={loading}
          />
        </div>
        <div>
          <label>电子邮件:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="输入电子邮件"
            disabled={loading}
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? '创建中...' : '创建用户'}
        </button>
      </form>

      {/* 用户列表 */}
      <div className="user-list">
        <h3>用户列表</h3>
        <button onClick={fetchUsers} disabled={loading}>
          {loading ? '加载中...' : '刷新用户列表'}
        </button>
        {users.length === 0 ? (
          <p>暂无用户数据</p>
        ) : (
          <ul>
            {users.map((user) => (
              <li key={user.id}>
                {user.username} - {user.email} (创建于: {new Date(user.createdAt).toLocaleString()})
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default UserManagement