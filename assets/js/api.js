// API接口管理

/**
 * 发送财务报表分析请求
 * @param {string} message - 用户消息
 * @returns {Promise} API响应
 */
async function sendFinancialAnalysisRequest(message) {
    try {
        const response = await fetch(CONFIG.API_ENDPOINTS.FINANCIAL_ANALYSIS, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ payload: message })
        });
        
        if (!response.ok) {
            throw new Error('网络响应不正常');
        }
        
        return await response.json();
    } catch (error) {
        console.error('财务报表分析请求失败:', error);
        throw error;
    }
}

/**
 * 发送单支基金分析请求
 * @param {string} message - 用户消息
 * @returns {Promise} API响应
 */
async function sendSingleFundAnalysisRequest(message) {
    try {
        const response = await fetch(CONFIG.API_ENDPOINTS.SINGLE_FUND_ANALYSIS, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ payload: message })
        });
        
        if (!response.ok) {
            throw new Error('网络响应不正常');
        }
        
        return await response.json();
    } catch (error) {
        console.error('单支基金分析请求失败:', error);
        throw error;
    }
}

/**
 * 发送多支基金对比请求
 * @param {string} message - 用户消息
 * @returns {Promise} API响应
 */
async function sendMultiFundComparisonRequest(message) {
    try {
        const response = await fetch(CONFIG.API_ENDPOINTS.MULTI_FUND_COMPARISON, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ payload: message })
        });
        
        if (!response.ok) {
            throw new Error('网络响应不正常');
        }
        
        return await response.json();
    } catch (error) {
        console.error('多支基金对比请求失败:', error);
        throw error;
    }
}

/**
 * 通用API请求处理函数
 * @param {Function} apiFunction - API函数
 * @param {string} message - 用户消息
 * @param {HTMLElement} messagesContainer - 消息容器
 * @param {Function} successCallback - 成功回调
 * @param {Function} errorCallback - 错误回调
 */
async function handleApiRequest(apiFunction, message, messagesContainer, successCallback, errorCallback) {
    // 显示加载状态
    const loadingDiv = showLoading(messagesContainer);
    
    try {
        const data = await apiFunction(message);
        console.log('API响应:', data);
        
        // 隐藏加载状态
        hideLoading(messagesContainer, loadingDiv);
        
        // 调用成功回调
        if (successCallback) {
            successCallback(data);
        }
    } catch (error) {
        // 隐藏加载状态
        hideLoading(messagesContainer, loadingDiv);
        
        // 显示错误信息
        addMessage(messagesContainer, '请求失败：' + error.message, 'bot');
        
        // 调用错误回调
        if (errorCallback) {
            errorCallback(error);
        }
    }
}
