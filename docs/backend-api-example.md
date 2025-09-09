# 后端API设计示例

## 数据结构

### 按键配置 (KeyConfig)
```typescript
interface KeyConfig {
  id: string        // 唯一标识
  value: string     // 显示值，如 'A', 'Space', 'Enter'
  x: number         // 位置百分比 (0-100)
  y: number         // 位置百分比 (0-100)
  width: number     // 宽度百分比 (0-100)
  height: number    // 高度百分比 (0-100)
  rotation?: number // 旋转角度 (可选)
}
```

### 键盘布局 (KeyboardLayout)
```typescript
interface KeyboardLayout {
  id: string
  name: string
  device: string    // 设备类型，如 'iPhone15', 'SamsungS24'
  keys: KeyConfig[]
  version: number   // 版本号，用于冲突检测
  createdAt: string
  updatedAt: string
}
```

## API接口

### 1. 创建键盘布局
```http
POST /api/keyboard/layouts
Content-Type: application/json

{
  "name": "我的键盘",
  "device": "iPhone15",
  "keys": [
    {
      "id": "key_1",
      "value": "A",
      "x": 10,
      "y": 20,
      "width": 8,
      "height": 8
    },
    {
      "id": "key_2", 
      "value": "B",
      "x": 20,
      "y": 20,
      "width": 8,
      "height": 8
    }
  ]
}
```

**响应:**
```json
{
  "id": "layout_123",
  "name": "我的键盘",
  "device": "iPhone15",
  "keys": [...],
  "version": 1,
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

### 2. 获取键盘布局
```http
GET /api/keyboard/layouts/{id}
```

**响应:**
```json
{
  "id": "layout_123",
  "name": "我的键盘",
  "device": "iPhone15",
  "keys": [...],
  "version": 1,
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

### 3. 更新键盘布局
```http
PUT /api/keyboard/layouts/{id}
Content-Type: application/json

{
  "name": "我的键盘 v2",
  "keys": [...],
  "version": 1
}
```

**响应:**
```json
{
  "id": "layout_123",
  "name": "我的键盘 v2",
  "device": "iPhone15",
  "keys": [...],
  "version": 2,
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T01:00:00Z"
}
```

### 4. 删除键盘布局
```http
DELETE /api/keyboard/layouts/{id}
```

**响应:** `204 No Content`

### 5. 获取布局列表
```http
GET /api/keyboard/layouts?page=1&limit=20
```

**响应:**
```json
[
  {
    "id": "layout_123",
    "name": "我的键盘",
    "device": "iPhone15",
    "version": 2,
    "updatedAt": "2024-01-01T01:00:00Z"
  }
]
```

## 错误处理

### 版本冲突 (409 Conflict)
当更新时版本号不匹配：
```json
{
  "error": "Version conflict",
  "message": "布局已被其他用户修改，请刷新后重试",
  "currentVersion": 3
}
```

### 资源不存在 (404 Not Found)
```json
{
  "error": "Not found",
  "message": "键盘布局不存在"
}
```

## 数据库设计示例

### layouts 表
```sql
CREATE TABLE layouts (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  device VARCHAR(100) NOT NULL,
  keys JSON NOT NULL,
  version INT NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### 示例数据
```sql
INSERT INTO layouts (id, name, device, keys, version) VALUES (
  'layout_123',
  '我的键盘',
  'iPhone15',
  '[
    {"id": "key_1", "value": "A", "x": 10, "y": 20, "width": 8, "height": 8},
    {"id": "key_2", "value": "B", "x": 20, "y": 20, "width": 8, "height": 8}
  ]',
  1
);
```

## 实现要点

1. **版本控制**: 使用乐观锁，更新时检查版本号
2. **数据验证**: 验证位置和大小百分比范围 (0-100)
3. **权限控制**: 根据用户ID限制访问
4. **缓存策略**: 对热门布局进行缓存
5. **备份机制**: 定期备份用户数据


