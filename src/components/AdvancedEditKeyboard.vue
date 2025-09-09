<!-- 高级键盘编辑器 - 支持拖拽、缩放、保存 -->
<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import UIKeyBtn from '../ui/UIKeyBtn.vue'
import phone from '../assets/mobile.png'

// 按键配置类型
interface KeyConfig {
    id: string
    value: string
    x: number        // 位置百分比 (0-100)
    y: number        // 位置百分比 (0-100)
    width: number    // 宽度百分比 (0-100)
    height: number   // 高度百分比 (0-100)
    rotation?: number // 旋转角度
}

// 键盘布局类型
interface KeyboardLayout {
    id: string
    name: string
    device: string
    keys: KeyConfig[]
    version: number
}

// 状态管理
const layout = reactive<KeyboardLayout>({
    id: '',
    name: '新键盘布局',
    device: 'iPhone15',
    keys: [],
    version: 1
})

// 拖拽状态
const dragState = ref<{
    keyId: string
    startX: number
    startY: number
    startKeyX: number
    startKeyY: number
} | null>(null)

// 缩放状态
const resizeState = ref<{
    keyId: string
    startX: number
    startY: number
    startWidth: number
    startHeight: number
} | null>(null)

// 选中的按键
const selectedKeyId = ref<string | null>(null)

// 可用按键
const availableKeys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0',
    'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P',
    'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L',
    'Z', 'X', 'C', 'V', 'B', 'N', 'M',
    ' ', '<', 'v', '^', '>']

// 计算已使用的按键
const usedKeys = computed(() => new Set(layout.keys.map(k => k.value)))
const unusedKeys = computed(() => availableKeys.filter(k => !usedKeys.value.has(k)))

// 添加按键
function addKey(keyValue: string) {
    const newKey: KeyConfig = {
        id: `key_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        value: keyValue,
        x: 10 + (layout.keys.length * 5) % 80, // 避免重叠
        y: 10 + (layout.keys.length * 3) % 80,
        width: 8,
        height: 8
    }

    layout.keys.push(newKey)
    selectedKeyId.value = newKey.id
}

// 删除按键
function deleteKey(keyId: string) {
    const index = layout.keys.findIndex(k => k.id === keyId)
    if (index >= 0) {
        layout.keys.splice(index, 1)
        if (selectedKeyId.value === keyId) {
            selectedKeyId.value = null
        }
    }
}

// 选择按键
function selectKey(keyId: string) {
    selectedKeyId.value = keyId
}

// 开始拖拽
function startDrag(keyId: string, e: PointerEvent) {
    e.preventDefault()
    e.stopPropagation()

    const key = layout.keys.find(k => k.id === keyId)
    if (!key) return

    dragState.value = {
        keyId,
        startX: e.clientX,
        startY: e.clientY,
        startKeyX: key.x,
        startKeyY: key.y
    }

    selectedKeyId.value = keyId

    document.addEventListener('pointermove', onDrag)
    document.addEventListener('pointerup', endDrag)
}

// 拖拽中
function onDrag(e: PointerEvent) {
    if (!dragState.value) return

    const key = layout.keys.find(k => k.id === dragState.value!.keyId)
    if (!key) return

    const deltaX = e.clientX - dragState.value.startX
    const deltaY = e.clientY - dragState.value.startY

    // 转换为百分比（假设容器宽度400px，高度600px）
    const deltaXPercent = (deltaX / 400) * 100
    const deltaYPercent = (deltaY / 600) * 100

    key.x = Math.max(0, Math.min(100 - key.width, dragState.value.startKeyX + deltaXPercent))
    key.y = Math.max(0, Math.min(100 - key.height, dragState.value.startKeyY + deltaYPercent))
}

// 结束拖拽
function endDrag() {
    dragState.value = null
    document.removeEventListener('pointermove', onDrag)
    document.removeEventListener('pointerup', endDrag)
}

// 开始缩放
function startResize(keyId: string, e: PointerEvent) {
    e.preventDefault()
    e.stopPropagation()

    const key = layout.keys.find(k => k.id === keyId)
    if (!key) return

    resizeState.value = {
        keyId,
        startX: e.clientX,
        startY: e.clientY,
        startWidth: key.width,
        startHeight: key.height
    }

    selectedKeyId.value = keyId

    document.addEventListener('pointermove', onResize)
    document.addEventListener('pointerup', endResize)
}

// 缩放中
function onResize(e: PointerEvent) {
    if (!resizeState.value) return

    const key = layout.keys.find(k => k.id === resizeState.value!.keyId)
    if (!key) return

    const deltaX = e.clientX - resizeState.value.startX
    const deltaY = e.clientY - resizeState.value.startY

    const deltaXPercent = (deltaX / 400) * 100
    const deltaYPercent = (deltaY / 600) * 100

    key.width = Math.max(5, Math.min(50, resizeState.value.startWidth + deltaXPercent))
    key.height = Math.max(5, Math.min(50, resizeState.value.startHeight + deltaYPercent))
}

// 结束缩放
function endResize() {
    resizeState.value = null
    document.removeEventListener('pointermove', onResize)
    document.removeEventListener('pointerup', endResize)
}

// 保存到后端
async function saveLayout() {
    try {
        const response = await fetch('/api/keyboard/layouts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(layout)
        })

        if (response.ok) {
            const result = await response.json()
            layout.id = result.id
            alert('保存成功！')
        } else {
            alert('保存失败！')
        }
    } catch (error) {
        console.error('保存错误:', error)
        alert('保存失败！')
    }
}

// 从后端加载
async function loadLayout(layoutId: string) {
    try {
        const response = await fetch(`/api/keyboard/layouts/${layoutId}`)
        if (response.ok) {
            const data = await response.json()
            Object.assign(layout, data)
        }
    } catch (error) {
        console.error('加载错误:', error)
    }
}

// 清空布局
function clearLayout() {
    if (confirm('确定要清空所有按键吗？')) {
        layout.keys = []
        selectedKeyId.value = null
    }
}
</script>

<template>
    <div class="advanced-edit-keyboard">
        <h1>高级键盘编辑器</h1>

        <!-- 工具栏 -->
        <div class="toolbar">
            <div class="toolbar-left">
                <input v-model="layout.name" placeholder="布局名称" class="layout-name-input" />
                <select v-model="layout.device" class="device-select">
                    <option value="iPhone15">iPhone 15</option>
                    <option value="iPhone15Pro">iPhone 15 Pro</option>
                    <option value="SamsungS24">Samsung Galaxy S24</option>
                    <option value="Pixel8">Google Pixel 8</option>
                </select>
            </div>

            <div class="toolbar-right">
                <button @click="clearLayout" class="clear-btn">清空</button>
                <button @click="saveLayout" class="save-btn">保存</button>
            </div>
        </div>

        <!-- 主编辑区域 -->
        <div class="editor-container">
            <!-- 设备预览区域 -->
            <div class="device-preview">
                <div class="device-frame">
                    <img :src="phone" alt="phone" class="phone-img" style="transform: rotate(180deg)" />

                    <!-- 按键 -->
                    <div v-for="key in layout.keys" :key="key.id" class="key-btn"
                        :class="{ selected: selectedKeyId === key.id }" :style="{
                            left: `${key.x}%`,
                            top: `${key.y}%`,
                            width: `${key.width}%`,
                            height: `${key.height}%`,
                            transform: key.rotation ? `rotate(${key.rotation}deg)` : 'none'
                        }" @pointerdown="startDrag(key.id, $event)" @click="selectKey(key.id)">
                        <UIKeyBtn :value="key.value" />

                        <!-- 缩放控制点 -->
                        <div v-if="selectedKeyId === key.id" class="resize-handle"
                            @pointerdown="startResize(key.id, $event)"></div>
                    </div>
                </div>
            </div>

            <!-- 按键面板 -->
            <div class="key-palette">
                <h3>可用按键</h3>
                <div class="palette-grid">
                    <button v-for="key in unusedKeys" :key="key" class="palette-key" @click="addKey(key)">
                        {{ key }}
                    </button>
                </div>
            </div>

            <!-- 属性面板 -->
            <div v-if="selectedKeyId" class="properties-panel">
                <h3>按键属性</h3>
                <div v-if="layout.keys.find(k => k.id === selectedKeyId)" class="key-properties">
                    <div class="property-group">
                        <label>显示值:</label>
                        <input v-model="layout.keys.find(k => k.id === selectedKeyId)!.value" type="text"
                            maxlength="3" />
                    </div>

                    <div class="property-group">
                        <label>位置 X:</label>
                        <input v-model.number="layout.keys.find(k => k.id === selectedKeyId)!.x" type="number" min="0"
                            max="100" step="0.1" />%
                    </div>

                    <div class="property-group">
                        <label>位置 Y:</label>
                        <input v-model.number="layout.keys.find(k => k.id === selectedKeyId)!.y" type="number" min="0"
                            max="100" step="0.1" />%
                    </div>

                    <div class="property-group">
                        <label>宽度:</label>
                        <input v-model.number="layout.keys.find(k => k.id === selectedKeyId)!.width" type="number"
                            min="1" max="50" step="0.1" />%
                    </div>

                    <div class="property-group">
                        <label>高度:</label>
                        <input v-model.number="layout.keys.find(k => k.id === selectedKeyId)!.height" type="number"
                            min="1" max="50" step="0.1" />%
                    </div>

                    <div class="property-group">
                        <label>旋转:</label>
                        <input v-model.number="layout.keys.find(k => k.id === selectedKeyId)!.rotation" type="number"
                            min="0" max="360" step="1" />°
                    </div>

                    <div class="property-actions">
                        <button @click="deleteKey(selectedKeyId!)" class="delete-btn">
                            删除按键
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.advanced-edit-keyboard {
    padding: 1rem;
    background: var(--color-bg);
    min-height: 100vh;
}

.toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
    padding: 1rem;
    background: var(--color-button-bg);
    border-radius: 8px;

    .toolbar-left {
        display: flex;
        gap: 1rem;
        align-items: center;

        .layout-name-input {
            padding: 0.5rem;
            border: 1px solid #ccc;
            border-radius: 4px;
            font-size: 1rem;
        }

        .device-select {
            padding: 0.5rem;
            border: 1px solid #ccc;
            border-radius: 4px;
        }
    }

    .toolbar-right {
        display: flex;
        gap: 0.5rem;

        button {
            padding: 0.5rem 1rem;
            border: 1px solid #ccc;
            border-radius: 4px;
            cursor: pointer;
            transition: all 0.2s;

            &.clear-btn {
                background: #dc3545;
                color: white;
                border-color: #dc3545;

                &:hover {
                    background: #c82333;
                }
            }

            &.save-btn {
                background: var(--color-primary);
                color: white;
                border-color: var(--color-primary);

                &:hover {
                    background: var(--color-primary-hover);
                }
            }
        }
    }
}

.editor-container {
    display: flex;
    gap: 2rem;
    align-items: flex-start;
}

.device-preview {
    flex: 1;

    .device-frame {
        position: relative;
        width: 400px;
        height: 600px;
        border: 2px solid #333;
        border-radius: 20px;
        background: #000;
        overflow: hidden;
        margin: 0 auto;

        .phone-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .key-btn {
            position: absolute;
            cursor: move;
            user-select: none;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 2px solid transparent;
            transition: all 0.2s;

            &.selected {
                border-color: var(--color-primary);
                box-shadow: 0 0 0 2px rgba(100, 108, 255, 0.3);
            }

            .resize-handle {
                position: absolute;
                bottom: -5px;
                right: -5px;
                width: 10px;
                height: 10px;
                background: var(--color-primary);
                border-radius: 50%;
                cursor: se-resize;
                border: 1px solid white;
            }
        }
    }
}

.key-palette {
    width: 200px;
    background: var(--color-button-bg);
    border-radius: 8px;
    padding: 1rem;

    h3 {
        margin: 0 0 1rem 0;
        font-size: 1rem;
    }

    .palette-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 0.5rem;

        .palette-key {
            aspect-ratio: 1;
            border: 1px solid #ccc;
            border-radius: 4px;
            background: white;
            cursor: pointer;
            font-size: 0.8rem;
            transition: all 0.2s;

            &:hover {
                background: var(--color-primary);
                color: white;
                border-color: var(--color-primary);
            }
        }
    }
}

.properties-panel {
    width: 250px;
    background: var(--color-button-bg);
    border-radius: 8px;
    padding: 1rem;

    h3 {
        margin: 0 0 1rem 0;
        font-size: 1rem;
    }

    .property-group {
        margin-bottom: 1rem;

        label {
            display: block;
            margin-bottom: 0.25rem;
            font-size: 0.9rem;
            font-weight: 500;
        }

        input {
            width: 100%;
            padding: 0.5rem;
            border: 1px solid #ccc;
            border-radius: 4px;
            font-size: 0.9rem;
        }
    }

    .property-actions {
        margin-top: 1rem;

        .delete-btn {
            width: 100%;
            padding: 0.5rem;
            background: #dc3545;
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;

            &:hover {
                background: #c82333;
            }
        }
    }
}
</style>


