// 应用配置文件
const CONFIG = {
    // API端点配置
    API_ENDPOINTS: {
        FINANCIAL_ANALYSIS: 'https://unodoriferously-nonloving-karan.ngrok-free.dev/webhook/askMe',
        SINGLE_FUND_ANALYSIS: 'https://unodoriferously-nonloving-karan.ngrok-free.dev/webhook/askaboutfund',
        MULTI_FUND_COMPARISON: 'https://unodoriferously-nonloving-karan.ngrok-free.dev/webhook/askmanyfunds'
    },
    
    // 应用设置
    APP_SETTINGS: {
        TITLE: '智能投资顾问',
        VERSION: '1.0.0',
        COPYRIGHT: '智能投资顾问 © 2025 | 不构成投资建议！投资有风险，入市需谨慎！'
    },
    
    // Marked.js配置
    MARKED_OPTIONS: {
        breaks: true,
        gfm: true
    },
    
    // PDF生成配置
    PDF_OPTIONS: {
        margin: 10,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    },
    
    // 财务分析报告章节顺序
    FINANCIAL_SECTIONS_ORDER: [
        "一、公司简介", "二、分析目的", "三、数据说明", "四、核心结论",
        "五、核心财务表现", "六、三表主要项目分析", "七、人效情况",
        "八、费用分析", "九、盈利能力分析", "十、成长能力分析",
        "十一、偿债能力分析", "十二、运营能力分析", "十三、现金流分析",
        "十四、资产质量分析", "十五、未来预测"
    ],
    
    // 基金分析字段模式
    FUND_ANALYSIS_PATTERNS: [
        { pattern: /一、产品基本信息[：:]\s*([^二]+)/, title: "产品基本信息" },
        { pattern: /二、产品亮点[：:]\s*([^三]+)/, title: "产品亮点" },
        { pattern: /三、适购客群[：:]\s*([^四]+)/, title: "适购客群" },
        { pattern: /四、后市展望[：:]\s*([^）)]+)/, title: "后市展望" }
    ]
};
