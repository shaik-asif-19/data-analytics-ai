# Data Analytics Tool

A powerful web-based data analytics platform with 10 essential features for data exploration, analysis, and visualization.

## 🚀 Features

### 1. **File Upload** 
- Drag-and-drop file upload interface
- Support for CSV and JSON formats
- Real-time file validation and status display

### 2. **Column Selection & Management**
- Interactive checkbox interface to select/deselect columns
- Dynamic column filtering
- Responsive column management

### 3. **Advanced Search & Filtering**
- Real-time search across selected columns
- Case-insensitive searching
- Instant filter results

### 4. **Data Sorting**
- Sort by any column
- Ascending/Descending options
- Works with both text and numeric data

### 5. **Interactive Data Table**
- Paginated table view with customizable rows per page (10, 25, 50, 100)
- Sticky headers for easy scrolling
- Responsive design
- Hover effects for better readability

### 6. **Statistical Analysis**
- Global statistics: Total rows, columns, missing values, duplicates
- Column-specific statistics:
  - Mean, Median, Mode
  - Standard Deviation
  - Min, Max, Range
  - Quartiles (Q1, Q3)

### 7. **Data Visualization**
- Multiple chart types:
  - **Bar Charts** - Grouped data visualization
  - **Line Charts** - Trend analysis
  - **Pie Charts** - Categorical distribution
  - **Scatter Plots** - Correlation analysis
  - **Histograms** - Distribution analysis
- Dynamic axis selection
- Chart.js powered visualizations

### 8. **Data Quality Report**
- Completeness metric (% of non-empty cells)
- Uniqueness metric (% of unique rows)
- Validity metric (% of valid rows)
- Consistency score
- Issue detection and warnings
- Visual quality indicators

### 9. **Export Functionality**
- Export filtered data as CSV
- Export filtered data as JSON
- Preserves column headers
- One-click download

### 10. **Real-time Processing**
- Instant data updates on filter/search changes
- No page refresh required
- Smooth animations and transitions
- Responsive UI updates

## 📊 How to Use

### Getting Started
1. Open `index.html` in your web browser
2. Click the upload area or drag-and-drop a CSV/JSON file
3. Wait for the file to load and initialize

### Upload Data
- **CSV Format**: First row should contain headers
  ```
  Name,Age,Salary,Department
  John,28,50000,Sales
  Jane,32,65000,Marketing
  ```
- **JSON Format**: Array of objects
  ```json
  [
    {"Name": "John", "Age": 28, "Salary": 50000},
    {"Name": "Jane", "Age": 32, "Salary": 65000}
  ]
  ```

### Explore Data
1. **View Data**: Switch to "Data" tab to see your table
2. **Search**: Use the search box to filter rows
3. **Sort**: Select a column and click sort buttons
4. **Paginate**: Choose rows per page and navigate pages

### Analyze
1. **Statistics**: Go to "Statistics" tab
2. **Select Column**: Choose a numeric column from dropdown
3. **View Metrics**: See mean, median, std dev, quartiles, etc.

### Visualize
1. **Create Charts**: Go to "Visualization" tab
2. **Select Type**: Choose chart type (Bar, Line, Pie, etc.)
3. **Select Axes**: Pick X and Y axis columns
4. **Generate**: Click "Generate Chart" button

### Quality Check
1. **Review Metrics**: Check data completeness, uniqueness, validity
2. **Read Issues**: See any data quality warnings
3. **Take Action**: Export clean data based on findings

### Export Data
1. **Filtered Export**: Choose CSV or JSON format
2. **Download**: File downloads with filtered data
3. **Use Anywhere**: Import into Excel, Python, etc.

## 🛠️ Technical Details

### Technology Stack
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Visualization**: Chart.js library
- **No Backend**: Runs entirely in the browser
- **No Dependencies**: Only uses Chart.js for charts

### Browser Compatibility
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Performance
- Handles datasets up to 10,000+ rows smoothly
- Instant search and filter results
- Optimized pagination for large datasets
- Efficient memory management

## 📁 File Structure

```
data-analytics/
├── index.html      # Main HTML structure
├── style.css       # Styling and layout
├── script.js       # All application logic
├── README.md       # This file
└── sample.csv      # Sample data for testing
```

## 💡 Use Cases

- **Business Analytics**: Analyze sales, revenue, and performance data
- **Data Exploration**: Quickly explore and understand new datasets
- **Quality Assurance**: Validate data integrity and completeness
- **Academic Research**: Analyze experimental or survey data
- **Data Journalism**: Visualize trends and patterns
- **Financial Analysis**: Track metrics and KPIs

## 🔍 Sample Workflows

### Workflow 1: Sales Analysis
1. Upload sales data (Date, Product, Amount, Region)
2. Filter by Region
3. Sort by Amount descending
4. Create bar chart: Region vs Amount
5. Calculate statistics on Amount column
6. Export top performers as CSV

### Workflow 2: Data Quality Check
1. Upload raw dataset
2. Go to "Data Quality" tab
3. Review completeness and validity scores
4. Identify issues and problematic rows
5. Export clean data

### Workflow 3: Trend Analysis
1. Upload time series data
2. Create line chart: Date vs Value
3. Analyze mean, min, max statistics
4. Identify patterns and outliers
5. Generate insights

## 🚀 Future Enhancements

- SQL query interface
- More statistical tests (correlation, regression)
- Advanced filtering with multiple conditions
- Custom formula calculations
- Data imputation for missing values
- Outlier detection and removal
- Multi-file comparison
- Real-time collaboration
- Database integration

## 📝 License

Free to use and modify for personal or commercial projects.

## 🤝 Support

For issues or suggestions, check your browser console for error messages or try refreshing the page.

---

**Built with ❤️ for data enthusiasts and analysts**
