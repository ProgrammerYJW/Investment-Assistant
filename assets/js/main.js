// 主应用逻辑

// 配置Marked.js
marked.setOptions(CONFIG.MARKED_OPTIONS);

// 页面切换功能
function switchPage(pageId) {
    // 隐藏所有页面
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active-page');
    });
    
    if (pageId === 'overview-page') {
        // 显示总页面
        document.getElementById('overview-page').style.display = 'flex';
        document.body.style.overflow = 'auto';
    } else {
        // 隐藏总页面，显示目标分支页面
        document.getElementById('overview-page').style.display = 'none';
        document.getElementById(pageId).classList.add('active-page');
        document.body.style.overflow = 'hidden';
    }
}

// 财务报表分析页面功能
function initializeFinancialChat() {
    const messagesContainer = document.getElementById('financial-messages');
    const userInput = document.getElementById('financial-input');
    const sendButton = document.getElementById('financial-send');
    
    // 示例问题点击事件
    document.querySelectorAll('#financial-page .examples li, #financial-page .features li').forEach(item => {
        item.addEventListener('click', function() {
            userInput.value = this.textContent;
            sendFinancialMessage();
        });
    });
    
    // 发送按钮点击事件
    sendButton.addEventListener('click', sendFinancialMessage);
    
    // 输入框回车事件
    userInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendFinancialMessage();
        }
    });
    
    function sendFinancialMessage() {
        const message = userInput.value.trim();
        if (!message) return;
        
        // 添加用户消息
        addMessage(messagesContainer, message, 'user');
        userInput.value = '';
        
        // 发送API请求
        handleApiRequest(
            sendFinancialAnalysisRequest,
            message,
            messagesContainer,
            (data) => {
                // 尝试提取分析报告内容
                let reportContent = extractReportContent(data, 'financial_analysis_report');
                
                if (reportContent) {
                    displayFinancialReport(messagesContainer, reportContent, message);
                } else {
                    // 如果没有找到报告内容，显示原始数据
                    addMessage(messagesContainer, '收到响应但未找到分析报告。原始数据: ' + JSON.stringify(data), 'bot');
                }
            }
        );
    }
}

// 单支基金产品分析页面功能
function initializeSingleFundChat() {
    const messagesContainer = document.getElementById('single-fund-messages');
    const userInput = document.getElementById('single-fund-input');
    const sendButton = document.getElementById('single-fund-send');
    
    // 示例问题点击事件
    document.querySelectorAll('#single-fund-page .examples li, #single-fund-page .features li').forEach(item => {
        item.addEventListener('click', function() {
            userInput.value = this.textContent;
            sendSingleFundMessage();
        });
    });
    
    // 发送按钮点击事件
    sendButton.addEventListener('click', sendSingleFundMessage);
    
    // 输入框回车事件
    userInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendSingleFundMessage();
        }
    });
    
    function sendSingleFundMessage() {
        const message = userInput.value.trim();
        if (!message) return;
        
        // 添加用户消息
        addMessage(messagesContainer, message, 'user');
        userInput.value = '';
        
        // 发送API请求
        handleApiRequest(
            sendSingleFundAnalysisRequest,
            message,
            messagesContainer,
            (data) => {
                // 尝试提取分析报告内容
                let reportContent = extractReportContent(data, 'fund_analysis_report');
                
                if (reportContent) {
                    displaySingleFundAnalysis(messagesContainer, reportContent, message);
                } else {
                    // 如果没有找到报告内容，显示原始数据
                    addMessage(messagesContainer, '收到响应但未找到分析报告。原始数据: ' + JSON.stringify(data), 'bot');
                }
            }
        );
    }
}

// 多支基金产品分析及对比页面功能
function initializeMultiFundChat() {
    const messagesContainer = document.getElementById('multi-fund-messages');
    const userInput = document.getElementById('multi-fund-input');
    const sendButton = document.getElementById('multi-fund-send');
    
    // 示例问题点击事件
    document.querySelectorAll('#multi-fund-page .examples li, #multi-fund-page .features li').forEach(item => {
        item.addEventListener('click', function() {
            userInput.value = this.textContent;
            sendMultiFundMessage();
        });
    });
    
    // 发送按钮点击事件
    sendButton.addEventListener('click', sendMultiFundMessage);
    
    // 输入框回车事件
    userInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMultiFundMessage();
        }
    });
    
    function sendMultiFundMessage() {
        const message = userInput.value.trim();
        if (!message) return;
        
        // 添加用户消息
        addMessage(messagesContainer, message, 'user');
        userInput.value = '';
        
        // 发送API请求
        handleApiRequest(
            sendMultiFundComparisonRequest,
            message,
            messagesContainer,
            (data) => {
                // 尝试提取分析报告内容
                let reportContent = extractMultiFundReportContent(data);
                
                if (reportContent) {
                    displayMultiFundComparison(messagesContainer, reportContent, message);
                } else {
                    // 如果没有找到报告内容，显示原始数据
                    addMessage(messagesContainer, '收到响应但未找到分析报告。原始数据: ' + JSON.stringify(data), 'bot');
                }
            }
        );
    }
}

// 页面初始化
document.addEventListener('DOMContentLoaded', function() {
    // 选项卡片点击事件
    document.querySelectorAll('.option-card').forEach(card => {
        card.addEventListener('click', function() {
            const targetPage = this.getAttribute('data-page');
            switchPage(targetPage);
        });
    });
    
    // 返回按钮点击事件
    document.querySelectorAll('.back-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const targetPage = this.getAttribute('data-target');
            switchPage(targetPage);
        });
    });
    
    // 初始化各页面的聊天功能
    initializeFinancialChat();
    initializeSingleFundChat();
    initializeMultiFundChat();
});
