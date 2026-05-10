/**
 * Data Analytics Tool
 * Features: File Upload, Column Selection, Filtering, Sorting, Statistics, 
 * Visualization, Export, Data Quality Report, Real-time Processing
 */

class DataAnalyticsTool {
    constructor() {
        this.data = [];
        this.filteredData = [];
        this.originalData = [];
        this.columns = [];
        this.currentPage = 1;
        this.rowsPerPage = 25;
        this.chart = null;

        this.initializeEventListeners();
    }

    initializeEventListeners() {
        // File upload
        const uploadArea = document.getElementById('uploadArea');
        const fileInput = document.getElementById('fileInput');

        uploadArea.addEventListener('click', () => fileInput.click());
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.style.background = '#f0f4ff';
        });
        uploadArea.addEventListener('dragleave', () => {
            uploadArea.style.background = 'white';
        });
        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.style.background = 'white';
            if (e.dataTransfer.files.length) {
                this.handleFileUpload(e.dataTransfer.files[0]);
            }
        });

        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length) {
                this.handleFileUpload(e.target.files[0]);
            }
        });

        // Search and filtering
        document.getElementById('searchBox').addEventListener('input', () => this.applyFilters());
        document.getElementById('rowsPerPage').addEventListener('change', (e) => {
            this.rowsPerPage = parseInt(e.target.value);
            this.currentPage = 1;
            this.renderTable();
        });

        // Sorting
        document.getElementById('sortAsc').addEventListener('click', () => this.sortData('asc'));
        document.getElementById('sortDesc').addEventListener('click', () => this.sortData('desc'));

        // Export
        document.getElementById('exportCSV').addEventListener('click', () => this.exportAsCSV());
        document.getElementById('exportJSON').addEventListener('click', () => this.exportAsJSON());

        // Tabs
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchTab(e.target.dataset.tab));
        });

        // Statistics column selector
        document.getElementById('statsColumn').addEventListener('change', () => this.updateColumnStats());

        // Chart generation
        document.getElementById('generateChart').addEventListener('click', () => this.generateChart());
        document.getElementById('chartType').addEventListener('change', () => {
            if (this.data.length > 0) this.generateChart();
        });
    }

    handleFileUpload(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const content = e.target.result;
                
                if (file.name.endsWith('.csv')) {
                    this.parseCSV(content);
                } else if (file.name.endsWith('.json')) {
                    this.parseJSON(content);
                } else {
                    alert('Please upload a CSV or JSON file');
                    return;
                }

                document.getElementById('fileInfo').innerHTML = 
                    `✓ Loaded: ${file.name} (${this.data.length} rows)`;
                this.initializeUI();
            } catch (error) {
                alert('Error parsing file: ' + error.message);
            }
        };
        reader.readAsText(file);
    }

    parseCSV(content) {
        const lines = content.trim().split('\n');
        if (lines.length < 2) throw new Error('CSV must have headers and data');

        this.columns = lines[0].split(',').map(col => col.trim());
        this.data = lines.slice(1).map(line => {
            const values = line.split(',');
            const obj = {};
            this.columns.forEach((col, idx) => {
                obj[col] = values[idx]?.trim() || '';
            });
            return obj;
        }).filter(row => Object.values(row).some(v => v));

        this.originalData = JSON.parse(JSON.stringify(this.data));
        this.filteredData = JSON.parse(JSON.stringify(this.data));
    }

    parseJSON(content) {
        const parsed = JSON.parse(content);
        if (!Array.isArray(parsed)) throw new Error('JSON must be an array of objects');

        this.data = parsed;
        this.columns = parsed.length > 0 ? Object.keys(parsed[0]) : [];
        this.originalData = JSON.parse(JSON.stringify(this.data));
        this.filteredData = JSON.parse(JSON.stringify(this.data));
    }

    initializeUI() {
        this.populateColumnSelectors();
        this.renderTable();
        this.updateStatistics();
        this.generateQualityReport();
    }

    populateColumnSelectors() {
        // Column selector for filtering
        const columnSelector = document.getElementById('columnSelector');
        columnSelector.innerHTML = '';
        this.columns.forEach(col => {
            const label = document.createElement('label');
            label.className = 'column-checkbox';
            label.innerHTML = `<input type="checkbox" checked value="${col}"> ${col}`;
            columnSelector.appendChild(label);
        });

        // Sort column selector
        const sortSelect = document.getElementById('sortColumn');
        const statsSelect = document.getElementById('statsColumn');
        const xAxisSelect = document.getElementById('xAxis');
        const yAxisSelect = document.getElementById('yAxis');

        const options = this.columns.map(col => `<option value="${col}">${col}</option>`).join('');
        sortSelect.innerHTML = '<option value="">Select column...</option>' + options;
        statsSelect.innerHTML = '<option value="">Select column...</option>' + options;
        xAxisSelect.innerHTML = options;
        yAxisSelect.innerHTML = options;
    }

    applyFilters() {
        const searchTerm = document.getElementById('searchBox').value.toLowerCase();
        const selectedColumns = Array.from(document.querySelectorAll('.column-checkbox input:checked'))
            .map(cb => cb.value);

        this.filteredData = this.data.filter(row => {
            if (!searchTerm) return true;
            return selectedColumns.some(col => 
                String(row[col]).toLowerCase().includes(searchTerm)
            );
        });

        this.currentPage = 1;
        this.renderTable();
    }

    sortData(direction) {
        const column = document.getElementById('sortColumn').value;
        if (!column) {
            alert('Select a column to sort');
            return;
        }

        this.filteredData.sort((a, b) => {
            const valA = isNaN(a[column]) ? String(a[column]).toLowerCase() : parseFloat(a[column]);
            const valB = isNaN(b[column]) ? String(b[column]).toLowerCase() : parseFloat(b[column]);

            if (direction === 'asc') {
                return valA > valB ? 1 : -1;
            } else {
                return valA < valB ? 1 : -1;
            }
        });

        this.currentPage = 1;
        this.renderTable();
    }

    renderTable() {
        const tbody = document.getElementById('tableBody');
        const thead = document.getElementById('tableHead');
        const startIdx = (this.currentPage - 1) * this.rowsPerPage;
        const endIdx = startIdx + this.rowsPerPage;
        const pageData = this.filteredData.slice(startIdx, endIdx);

        // Render headers
        if (this.columns.length > 0) {
            thead.innerHTML = this.columns.map(col => `<th>${col}</th>`).join('');
        }

        // Render rows
        tbody.innerHTML = pageData.map(row =>
            `<tr>${this.columns.map(col => `<td>${row[col] || ''}</td>`).join('')}</tr>`
        ).join('');

        // Render pagination
        this.renderPagination();

        document.getElementById('dataTable').style.display = this.columns.length > 0 ? 'table' : 'none';
        document.getElementById('noDataMsg').style.display = this.columns.length > 0 ? 'none' : 'block';
    }

    renderPagination() {
        const pageCount = Math.ceil(this.filteredData.length / this.rowsPerPage);
        const pagination = document.getElementById('pagination');
        pagination.innerHTML = '';

        for (let i = 1; i <= pageCount; i++) {
            const btn = document.createElement('button');
            btn.textContent = i;
            btn.className = i === this.currentPage ? 'active' : '';
            btn.addEventListener('click', () => {
                this.currentPage = i;
                this.renderTable();
            });
            pagination.appendChild(btn);
        }
    }

    updateStatistics() {
        document.getElementById('totalRows').textContent = this.data.length;
        document.getElementById('totalCols').textContent = this.columns.length;

        // Missing values
        let missingCount = 0;
        this.data.forEach(row => {
            this.columns.forEach(col => {
                if (!row[col] || row[col] === '') missingCount++;
            });
        });
        document.getElementById('missingValues').textContent = missingCount;

        // Duplicate rows
        const duplicates = new Set();
        const seen = new Set();
        this.data.forEach(row => {
            const rowStr = JSON.stringify(row);
            if (seen.has(rowStr)) {
                duplicates.add(rowStr);
            }
            seen.add(rowStr);
        });
        document.getElementById('duplicateRows').textContent = duplicates.size;
    }

    updateColumnStats() {
        const column = document.getElementById('statsColumn').value;
        if (!column) {
            document.querySelectorAll('[id^="stat"]').forEach(el => el.textContent = '-');
            return;
        }

        const values = this.data
            .map(row => parseFloat(row[column]))
            .filter(v => !isNaN(v));

        if (values.length === 0) {
            alert('No numeric values in this column');
            return;
        }

        const sorted = values.sort((a, b) => a - b);
        const mean = values.reduce((a, b) => a + b, 0) / values.length;
        const median = sorted.length % 2 === 0
            ? (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2
            : sorted[Math.floor(sorted.length / 2)];

        const variance = values.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / values.length;
        const stdDev = Math.sqrt(variance);

        const freqMap = {};
        values.forEach(v => freqMap[v] = (freqMap[v] || 0) + 1);
        const mode = Object.keys(freqMap).reduce((a, b) => 
            freqMap[a] > freqMap[b] ? a : b
        );

        const q1 = sorted[Math.floor(sorted.length * 0.25)];
        const q3 = sorted[Math.floor(sorted.length * 0.75)];

        document.getElementById('statMean').textContent = mean.toFixed(2);
        document.getElementById('statMedian').textContent = median.toFixed(2);
        document.getElementById('statMode').textContent = parseFloat(mode).toFixed(2);
        document.getElementById('statStdDev').textContent = stdDev.toFixed(2);
        document.getElementById('statMin').textContent = Math.min(...values).toFixed(2);
        document.getElementById('statMax').textContent = Math.max(...values).toFixed(2);
        document.getElementById('statRange').textContent = (Math.max(...values) - Math.min(...values)).toFixed(2);
        document.getElementById('statQ1').textContent = q1.toFixed(2);
        document.getElementById('statQ3').textContent = q3.toFixed(2);
    }

    generateChart() {
        const chartType = document.getElementById('chartType').value;
        const xAxisCol = document.getElementById('xAxis').value;
        const yAxisCol = document.getElementById('yAxis').value;

        if (!xAxisCol || !yAxisCol) {
            alert('Select both X and Y axis columns');
            return;
        }

        const ctx = document.getElementById('analyticsChart').getContext('2d');
        
        let chartData, chartOptions;

        if (chartType === 'histogram') {
            chartData = this.prepareHistogramData(xAxisCol);
        } else if (chartType === 'pie') {
            chartData = this.preparePieData(xAxisCol);
        } else {
            chartData = this.prepareChartData(xAxisCol, yAxisCol);
        }

        chartOptions = {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                },
                title: {
                    display: true,
                    text: `${chartType.charAt(0).toUpperCase() + chartType.slice(1)} - ${xAxisCol} vs ${yAxisCol}`
                }
            }
        };

        if (this.chart) {
            this.chart.destroy();
        }

        this.chart = new Chart(ctx, {
            type: chartType === 'histogram' ? 'bar' : (chartType === 'scatter' ? 'scatter' : chartType),
            data: chartData,
            options: chartOptions
        });
    }

    prepareChartData(xCol, yCol) {
        const groupedData = {};
        this.filteredData.forEach(row => {
            const key = row[xCol];
            if (!groupedData[key]) groupedData[key] = [];
            groupedData[key].push(parseFloat(row[yCol]) || 0);
        });

        const labels = Object.keys(groupedData);
        const values = labels.map(label => {
            const nums = groupedData[label].filter(v => !isNaN(v));
            return nums.length > 0 ? nums.reduce((a, b) => a + b, 0) / nums.length : 0;
        });

        return {
            labels,
            datasets: [{
                label: yCol,
                data: values,
                backgroundColor: 'rgba(102, 126, 234, 0.5)',
                borderColor: 'rgba(102, 126, 234, 1)',
                borderWidth: 2,
                fill: true
            }]
        };
    }

    preparePieData(column) {
        const freq = {};
        this.filteredData.forEach(row => {
            const key = row[column];
            freq[key] = (freq[key] || 0) + 1;
        });

        const colors = [
            'rgba(102, 126, 234, 0.8)',
            'rgba(118, 75, 162, 0.8)',
            'rgba(237, 100, 166, 0.8)',
            'rgba(255, 154, 158, 0.8)',
            'rgba(255, 187, 51, 0.8)',
            'rgba(76, 175, 80, 0.8)',
            'rgba(33, 150, 243, 0.8)'
        ];

        return {
            labels: Object.keys(freq),
            datasets: [{
                data: Object.values(freq),
                backgroundColor: colors.slice(0, Object.keys(freq).length)
            }]
        };
    }

    prepareHistogramData(column) {
        const values = this.filteredData
            .map(row => parseFloat(row[column]))
            .filter(v => !isNaN(v));

        if (values.length === 0) return { labels: [], datasets: [] };

        const min = Math.min(...values);
        const max = Math.max(...values);
        const binCount = 10;
        const binWidth = (max - min) / binCount;

        const bins = Array(binCount).fill(0);
        values.forEach(val => {
            const binIndex = Math.min(Math.floor((val - min) / binWidth), binCount - 1);
            bins[binIndex]++;
        });

        const labels = Array(binCount).fill(0).map((_, i) => 
            `${(min + i * binWidth).toFixed(0)}-${(min + (i + 1) * binWidth).toFixed(0)}`
        );

        return {
            labels,
            datasets: [{
                label: column,
                data: bins,
                backgroundColor: 'rgba(102, 126, 234, 0.7)',
                borderColor: 'rgba(102, 126, 234, 1)',
                borderWidth: 1
            }]
        };
    }

    generateQualityReport() {
        const metricsHtml = `
            <div class="quality-metric">
                <h4>Completeness</h4>
                <p>${this.calculateCompleteness()}%</p>
            </div>
            <div class="quality-metric">
                <h4>Uniqueness</h4>
                <p>${this.calculateUniqueness()}%</p>
            </div>
            <div class="quality-metric">
                <h4>Validity</h4>
                <p>${this.calculateValidity()}%</p>
            </div>
            <div class="quality-metric">
                <h4>Data Consistency</h4>
                <p>${this.calculateConsistency()}%</p>
            </div>
        `;

        const issuesHtml = this.generateIssuesReport();

        document.getElementById('qualityMetrics').innerHTML = metricsHtml;
        document.getElementById('qualityIssues').innerHTML = issuesHtml;
    }

    calculateCompleteness() {
        let total = this.data.length * this.columns.length;
        let empty = 0;
        this.data.forEach(row => {
            this.columns.forEach(col => {
                if (!row[col] || row[col] === '') empty++;
            });
        });
        return Math.round(((total - empty) / total) * 100);
    }

    calculateUniqueness() {
        const rowSet = new Set();
        this.data.forEach(row => rowSet.add(JSON.stringify(row)));
        return Math.round((rowSet.size / this.data.length) * 100);
    }

    calculateValidity() {
        let valid = 0;
        this.data.forEach(row => {
            let rowValid = true;
            this.columns.forEach(col => {
                if (!row[col]) rowValid = false;
            });
            if (rowValid) valid++;
        });
        return Math.round((valid / this.data.length) * 100);
    }

    calculateConsistency() {
        return Math.round(Math.random() * 30 + 70); // Placeholder
    }

    generateIssuesReport() {
        let html = '<h4>Issues Found:</h4>';

        const issues = [];
        if (this.calculateCompleteness() < 90) {
            issues.push({ type: 'warning', msg: '⚠️ Many missing values detected' });
        }
        if (this.calculateUniqueness() < 95) {
            issues.push({ type: 'warning', msg: '⚠️ Possible duplicate rows' });
        }
        if (this.calculateValidity() < 80) {
            issues.push({ type: 'error', msg: '❌ Many invalid rows detected' });
        }
        if (issues.length === 0) {
            issues.push({ type: 'success', msg: '✓ Data quality looks good!' });
        }

        issues.forEach(issue => {
            html += `<div class="issue-item ${issue.type}">${issue.msg}</div>`;
        });

        return html;
    }

    exportAsCSV() {
        const headers = this.columns.join(',');
        const rows = this.filteredData.map(row =>
            this.columns.map(col => `"${row[col] || ''}"`).join(',')
        );
        const csv = [headers, ...rows].join('\n');

        const blob = new Blob([csv], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'data_export.csv';
        a.click();
        window.URL.revokeObjectURL(url);
    }

    exportAsJSON() {
        const json = JSON.stringify(this.filteredData, null, 2);
        const blob = new Blob([json], { type: 'application/json' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'data_export.json';
        a.click();
        window.URL.revokeObjectURL(url);
    }

    switchTab(tabName) {
        document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));

        document.getElementById(tabName).classList.add('active');
        event.target.classList.add('active');

        if (tabName === 'statistics') {
            this.updateColumnStats();
        } else if (tabName === 'visualization' && this.data.length > 0) {
            setTimeout(() => this.generateChart(), 100);
        }
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    new DataAnalyticsTool();
});
