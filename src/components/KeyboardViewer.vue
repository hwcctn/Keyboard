<!-- 键盘查看器 - 用于展示和测试键盘布局 -->
<script setup lang="ts">
import { ref, onMounted } from 'vue'
import UIKeyBtn from '../ui/UIKeyBtn.vue'
import phone from '../assets/mobile.png'

// 按键配置类型
interface KeyConfig {
    id: string
    value: string
    x: number
    y: number
    width: number
    height: number
    rotation?: number
}

// 键盘布局类型
interface KeyboardLayout {
    id: string
    name: string
    device: string
    keys: KeyConfig[]
    version: number
}

// Props
interface Props {
    layoutId?: string
}

const props = withDefaults(defineProps<Props>(), {
    layoutId: ''
})

// 状态
const loading = ref(true)
const error = ref('')
const layout = ref<KeyboardLayout | null>(null)
const pressedKeys = ref<Set<string>>(new Set())
const inputHistory = ref<string[]>([])

// 加载布局
async function loadLayout() {
    if (!props.layoutId) {
        error.value = '未指定布局ID'
        loading.value = false
        return
    }

    loading.value = true
    error.value = ''

    try {
        const response = await fetch(`/api/keyboard/layouts/${props.layoutId}`)
        if (response.ok) {
            layout.value = await response.json()
        } else {
            error.value = '加载失败'
        }
    } catch (err) {
        error.value = '网络错误'
        console.error('加载错误:', err)
    } finally {
        loading.value = false
    }
}

// 按键点击处理
function handleKeyTap(key: KeyConfig) {
    // 添加到输入历史
    inputHistory.value.push(key.value)
    if (inputHistory.value.length > 100) {
        inputHistory.value.shift()
    }

    // 模拟按键按下效果
    pressedKeys.value.add(key.id)
    setTimeout(() => {
        pressedKeys.value.delete(key.id)
    }, 150)

    // 处理特殊按键
    handleSpecialKey(key.value)
}

// 处理特殊按键
function handleSpecialKey(key: string) {
    switch (key) {
        case 'Backspace':
            if (inputHistory.value.length > 0) {
                inputHistory.value.pop()
            }
            break
        case 'Enter':
            inputHistory.value.push('\n')
            break
        case ' ':
            inputHistory.value.push(' ')
            break
        case 'Tab':
            inputHistory.value.push('\t')
            break
        case 'Esc':
            inputHistory.value = []
            break
    }
}

// 清空输入历史
function clearHistory() {
    inputHistory.value = []
}

// 导出输入历史
function exportHistory() {
    const text = inputHistory.value.join('')
    const blob = new Blob([text], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `keyboard-input-${new Date().toISOString().slice(0, 10)}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
}

// 初始化
onMounted(() => {
    loadLayout()
})
</script>

<template>
    <div class="keyboard-viewer">
        <h1>键盘预览</h1>

        <!-- 加载状态 -->
        <div v-if="loading" class="loading">
            <div class="spinner"></div>
            <p>加载中...</p>
        </div>

        <!-- 错误状态 -->
        <div v-else-if="error" class="error">
            <h3>加载失败</h3>
            <p>{{ error }}</p>
            <button @click="loadLayout" class="retry-btn">重试</button>
        </div>

        <!-- 键盘显示 -->
        <div v-else-if="layout" class="keyboard-container">
            <!-- 键盘信息 -->
            <div class="keyboard-info">
                <h2>{{ layout.name }}</h2>
                <div class="device-info">
                    <span class="device-name">{{ layout.device }}</span>
                    <span class="layout-version">v{{ layout.version }}</span>
                </div>
            </div>

            <!-- 设备预览 -->
            <div class="device-preview">
                <div class="device-frame">
                    <img :src="phone" alt="phone" class="phone-img" style="transform: rotate(180deg)" />

                    <!-- 按键 -->
                    <div v-for="key in layout.keys" :key="key.id" class="key-btn"
                        :class="{ pressed: pressedKeys.has(key.id) }" :style="{
                            left: `${key.x}%`,
                            top: `${key.y}%`,
                            width: `${key.width}%`,
                            height: `${key.height}%`,
                            transform: key.rotation ? `rotate(${key.rotation}deg)` : 'none'
                        }" @click="handleKeyTap(key)">
                        <UIKeyBtn :value="key.value" />
                    </div>
                </div>
            </div>

            <!-- 输入历史 -->
            <div class="input-history">
                <div class="history-header">
                    <h3>输入历史</h3>
                    <div class="history-actions">
                        <button @click="clearHistory" class="clear-btn">清空</button>
                        <button @click="exportHistory" class="export-btn">导出</button>
                    </div>
                </div>

                <div class="history-content">
                    <span v-for="(char, index) in inputHistory" :key="index" class="history-char" :class="{
                        'space': char === ' ',
                        'newline': char === '\n',
                        'tab': char === '\t'
                    }">
                        {{ char === ' ' ? '␣' : char === '\n' ? '↵' : char === '\t' ? '⇥' : char }}
                    </span>
                </div>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.keyboard-viewer {
    padding: 2rem;
    background: var(--color-bg);
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.loading {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    padding: 4rem 0;

    .spinner {
        width: 40px;
        height: 40px;
        border: 4px solid #f3f3f3;
        border-top: 4px solid var(--color-primary);
        border-radius: 50%;
        animation: spin 1s linear infinite;
    }

    p {
        color: var(--color-text);
        margin: 0;
    }
}

@keyframes spin {
    0% {
        transform: rotate(0deg);
    }

    100% {
        transform: rotate(360deg);
    }
}

.error {
    text-align: center;
    padding: 2rem;
    background: #f8d7da;
    border: 1px solid #f5c6cb;
    border-radius: 8px;
    color: #721c24;

    h3 {
        margin: 0 0 1rem 0;
    }

    p {
        margin: 0 0 1rem 0;
    }

    .retry-btn {
        padding: 0.5rem 1rem;
        background: var(--color-primary);
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;

        &:hover {
            background: var(--color-primary-hover);
        }
    }
}

.keyboard-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
    width: 100%;
    max-width: 800px;
}

.keyboard-info {
    text-align: center;

    h2 {
        margin: 0 0 0.5rem 0;
        color: var(--color-text);
    }

    .device-info {
        display: flex;
        justify-content: center;
        gap: 1rem;
        font-size: 0.9rem;
        color: var(--color-text);
        opacity: 0.7;

        .device-name {
            font-weight: 500;
        }

        .layout-version {
            background: var(--color-primary);
            color: white;
            padding: 0.25rem 0.5rem;
            border-radius: 12px;
            font-size: 0.8rem;
        }
    }
}

.device-preview {
    .device-frame {
        position: relative;
        width: 400px;
        height: 600px;
        border: 2px solid #333;
        border-radius: 20px;
        background: #000;
        overflow: hidden;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);

        .phone-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .key-btn {
            position: absolute;
            cursor: pointer;
            user-select: none;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.15s;

            &.pressed {
                transform: scale(0.95);
                opacity: 0.8;
            }
        }
    }
}

.input-history {
    width: 100%;
    max-width: 600px;
    background: var(--color-button-bg);
    border-radius: 8px;
    padding: 1.5rem;

    .history-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1rem;

        h3 {
            margin: 0;
            color: var(--color-text);
        }

        .history-actions {
            display: flex;
            gap: 0.5rem;

            button {
                padding: 0.5rem 1rem;
                border: 1px solid #ccc;
                border-radius: 4px;
                background: white;
                cursor: pointer;
                transition: all 0.2s;

                &:hover {
                    background: #f5f5f5;
                }

                &.clear-btn {
                    color: #dc3545;
                    border-color: #dc3545;

                    &:hover {
                        background: #dc3545;
                        color: white;
                    }
                }

                &.export-btn {
                    color: var(--color-primary);
                    border-color: var(--color-primary);

                    &:hover {
                        background: var(--color-primary);
                        color: white;
                    }
                }
            }
        }
    }

    .history-content {
        min-height: 100px;
        max-height: 200px;
        overflow-y: auto;
        background: white;
        border: 1px solid #ddd;
        border-radius: 4px;
        padding: 1rem;
        font-family: 'Courier New', monospace;
        font-size: 0.9rem;
        line-height: 1.4;
        word-wrap: break-word;

        .history-char {
            &.space {
                background: #f0f0f0;
                padding: 0 2px;
                border-radius: 2px;
            }

            &.newline {
                display: block;
                margin: 0.25rem 0;
            }

            &.tab {
                background: #e8f4f8;
                padding: 0 4px;
                border-radius: 2px;
            }
        }
    }
}
</style>


