/**
 * 统一 API 前缀
 * 开发环境默认走 Vite 代理的 /api
 * 生产环境由 Render 环境变量 VITE_API_BASE_URL 注入
 */
export const API_BASE = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '')
console.log('🔥 API_BASE =', API_BASE, '| raw =', import.meta.env.VITE_API_BASE_URL)
