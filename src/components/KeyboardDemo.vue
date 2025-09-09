<!-- 键盘渲染示例 - 展示编辑后的移动端键盘效果 -->
<script setup lang="ts">
import { ref } from 'vue'
import UIKeyBtn from '../ui/UIKeyBtn.vue'
import phone from '../assets/mobile.png'

// 示例键盘布局数据
const demoLayouts = ref([
    {
        id: 'demo1',
        name: '游戏键盘布局',
        device: 'iPhone15',
        description: '专为游戏优化的按键布局',
        keys: [
            { id: 'key1', value: 'A', x: 15, y: 25, width: 12, height: 12 },
            { id: 'key2', value: 'B', x: 30, y: 25, width: 12, height: 12 },
            { id: 'key3', value: 'X', x: 15, y: 40, width: 12, height: 12 },
            { id: 'key4', value: 'Y', x: 30, y: 40, width: 12, height: 12 },
            { id: 'key5', value: '↑', x: 50, y: 15, width: 10, height: 10 },
            { id: 'key6', value: '↓', x: 50, y: 35, width: 10, height: 10 },
            { id: 'key7', value: '←', x: 40, y: 25, width: 10, height: 10 },
            { id: 'key8', value: '→', x: 60, y: 25, width: 10, height: 10 },
            { id: 'key9', value: 'Space', x: 25, y: 60, width: 20, height: 8 },
            { id: 'key10', value: 'Enter', x: 70, y: 60, width: 15, height: 8 }
        ]
    },
    {
        id: 'demo2',
        name: '输入法键盘布局',
        device: 'SamsungS24',
        description: '适合中文输入的键盘布局',
        keys: [
            { id: 'key1', value: 'Q', x: 10, y: 20, width: 8, height: 8 },
            { id: 'key2', value: 'W', x: 20, y: 20, width: 8, height: 8 },
            { id: 'key3', value: 'E', x: 30, y: 20, width: 8, height: 8 },
            { id: 'key4', value: 'R', x: 40, y: 20, width: 8, height: 8 },
            { id: 'key5', value: 'T', x: 50, y: 20, width: 8, height: 8 },
            { id: 'key6', value: 'Y', x: 60, y: 20, width: 8, height: 8 },
            { id: 'key7', value: 'U', x: 70, y: 20, width: 8, height: 8 },
            { id: 'key8', value: 'I', x: 80, y: 20, width: 8, height: 8 },
            { id: 'key9', value: 'A', x: 15, y: 35, width: 8, height: 8 },
            { id: 'key10', value: 'S', x: 25, y: 35, width: 8, height: 8 },
            { id: 'key11', value: 'D', x: 35, y: 35, width: 8, height: 8 },
            { id: 'key12', value: 'F', x: 45, y: 35, width: 8, height: 8 },
            { id: 'key13', value: 'G', x: 55, y: 35, width: 8, height: 8 },
            { id: 'key14', value: 'H', x: 65, y: 35, width: 8, height: 8 },
            { id: 'key15', value: 'J', x: 75, y: 35, width: 8, height: 8 },
            { id: 'key16', value: 'Space', x: 30, y: 55, width: 25, height: 10 },
            { id: 'key17', value: 'Enter', x: 70, y: 55, width: 15, height: 10 }
        ]
    },
    {
        id: 'demo3',
        name: '创意键盘布局',
        device: 'iPhone15Pro',
        description: '个性化创意按键排列',
        keys: [
            { id: 'key1', value: '1', x: 20, y: 15, width: 6, height: 6 },
            { id: 'key2', value: '2', x: 30, y: 15, width: 6, height: 6 },
            { id: 'key3', value: '3', x: 40, y: 15, width: 6, height: 6 },
            { id: 'key4', value: '4', x: 50, y: 15, width: 6, height: 6 },
            { id: 'key5', value: '5', x: 60, y: 15, width: 6, height: 6 },
            { id: 'key6', value: '6', x: 70, y: 15, width: 6, height: 6 },
            { id: 'key7', value: 'A', x: 10, y: 30, width: 15, height: 15, rotation: 15 },
            { id: 'key8', value: 'B', x: 30, y: 30, width: 15, height: 15, rotation: -15 },
            { id: 'key9', value: 'C', x: 50, y: 30, width: 15, height: 15, rotation: 15 },
            { id: 'key10', value: 'D', x: 70, y: 30, width: 15, height: 15, rotation: -15 },
            { id: 'key11', value: 'Space', x: 20, y: 55, width: 30, height: 12 },
            { id: 'key12', value: 'Shift', x: 10, y: 70, width: 20, height: 8 },
            { id: 'key13', value: 'Ctrl', x: 35, y: 70, width: 20, height: 8 },
            { id: 'key14', value: 'Alt', x: 60, y: 70, width: 20, height: 8 }
        ]
    },
    {
        id: 'demo4',
        name: '简约键盘布局',
        device: 'Pixel8',
        description: '极简风格的按键设计',
        keys: [
            { id: 'key1', value: 'Q', x: 25, y: 20, width: 10, height: 10 },
            { id: 'key2', value: 'W', x: 40, y: 20, width: 10, height: 10 },
            { id: 'key3', value: 'E', x: 55, y: 20, width: 10, height: 10 },
            { id: 'key4', value: 'R', x: 70, y: 20, width: 10, height: 10 },
            { id: 'key5', value: 'A', x: 30, y: 35, width: 10, height: 10 },
            { id: 'key6', value: 'S', x: 45, y: 35, width: 10, height: 10 },
            { id: 'key7', value: 'D', x: 60, y: 35, width: 10, height: 10 },
            { id: 'key8', value: 'F', x: 75, y: 35, width: 10, height: 10 },
            { id: 'key9', value: 'Z', x: 35, y: 50, width: 10, height: 10 },
            { id: 'key10', value: 'X', x: 50, y: 50, width: 10, height: 10 },
            { id: 'key11', value: 'C', x: 65, y: 50, width: 10, height: 10 },
            { id: 'key12', value: 'Space', x: 40, y: 65, width: 20, height: 10 }
        ]
    }
])

const selectedLayout = ref(demoLayouts.value[0])
const pressedKeys = ref<Set<string>>(new Set())

// 按键点击处理
function handleKeyTap(key: any) {
    pressedKeys.value.add(key.id)
    setTimeout(() => {
        pressedKeys.value.delete(key.id)
    }, 150)

    console.log(`按键 ${key.value} 被点击`)
}

// 切换布局
function switchLayout(layout: any) {
    selectedLayout.value = layout
    pressedKeys.value.clear()
}
</script>

<template>
    <div class="keyboard-demo">
        <h1>键盘渲染示例</h1>
        <p class="demo-description">展示不同风格的移动端键盘布局效果</p>

        <!-- 布局选择器 -->
        <div class="layout-selector">
            <h3>选择布局样式：</h3>
            <div class="layout-tabs">
                <button v-for="layout in demoLayouts" :key="layout.id" @click="switchLayout(layout)"
                    :class="{ active: selectedLayout.id === layout.id }" class="layout-tab">
                    {{ layout.name }}
                </button>
            </div>
        </div>

        <!-- 当前布局信息 -->
        <div class="layout-info">
            <h2>{{ selectedLayout.name }}</h2>
            <p class="layout-description">{{ selectedLayout.description }}</p>
            <div class="layout-meta">
                <span class="device">设备: {{ selectedLayout.device }}</span>
                <span class="key-count">按键数: {{ selectedLayout.keys.length }}</span>
            </div>
        </div>

        <!-- 键盘渲染区域 -->
        <div class="keyboard-render-area">
            <div class="device-frame">
                <img :src="phone" alt="phone" class="phone-img" style="transform: rotate(180deg)" />

                <!-- 渲染按键 -->
                <div v-for="key in selectedLayout.keys" :key="key.id" class="rendered-key"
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

        <!-- 布局数据展示 -->
        <div class="layout-data">
            <h3>布局数据 (JSON格式)</h3>
            <pre class="json-display">{{ JSON.stringify(selectedLayout, null, 2) }}</pre>
        </div>

        <!-- 使用说明 -->
        <div class="usage-guide">
            <h3>使用说明</h3>
            <ul>
                <li><strong>位置坐标</strong>: x, y 使用百分比 (0-100)，适配不同设备尺寸</li>
                <li><strong>按键大小</strong>: width, height 使用百分比，保持比例一致</li>
                <li><strong>旋转角度</strong>: rotation 可选，单位为度 (0-360)</li>
                <li><strong>点击测试</strong>: 点击任意按键查看交互效果</li>
                <li><strong>数据格式</strong>: 下方JSON可直接用于后端存储</li>
            </ul>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.keyboard-demo {
    padding: 2rem;
    background: var(--color-bg);
    min-height: 100vh;
    max-width: 1200px;
    margin: 0 auto;
}

.demo-description {
    text-align: center;
    color: var(--color-text);
    opacity: 0.8;
    margin-bottom: 2rem;
}

.layout-selector {
    margin-bottom: 2rem;

    h3 {
        margin: 0 0 1rem 0;
        color: var(--color-text);
    }

    .layout-tabs {
        display: flex;
        gap: 0.5rem;
        flex-wrap: wrap;

        .layout-tab {
            padding: 0.75rem 1.5rem;
            border: 2px solid #ddd;
            border-radius: 8px;
            background: white;
            cursor: pointer;
            transition: all 0.2s;
            font-weight: 500;

            &:hover {
                border-color: var(--color-primary);
                background: #f8f9ff;
            }

            &.active {
                background: var(--color-primary);
                color: white;
                border-color: var(--color-primary);
            }
        }
    }
}

.layout-info {
    text-align: center;
    margin-bottom: 2rem;
    padding: 1.5rem;
    background: var(--color-button-bg);
    border-radius: 12px;

    h2 {
        margin: 0 0 0.5rem 0;
        color: var(--color-text);
    }

    .layout-description {
        margin: 0 0 1rem 0;
        color: var(--color-text);
        opacity: 0.8;
    }

    .layout-meta {
        display: flex;
        justify-content: center;
        gap: 2rem;
        font-size: 0.9rem;
        color: var(--color-text);
        opacity: 0.7;

        .device,
        .key-count {
            background: rgba(100, 108, 255, 0.1);
            padding: 0.25rem 0.75rem;
            border-radius: 12px;
        }
    }
}

.keyboard-render-area {
    display: flex;
    justify-content: center;
    margin-bottom: 3rem;

    .device-frame {
        position: relative;
        width: 400px;
        height: 600px;
        border: 3px solid #333;
        border-radius: 25px;
        background: #000;
        overflow: hidden;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);

        .phone-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .rendered-key {
            position: absolute;
            cursor: pointer;
            user-select: none;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.15s ease;
            border-radius: 50%;

            &:hover {
                transform: scale(1.05);
                box-shadow: 0 4px 12px rgba(100, 108, 255, 0.3);
            }

            &.pressed {
                transform: scale(0.95);
                opacity: 0.8;
            }
        }
    }
}

.layout-data {
    margin-bottom: 2rem;

    h3 {
        margin: 0 0 1rem 0;
        color: var(--color-text);
    }

    .json-display {
        background: #f8f9fa;
        border: 1px solid #e9ecef;
        border-radius: 8px;
        padding: 1.5rem;
        font-family: 'Courier New', monospace;
        font-size: 0.85rem;
        line-height: 1.4;
        overflow-x: auto;
        color: #495057;
    }
}

.usage-guide {
    background: var(--color-button-bg);
    border-radius: 12px;
    padding: 2rem;

    h3 {
        margin: 0 0 1rem 0;
        color: var(--color-text);
    }

    ul {
        margin: 0;
        padding-left: 1.5rem;
        color: var(--color-text);

        li {
            margin-bottom: 0.5rem;
            line-height: 1.5;

            strong {
                color: var(--color-primary);
            }
        }
    }
}

@media (max-width: 768px) {
    .keyboard-demo {
        padding: 1rem;
    }

    .keyboard-render-area .device-frame {
        width: 300px;
        height: 450px;
    }

    .layout-tabs {
        flex-direction: column;
    }

    .layout-meta {
        flex-direction: column;
        gap: 0.5rem !important;
    }
}
</style>
