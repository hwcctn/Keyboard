// 键盘API服务
export interface KeyConfig {
  id: string
  value: string
  x: number        // 位置百分比 (0-100)
  y: number        // 位置百分比 (0-100)
  width: number    // 宽度百分比 (0-100)
  height: number   // 高度百分比 (0-100)
  rotation?: number // 旋转角度
}

export interface KeyboardLayout {
  id: string
  name: string
  device: string
  keys: KeyConfig[]
  version: number
  createdAt: string
  updatedAt: string
}

export interface CreateLayoutRequest {
  name: string
  device: string
  keys: KeyConfig[]
}

export interface UpdateLayoutRequest {
  name?: string
  keys: KeyConfig[]
  version: number
}

// API基础URL
const API_BASE = '/api/keyboard'

// 创建键盘布局
export async function createLayout(data: CreateLayoutRequest): Promise<KeyboardLayout> {
  const response = await fetch(`${API_BASE}/layouts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  })
  
  if (!response.ok) {
    throw new Error(`创建失败: ${response.statusText}`)
  }
  
  return response.json()
}

// 获取键盘布局
export async function getLayout(id: string): Promise<KeyboardLayout> {
  const response = await fetch(`${API_BASE}/layouts/${id}`)
  
  if (!response.ok) {
    throw new Error(`获取失败: ${response.statusText}`)
  }
  
  return response.json()
}

// 更新键盘布局
export async function updateLayout(id: string, data: UpdateLayoutRequest): Promise<KeyboardLayout> {
  const response = await fetch(`${API_BASE}/layouts/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  })
  
  if (!response.ok) {
    if (response.status === 409) {
      throw new Error('版本冲突，请刷新后重试')
    }
    throw new Error(`更新失败: ${response.statusText}`)
  }
  
  return response.json()
}

// 删除键盘布局
export async function deleteLayout(id: string): Promise<void> {
  const response = await fetch(`${API_BASE}/layouts/${id}`, {
    method: 'DELETE'
  })
  
  if (!response.ok) {
    throw new Error(`删除失败: ${response.statusText}`)
  }
}

// 获取布局列表
export async function getLayouts(): Promise<KeyboardLayout[]> {
  const response = await fetch(`${API_BASE}/layouts`)
  
  if (!response.ok) {
    throw new Error(`获取列表失败: ${response.statusText}`)
  }
  
  return response.json()
}

// 本地存储服务（用于离线编辑）
export class LocalStorageService {
  private static STORAGE_KEY = 'keyboard_layouts'

  static saveLayout(layout: KeyboardLayout): void {
    const layouts = this.getLayouts()
    const index = layouts.findIndex(l => l.id === layout.id)
    if (index >= 0) {
      layouts[index] = layout
    } else {
      layouts.push(layout)
    }
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(layouts))
  }

  static getLayouts(): KeyboardLayout[] {
    const data = localStorage.getItem(this.STORAGE_KEY)
    return data ? JSON.parse(data) : []
  }

  static getLayout(id: string): KeyboardLayout | null {
    const layouts = this.getLayouts()
    return layouts.find(l => l.id === id) || null
  }

  static deleteLayout(id: string): void {
    const layouts = this.getLayouts()
    const filtered = layouts.filter(l => l.id !== id)
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(filtered))
  }

  static clearAll(): void {
    localStorage.removeItem(this.STORAGE_KEY)
  }
}


