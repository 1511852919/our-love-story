<div align="center">

# 💕 Our Love Story — 恋爱纪念网站

**一个专属两人的浪漫恋爱纪念站，记录点滴回忆、时光轴与悄悄话。**

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-Apache--2.0-green.svg)](https://opensource.org/licenses/Apache-2.0)

</div>

---

## ✨ 功能特色

| 模块 | 描述 |
|------|------|
| 🏠 **首页** | 展示双方昵称与恋爱天数计数器，爱心跳动动画，浪漫纪念日展示 |
| 📷 **回忆相册** | 上传图片/视频，添加描述与日期，悬停查看详情，支持删除 |
| ⏳ **恋爱时光轴** | 按时间线记录重要时刻，支持配图，按日期自动排序 |
| 💬 **悄悄话** | 双方留言板，选择发送者身份，聊天气泡式展示 |
| ⚙️ **基础设置** | 自定义双方昵称与恋爱纪念日，数据本地持久化 |
| 🌧️ **爱心雨** | 全屏飘落爱心动画，营造浪漫氛围 |

## 🎨 设计亮点

- 🌸 **粉色浪漫主题** — 柔和的粉色系配色，温暖治愈
- 🪟 **毛玻璃效果** — `backdrop-blur` 打造通透质感
- 🎬 **流畅动画** — 基于 Motion (Framer Motion) 的页面切换与交互反馈
- 📱 **响应式布局** — 完美适配移动端与桌面端
- 💾 **本地存储** — 所有数据保存在浏览器 localStorage，无需后端，隐私安全

## 🛠️ 技术栈

- **前端框架**：[React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **构建工具**：[Vite 6](https://vitejs.dev/)
- **样式方案**：[Tailwind CSS v4](https://tailwindcss.com/) + `clsx` + `tailwind-merge`
- **动画库**：[Motion](https://motion.dev/) (Framer Motion)
- **图标库**：[Lucide React](https://lucide.dev/)
- **数据持久化**：浏览器 localStorage

## 📁 项目结构

```
our-love-story---恋爱纪念网站/
├── index.html              # HTML 入口
├── package.json            # 项目依赖与脚本
├── vite.config.ts          # Vite 配置
├── tsconfig.json           # TypeScript 配置
├── metadata.json           # 项目元数据
└── src/
    ├── main.tsx            # 应用入口
    ├── App.tsx             # 主应用组件（所有功能模块）
    ├── index.css           # 全局样式
    └── lib/
        └── utils.ts        # 工具函数（cn 类名合并）
```

## 🚀 快速开始

### 前置要求

- [Node.js](https://nodejs.org/) (推荐 v18+)

### 安装与运行

1. **克隆项目**
   ```bash
   git clone <your-repo-url>
   cd our-love-story---恋爱纪念网站
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **启动开发服务器**
   ```bash
   npm run dev
   ```

4. **打开浏览器访问** [http://localhost:3000](http://localhost:3000)

### 构建生产版本

```bash
npm run build
```

构建产物将输出到 `dist/` 目录。

### 预览生产版本

```bash
npm run preview
```

## 📝 可用脚本

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器（端口 3000） |
| `npm run build` | 构建生产版本 |
| `npm run preview` | 预览生产构建 |
| `npm run lint` | TypeScript 类型检查 |
| `npm run clean` | 清理构建产物 |

## 💡 使用说明

1. 首次打开后，进入 **设置** 页面，填写双方昵称和恋爱纪念日
2. 在 **相册** 页面上传你们的照片和视频，记录美好瞬间
3. 在 **时光轴** 页面添加重要事件，如第一次约会、第一次旅行等
4. 在 **悄悄话** 页面给对方留下甜蜜留言
5. 所有数据自动保存在浏览器本地，刷新页面不会丢失

## 📄 开源协议

本项目基于 [Apache-2.0](https://opensource.org/licenses/Apache-2.0) 协议开源。

---

<div align="center">
  用 💕 记录属于你们的故事
</div>
