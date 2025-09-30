// 聊天功能管理

/**
 * 显示财务报表分析报告
 * @param {HTMLElement} messagesContainer - 消息容器
 * @param {*} report - 报告数据
 * @param {string} userQuery - 用户查询
 */
function displayFinancialReport(messagesContainer, report, userQuery) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot-message';
    messageDiv.id = `financial-report-${Date.now()}`;
    
    let reportHTML = `
        <div class="report-section">
            <h3><i class="fas fa-file-alt"></i> 财务分析报告</h3>
            <div class="report-content">
                <p>以下是根据您的请求生成的详细财务分析报告：</p>
            </div>
        </div>
    `;
    
    // 检查报告是否是对象（JSON格式）
    if (typeof report === 'object') {
        // 按照配置的顺序生成报告内容
        CONFIG.FINANCIAL_SECTIONS_ORDER.forEach(section => {
            if (report[section]) {
                let content = report[section];
                
                // 使用Marked.js解析Markdown内容
                content = marked.parse(content);
                
                reportHTML += `
                    <div class="report-section">
                        <h3><i class="fas fa-chart-pie"></i> ${section}</h3>
                        <div class="markdown-body">${content}</div>
                    </div>
                `;
            }
        });
    } else {
        // 如果是字符串，直接显示
        const parsedContent = marked.parse(report);
        reportHTML += `<div class="markdown-body">${parsedContent}</div>`;
    }
    
    // 在报告末尾添加下载按钮
    reportHTML += `
        <div class="report-section" style="border-bottom: none; margin-bottom: 0; padding-bottom: 0;">
            <div class="report-content">
                <button class="download-btn" id="downloadPdf-${messageDiv.id}">
                    <i class="fas fa-download"></i> 下载PDF报告
                </button>
            </div>
        </div>
    `;
    
    messageDiv.innerHTML = reportHTML;
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // 添加PDF下载功能
    addPdfDownloadButton(messageDiv.id, userQuery, '财务分析报告');
}

/**
 * 显示单支基金分析报告
 * @param {HTMLElement} messagesContainer - 消息容器
 * @param {*} analysisData - 分析数据
 * @param {string} userQuery - 用户查询
 */
function displaySingleFundAnalysis(messagesContainer, analysisData, userQuery) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot-message';
    messageDiv.id = `single-fund-report-${Date.now()}`;
    
    let analysisHTML = `
        <div class="report-section">
            <h3><i class="fas fa-chart-pie"></i> 基金分析报告</h3>
            <div class="report-content">
                <p>以下是根据您的请求生成的详细基金分析报告：</p>
            </div>
        </div>
    `;
    
    // 检查数据类型并处理
    if (typeof analysisData === 'string') {
        // 如果是字符串，尝试解析其中的字段
        analysisHTML += parseFundAnalysisString(analysisData);
    } else if (typeof analysisData === 'object') {
        // 如果是对象，遍历所有属性
        for (const [key, value] of Object.entries(analysisData)) {
            if (value) {
                // 处理内容，移除重复的标题
                let content = value.toString();
                
                // 检查内容是否以标题开头，如果是则移除
                const titlePattern = new RegExp(`^${key}\\s*[：:]?\\s*`);
                content = content.replace(titlePattern, '').trim();
                
                analysisHTML += `
                    <div class="report-section">
                        <h3><i class="fas fa-chart-bar"></i> ${key}</h3>
                        <div class="markdown-body">${marked.parse(content)}</div>
                    </div>
                `;
            }
        }
    } else {
        // 其他情况，直接显示
        analysisHTML += `<div class="markdown-body">${marked.parse(analysisData.toString())}</div>`;
    }
    
    // 在报告末尾添加下载按钮
    analysisHTML += `
        <div class="report-section" style="border-bottom: none; margin-bottom: 0; padding-bottom: 0;">
            <div class="report-content">
                <button class="download-btn" id="downloadPdf-${messageDiv.id}">
                    <i class="fas fa-download"></i> 下载PDF报告
                </button>
            </div>
        </div>
    `;
    
    messageDiv.innerHTML = analysisHTML;
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // 添加PDF下载功能
    addPdfDownloadButton(messageDiv.id, userQuery, '单支基金分析报告');
}

/**
 * 显示多支基金对比报告
 * @param {HTMLElement} messagesContainer - 消息容器
 * @param {*} comparisonData - 对比数据
 * @param {string} userQuery - 用户查询
 */
function displayMultiFundComparison(messagesContainer, comparisonData, userQuery) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot-message';
    messageDiv.id = `multi-fund-report-${Date.now()}`;
    
    let comparisonHTML = `
        <div class="report-section">
            <h3><i class="fas fa-balance-scale"></i> 基金对比报告</h3>
            <div class="report-content">
                <p>以下是根据您的请求生成的详细基金对比报告：</p>
            </div>
        </div>
    `;
    
    // 解析并显示对比数据
    if (typeof comparisonData === 'string') {
        // 如果后端返回的是字符串，假设是Markdown格式
        comparisonHTML += `<div class="markdown-body">${marked.parse(comparisonData)}</div>`;
    } else if (typeof comparisonData === 'object') {
        // 如果是对象，遍历所有属性
        for (const [key, value] of Object.entries(comparisonData)) {
            if (value) {
                // 处理内容，移除重复的标题
                let content = value.toString();
                
                // 检查内容是否以标题开头，如果是则移除
                const titlePattern = new RegExp(`^${key}\\s*[：:]?\\s*`);
                content = content.replace(titlePattern, '').trim();
                
                comparisonHTML += `
                    <div class="report-section">
                        <h3><i class="fas fa-chart-bar"></i> ${key}</h3>
                        <div class="markdown-body">${marked.parse(content)}</div>
                    </div>
                `;
            }
        }
    } else {
        // 其他格式，尝试转换为JSON字符串显示
        comparisonHTML += `<div class="markdown-body">${marked.parse(comparisonData.toString())}</div>`;
    }
    
    // 在报告末尾添加下载按钮
    comparisonHTML += `
        <div class="report-section" style="border-bottom: none; margin-bottom: 0; padding-bottom: 0;">
            <div class="report-content">
                <button class="download-btn" id="downloadPdf-${messageDiv.id}">
                    <i class="fas fa-download"></i> 下载PDF报告
                </button>
            </div>
        </div>
    `;
    
    messageDiv.innerHTML = comparisonHTML;
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // 添加PDF下载功能
    addPdfDownloadButton(messageDiv.id, userQuery, '多支基金对比报告');
}
