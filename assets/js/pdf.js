// PDF生成功能

/**
 * 生成PDF报告
 * @param {string} elementId - 元素ID
 * @param {string} userQuery - 用户查询
 * @param {string} reportType - 报告类型
 */
function generatePDF(elementId, userQuery, reportType) {
    const element = document.getElementById(elementId);
    const downloadBtn = document.getElementById(`downloadPdf-${elementId}`);
    
    if (!element || !downloadBtn) {
        console.error('PDF生成失败：找不到目标元素');
        return;
    }
    
    const originalText = downloadBtn.innerHTML;
    
    // 显示PDF生成中状态
    downloadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 正在生成PDF...';
    downloadBtn.disabled = true;
    
    // 生成文件名
    const filename = generateSafeFilename(userQuery, reportType);
    
    // 合并PDF选项
    const pdfOptions = {
        ...CONFIG.PDF_OPTIONS,
        filename: filename
    };
    
    // 生成PDF
    html2pdf().set(pdfOptions).from(element).save().then(() => {
        // 恢复按钮状态
        downloadBtn.innerHTML = originalText;
        downloadBtn.disabled = false;
    }).catch(error => {
        console.error('PDF生成错误:', error);
        downloadBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> 生成失败，请重试';
        setTimeout(() => {
            downloadBtn.innerHTML = originalText;
            downloadBtn.disabled = false;
        }, 2000);
    });
}

/**
 * 为报告添加PDF下载按钮
 * @param {string} messageDivId - 消息div的ID
 * @param {string} userQuery - 用户查询
 * @param {string} reportType - 报告类型
 */
function addPdfDownloadButton(messageDivId, userQuery, reportType) {
    // 等待DOM更新后添加事件监听器
    setTimeout(() => {
        const downloadBtn = document.getElementById(`downloadPdf-${messageDivId}`);
        if (downloadBtn) {
            downloadBtn.addEventListener('click', function() {
                generatePDF(messageDivId, userQuery, reportType);
            });
        }
    }, 100);
}
