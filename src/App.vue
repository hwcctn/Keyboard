<script setup lang="ts">
import { ref } from 'vue'
import EditKeyboard from './components/EditKeyboard.vue'
import AdvancedEditKeyboard from './components/AdvancedEditKeyboard.vue'
import KeyboardViewer from './components/KeyboardViewer.vue'
import KeyboardDemo from './components/KeyboardDemo.vue'

// 当前页面状态
const currentPage = ref<'simple' | 'advanced' | 'viewer' | 'demo'>('demo')
const selectedLayoutId = ref('')

// 页面切换
function switchPage(page: 'simple' | 'advanced' | 'viewer' | 'demo', layoutId = '') {
  currentPage.value = page
  selectedLayoutId.value = layoutId
}
</script>

<template>
  <div class="app">
    <!-- 导航栏 -->
    <nav class="navbar">
      <div class="nav-brand">
        <h1>移动端键盘配置系统</h1>
      </div>
      <div class="nav-menu">
        <button @click="switchPage('simple')" :class="{ active: currentPage === 'simple' }">
          简单编辑器
        </button>
        <button @click="switchPage('advanced')" :class="{ active: currentPage === 'advanced' }">
          高级编辑器
        </button>
        <button @click="switchPage('viewer', 'demo-layout')" :class="{ active: currentPage === 'viewer' }">
          键盘预览
        </button>
        <button @click="switchPage('demo')" :class="{ active: currentPage === 'demo' }">
          渲染示例
        </button>
      </div>
    </nav>

    <!-- 主内容区域 -->
    <main class="main-content">
      <!-- 简单编辑器（原有功能） -->
      <EditKeyboard v-if="currentPage === 'simple'" />

      <!-- 高级编辑器 -->
      <AdvancedEditKeyboard v-else-if="currentPage === 'advanced'" />

      <!-- 键盘预览 -->
      <KeyboardViewer v-else-if="currentPage === 'viewer'" :layout-id="selectedLayoutId" />

      <!-- 渲染示例 -->
      <KeyboardDemo v-else-if="currentPage === 'demo'" />
    </main>
  </div>
</template>

<style lang="scss" scoped>
.app {
  min-height: 100vh;
  background: var(--color-bg);
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: var(--color-button-bg);
  border-bottom: 1px solid #e0e0e0;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

  .nav-brand {
    h1 {
      margin: 0;
      font-size: 1.5rem;
      color: var(--color-text);
    }
  }

  .nav-menu {
    display: flex;
    gap: 0.5rem;

    button {
      padding: 0.5rem 1rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      background: white;
      color: var(--color-text);
      cursor: pointer;
      transition: all 0.2s;
      font-size: 0.9rem;

      &:hover {
        background: #f5f5f5;
        border-color: var(--color-primary);
      }

      &.active {
        background: var(--color-primary);
        color: white;
        border-color: var(--color-primary);
      }
    }
  }
}

.main-content {
  min-height: calc(100vh - 80px);
}
</style>