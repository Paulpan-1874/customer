import { useState } from 'react'

function CustomerManagement({ onMessage }) {
  const [customers, setCustomers] = useState([])
  const [shopName, setShopName] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [address, setAddress] = useState('')
  const [csvData, setCsvData] = useState('')
  const [loading, setLoading] = useState(false)

  // 获取客户列表
  const fetchCustomers = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/customers')
      const data = await response.json()
      setCustomers(data)
      onMessage('获取客户列表成功')
    } catch (error) {
      onMessage('获取客户列表失败：' + error.message)
      console.error('获取客户列表失败:', error)
    } finally {
      setLoading(false)
    }
  }

  // 创建新客户
  const handleCreateCustomer = async (e) => {
    e.preventDefault()
    
    if (!shopName || !phoneNumber || !address) {
      onMessage('请输入店名、电话号码和地址')
      return
    }

    try {
      setLoading(true)
      const response = await fetch('/api/customers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ shopName, phoneNumber, address }),
      })
      
      if (response.ok) {
        const data = await response.json()
        onMessage(`客户创建成功: ${data.shopName}`)
        setShopName('')
        setPhoneNumber('')
        setAddress('')
        fetchCustomers() // 重新获取客户列表
      } else {
        const errorData = await response.json()
        onMessage('创建客户失败：' + errorData.message)
      }
    } catch (error) {
      onMessage('创建客户失败：' + error.message)
      console.error('创建客户失败:', error)
    } finally {
      setLoading(false)
    }
  }

  // 批量导入客户
  const handleBulkImport = async (e) => {
    e.preventDefault()
    
    if (!csvData.trim()) {
      onMessage('请输入批量客户数据')
      return
    }

    try {
      setLoading(true)
      const response = await fetch('/api/customers/bulk', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ csvData }),
      })
      
      if (response.ok) {
        const data = await response.json()
        onMessage(data.message)
        setCsvData('') // 清空输入框
        fetchCustomers() // 重新获取客户列表
      } else {
        const errorData = await response.json()
        onMessage('批量导入失败：' + errorData.message)
      }
    } catch (error) {
      onMessage('批量导入失败：' + error.message)
      console.error('批量导入失败:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="customer-management">
      <h2>客户管理</h2>
      
      {/* 创建客户表单 */}
      <form onSubmit={handleCreateCustomer} className="create-customer-form">
        <h3>创建新客户</h3>
        <div>
          <label>店名:</label>
          <input
            type="text"
            value={shopName}
            onChange={(e) => setShopName(e.target.value)}
            placeholder="输入店名"
            disabled={loading}
          />
        </div>
        <div>
          <label>电话号码:</label>
          <input
            type="tel"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="输入电话号码"
            disabled={loading}
          />
        </div>
        <div>
          <label>地址:</label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="输入地址"
            disabled={loading}
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? '创建中...' : '创建客户'}
        </button>
      </form>

      {/* 批量导入客户表单 */}
      <form onSubmit={handleBulkImport} className="bulk-import-form">
        <h3>批量导入客户</h3>
        <div>
          <label>批量客户数据（每行一个客户，用逗号分隔店名、电话和地址）:</label>
          <textarea
            value={csvData}
            onChange={(e) => setCsvData(e.target.value)}
            placeholder="示例：\n张三商店,13800138000,北京市朝阳区\n李四超市,13900139000,上海市浦东新区"
            rows="6"
            disabled={loading}
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? '导入中...' : '批量导入'}
        </button>
      </form>

      {/* 客户列表 */}
      <div className="customer-list">
        <h3>客户列表</h3>
        <button onClick={fetchCustomers} disabled={loading}>
          {loading ? '加载中...' : '刷新客户列表'}
        </button>
        {customers.length === 0 ? (
          <p>暂无客户数据</p>
        ) : (
          <ul>
            {customers.map((customer) => (
              <li key={customer.id}>
                {customer.shopName} - {customer.phoneNumber} - {customer.address} (创建于: {new Date(customer.createdAt).toLocaleString()})
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default CustomerManagement