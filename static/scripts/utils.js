// Utility Functions for DR Detection App

// Toast Notification System
const Toast = {
  show(message, type = 'info', duration = 3000) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <span class="toast-icon">${this.getIcon(type)}</span>
      <span class="toast-message">${message}</span>
      <button class="toast-close" onclick="this.parentElement.remove()">×</button>
    `;
    
    document.body.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => toast.classList.add('toast-show'), 10);
    
    // Auto remove
    if (duration > 0) {
      setTimeout(() => {
        toast.classList.remove('toast-show');
        setTimeout(() => toast.remove(), 300);
      }, duration);
    }
  },
  
  getIcon(type) {
    const icons = {
      success: '✓',
      error: '✕',
      warning: '⚠',
      info: 'ℹ'
    };
    return icons[type] || icons.info;
  },
  
  success(message, duration) { this.show(message, 'success', duration); },
  error(message, duration) { this.show(message, 'error', duration); },
  warning(message, duration) { this.show(message, 'warning', duration); },
  info(message, duration) { this.show(message, 'info', duration); }
};

// Progress Bar Manager
const ProgressBar = {
  create(container) {
    const progressHTML = `
      <div class="progress-container">
        <div class="progress-bar">
          <div class="progress-fill"></div>
        </div>
        <div class="progress-text">Processing...</div>
      </div>
    `;
    container.insertAdjacentHTML('beforeend', progressHTML);
  },
  
  update(percentage, text) {
    const fill = document.querySelector('.progress-fill');
    const textEl = document.querySelector('.progress-text');
    if (fill) fill.style.width = `${percentage}%`;
    if (textEl && text) textEl.textContent = text;
  },
  
  remove() {
    const container = document.querySelector('.progress-container');
    if (container) container.remove();
  }
};

// Local Storage History Manager
const HistoryManager = {
  save(prediction) {
    const history = this.getAll();
    const record = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      ...prediction
    };
    history.unshift(record);
    
    // Keep only last 50 records
    if (history.length > 50) history.pop();
    
    localStorage.setItem('dr-history', JSON.stringify(history));
  },
  
  getAll() {
    const data = localStorage.getItem('dr-history');
    return data ? JSON.parse(data) : [];
  },
  
  clear() {
    localStorage.removeItem('dr-history');
  },
  
  exportCSV() {
    const history = this.getAll();
    if (history.length === 0) {
      Toast.warning('No history to export');
      return;
    }
    
    const headers = ['Timestamp', 'Filename', 'Prediction', 'Confidence', 'Cause', 'Treatment'];
    const rows = history.map(h => [
      new Date(h.timestamp).toLocaleString(),
      h.filename || 'N/A',
      h.prediction || 'N/A',
      h.confidence || 'N/A',
      h.cause || 'N/A',
      h.treatment || 'N/A'
    ]);
    
    const csv = [headers, ...rows].map(row => 
      row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(',')
    ).join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dr-history-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    
    Toast.success('History exported successfully');
  }
};

// Image Comparison Utilities
const ImageCompare = {
  createSlider(container, beforeSrc, afterSrc) {
    const html = `
      <div class="image-compare-container">
        <div class="image-compare-wrapper">
          <img src="${beforeSrc}" class="compare-before" alt="Before">
          <div class="compare-after-wrapper" style="width: 50%;">
            <img src="${afterSrc}" class="compare-after" alt="After">
          </div>
          <input type="range" min="0" max="100" value="50" class="compare-slider">
          <div class="compare-handle" style="left: 50%;"></div>
        </div>
        <div class="compare-labels">
          <span>Original</span>
          <span>Grad-CAM</span>
        </div>
      </div>
    `;
    container.innerHTML = html;
    
    const slider = container.querySelector('.compare-slider');
    const afterWrapper = container.querySelector('.compare-after-wrapper');
    const handle = container.querySelector('.compare-handle');
    
    slider.addEventListener('input', (e) => {
      const value = e.target.value;
      afterWrapper.style.width = `${value}%`;
      handle.style.left = `${value}%`;
    });
  }
};

// Drag and Drop Handler
const DragDropHandler = {
  init(dropZone, fileInput, onFilesSelected) {
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
      dropZone.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
      });
    });
    
    ['dragenter', 'dragover'].forEach(eventName => {
      dropZone.addEventListener(eventName, () => {
        dropZone.classList.add('drag-over');
      });
    });
    
    ['dragleave', 'drop'].forEach(eventName => {
      dropZone.addEventListener(eventName, () => {
        dropZone.classList.remove('drag-over');
      });
    });
    
    dropZone.addEventListener('drop', (e) => {
      const files = e.dataTransfer.files;
      if (files.length > 0) {
        fileInput.files = files;
        onFilesSelected(files);
      }
    });
  }
};

// Chart Data Processor
const ChartDataProcessor = {
  processResults(results) {
    const counts = {
      'No_DR': 0,
      'Mild': 0,
      'Moderate': 0,
      'Severe': 0,
      'Proliferate_DR': 0
    };
    
    results.forEach(result => {
      const prediction = result.prediction || result.dataset?.prediction;
      if (counts.hasOwnProperty(prediction)) {
        counts[prediction]++;
      }
    });
    
    return {
      labels: Object.keys(counts),
      data: Object.values(counts),
      total: results.length
    };
  }
};
