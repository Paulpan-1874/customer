import Customer from '../models/Customer.js';

// 获取所有客户
export const getAllCustomers = async (req, res) => {
  try {
    const customers = await Customer.findAll();
    res.json(customers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 获取单个客户
export const getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findByPk(req.params.id);
    if (!customer) {
      return res.status(404).json({ message: '客户不存在' });
    }
    res.json(customer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 创建新客户
export const createCustomer = async (req, res) => {
  try {
    const customer = await Customer.create(req.body);
    res.status(201).json(customer);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// 批量创建客户
export const bulkCreateCustomers = async (req, res) => {
  try {
    const { csvData } = req.body;
    
    if (!csvData) {
      return res.status(400).json({ message: '请提供CSV数据' });
    }
    
    // 解析CSV数据（每行一个客户，用逗号分隔）
    const lines = csvData.trim().split('\n');
    const customersToCreate = [];
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;
      
      const [shopName, phoneNumber, address] = line.split(',').map(item => item.trim());
      
      // 验证数据
      if (!shopName || !phoneNumber || !address) {
        return res.status(400).json({ 
          message: `第${i + 1}行数据格式不正确，请确保每行包含店名、电话和地址（用逗号分隔）` 
        });
      }
      
      customersToCreate.push({
        shopName,
        phoneNumber,
        address
      });
    }
    
    // 批量创建客户
    const createdCustomers = await Customer.bulkCreate(customersToCreate);
    
    res.status(201).json({
      message: `成功创建${createdCustomers.length}个客户`,
      createdCount: createdCustomers.length
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// 更新客户
export const updateCustomer = async (req, res) => {
  try {
    const [updated] = await Customer.update(req.body, {
      where: { id: req.params.id }
    });
    if (updated) {
      const updatedCustomer = await Customer.findByPk(req.params.id);
      return res.json(updatedCustomer);
    }
    res.status(404).json({ message: '客户不存在' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 删除客户
export const deleteCustomer = async (req, res) => {
  try {
    const deleted = await Customer.destroy({
      where: { id: req.params.id }
    });
    if (deleted) {
      return res.json({ message: '客户已删除' });
    }
    res.status(404).json({ message: '客户不存在' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};