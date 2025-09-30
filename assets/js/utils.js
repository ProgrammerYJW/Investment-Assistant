// 工具函数

/**
 * 从响应数据中提取报告内容
 * @param {*} data - 响应数据
 * @param {string} reportField - 报告字段名
 * @returns {string} 提取的报告内容
 */
function extractReportContent(data, reportField) {
    // 尝试多种可能的数据结构
    if (typeof data === 'string') {
        return data;
    } else if (Array.isArray(data) && data.length > 0) {
        // 如果是数组，尝试获取第一个元素
        const firstItem = data[0];
        if (firstItem[reportField]) {
            return firstItem[reportField];
        } else if (firstItem.report) {
            return firstItem.report;
        } else if (firstItem.message) {
            return firstItem.message;
        } else {
            return JSON.stringify(firstItem, null, 2);
        }
    } else if (data[reportField]) {
        return data[reportField];
    } else if (data.report) {
        return data.report;
    } else if (data.message) {
        return data.message;
    } else if (data.text) {
        return data.text;
    } else {
        // 如果都没有，返回整个数据
        return JSON.stringify(data, null, 2);
    }
}

/**
 * 专门为多支基金对比提取报告内容
 * @param {*} data - 响应数据
 * @returns {string} 提取的报告内容
 */
function extractMultiFundReportContent(data) {
    // 首先检查是否有extractedText字段
    if (data.extractedText) {
        return data.extractedText;
    }
    
    // 尝试其他可能的数据结构
    if (typeof data === 'string') {
        return data;
    } else if (Array.isArray(data) && data.length > 0) {
        // 如果是数组，尝试获取第一个元素
        const firstItem = data[0];
        if (firstItem.extractedText) {
            return firstItem.extractedText;
        } else if (firstItem.fund_comparison_report) {
            return firstItem.fund_comparison_report;
        } else if (firstItem.report) {
            return firstItem.report;
        } else if (firstItem.message) {
            return firstItem.message;
        } else {
            return JSON.stringify(firstItem, null, 2);
        }
    } else if (data.fund_comparison_report) {
        return data.fund_comparison_report;
    } else if (data.report) {
        return data.report;
    } else if (data.message) {
        return data.message;
    } else if (data.text) {
        return data.text;
    } else {
        // 如果都没有，返回整个数据
        return JSON.stringify(data, null, 2);
    }
}

/**
 * 解析基金分析字符串中的字段
 * @param {string} dataString - 数据字符串
 * @returns {string} 解析后的HTML
 */
function parseFundAnalysisString(dataString) {
    let resultHTML = '';
    
    // 使用配置中的模式进行匹配
    CONFIG.FUND_ANALYSIS_PATTERNS.forEach(section => {
        const match = dataString.match(section.pattern);
        if (match && match[1]) {
            let content = match[1].trim();
            
            // 清理内容中的多余字符
            content = content.replace(/[""]/g, '').replace(/^\s*[:：]\s*/, '');
            
            resultHTML += `
                <div class="report-section">
                    <h3><i class="fas fa-chart-bar"></i> ${section.title}</h3>
                    <div class="markdown-body">${marked.parse(content)}</div>
                </div>
            `;
        }
    });
    
    // 如果没有匹配到任何部分，直接显示整个字符串
    if (!resultHTML) {
        resultHTML = `<div class="markdown-body">${marked.parse(dataString)}</div>`;
    }
    
    return resultHTML;
}

/**
 * 添加消息到聊天区域
 * @param {HTMLElement} messagesContainer - 消息容器
 * @param {string} text - 消息文本
 * @param {string} sender - 发送者类型 ('user' 或 'bot')
 */
function addMessage(messagesContainer, text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    if (sender === 'user') {
        messageDiv.textContent = text;
    } else {
        // 使用Marked.js解析Markdown内容
        const parsedContent = marked.parse(text);
        messageDiv.innerHTML = `<div class="markdown-body">${parsedContent}</div>`;
    }
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

/**
 * 显示加载状态
 * @param {HTMLElement} messagesContainer - 消息容器
 * @returns {HTMLElement} 加载元素
 */
function showLoading(messagesContainer) {
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'loading';
    loadingDiv.innerHTML = '<div class="spinner"></div>';
    messagesContainer.appendChild(loadingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    return loadingDiv;
}

/**
 * 隐藏加载状态
 * @param {HTMLElement} messagesContainer - 消息容器
 * @param {HTMLElement} loadingDiv - 加载元素
 */
function hideLoading(messagesContainer, loadingDiv) {
    if (loadingDiv && messagesContainer.contains(loadingDiv)) {
        messagesContainer.removeChild(loadingDiv);
    }
}

/**
 * 生成安全的文件名
 * @param {string} text - 原始文本
 * @param {string} suffix - 后缀
 * @returns {string} 安全的文件名
 */
function generateSafeFilename(text, suffix) {
    return `${text.replace(/[^a-zA-Z0-9\u4e00-\u9fa5]/g, '_')}_${suffix}.pdf`;
}
