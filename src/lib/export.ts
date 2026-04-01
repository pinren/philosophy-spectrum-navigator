import html2canvas from 'html2canvas';

/** 导出元素为 PNG */
export async function exportToPng(
  element: HTMLElement, 
  filename?: string
): Promise<void> {
  try {
    // 确保字体已加载
    await document.fonts.ready;
    
    // 创建 canvas，使用 2x 缩放以获得高清输出
    const canvas = await html2canvas(element, {
      scale: 2,
      backgroundColor: '#1a1a2e',
      logging: false,
      useCORS: true,
      allowTaint: true
    });

    // 生成下载链接
    const link = document.createElement('a');
    const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
    link.download = filename || `export-${timestamp}.png`;
    link.href = canvas.toDataURL('image/png');
    
    // 触发下载
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (error) {
    console.error('Export failed:', error);
    throw error;
  }
}

/** 创建隐藏的渲染容器（用于导出） */
export function createExportContainer(__element: React.ReactNode): HTMLDivElement {
  const container = document.createElement('div');
  container.style.position = 'fixed';
  container.style.left = '-9999px';
  container.style.top = '0';
  container.style.width = '800px';
  container.style.padding = '24px';
  container.style.backgroundColor = '#1a1a2e';
  container.style.zIndex = '-1';
  document.body.appendChild(container);
  return container;
}

/** 移除导出容器 */
export function removeExportContainer(container: HTMLDivElement): void {
  if (container && container.parentNode) {
    container.parentNode.removeChild(container);
  }
}
