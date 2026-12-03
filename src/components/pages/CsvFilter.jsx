import { useMemo, useState } from 'react';
import Papa from 'papaparse';
import FileUpload from '../common/FileUpload';
import FilterBar from '../common/FilterBar';
import DateRangeFilter from '../common/DateRangeFilter';
import DataTable from '../common/DataTable';
import { PAGE_SIZE, MAX_BYTES } from '../../constants/csvFilter';
import {
  isCsvFile,
  matchFilter,
  findDateColumn,
  inDateRange
} from '../../utils/csv';

export default function CsvFilter() {
  const [columns, setColumns] = useState([]);
  const [rows, setRows] = useState([]);
  const [filters, setFilters] = useState([]);
  const [page, setPage] = useState(1);
  const [error, setError] = useState('');
  const [dateColumn, setDateColumn] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const filteredRows = useMemo(
    () =>
      rows.filter(
        row =>
          filters.every(f => matchFilter(row, f)) &&
          inDateRange(row, dateColumn, dateFrom, dateTo)
      ),
    [rows, filters, dateColumn, dateFrom, dateTo]
  );

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageRows = filteredRows.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  function resetDateRange(nextColumns = []) {
    setDateColumn(findDateColumn(nextColumns));
    setDateFrom('');
    setDateTo('');
  }

  function handleFile(file) {
    setError('');

    if (!isCsvFile(file)) {
      setError('Only CSV files are allowed');
      return;
    }

    if (file.size > MAX_BYTES) {
      setError('File must be 5 MB or smaller');
      return;
    }

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete(results) {
        if (results.errors.length) {
          setError(results.errors[0].message || 'Failed to parse CSV');
          setColumns([]);
          setRows([]);
          setFilters([]);
          resetDateRange();
          setPage(1);
          return;
        }

        const data = results.data || [];
        const headers = results.meta.fields?.filter(Boolean) || [];

        if (!headers.length || !data.length) {
          setError('CSV is empty or has no headers');
          setColumns([]);
          setRows([]);
          setFilters([]);
          resetDateRange();
          setPage(1);
          return;
        }

        setColumns(headers);
        setRows(data);
        setFilters([]);
        resetDateRange(headers);
        setPage(1);
      },
      error(err) {
        setError(err.message || 'Failed to read file');
        setColumns([]);
        setRows([]);
        setFilters([]);
        resetDateRange();
        setPage(1);
      }
    });
  }

  function addFilter() {
    setFilters(prev => [
      ...prev,
      {
        id: crypto.randomUUID(),
        column: columns[0],
        operator: 'contains',
        value: ''
      }
    ]);
    setPage(1);
  }

  function changeFilter(id, patch) {
    setFilters(prev => prev.map(f => (f.id === id ? { ...f, ...patch } : f)));
    setPage(1);
  }

  function removeFilter(id) {
    setFilters(prev => prev.filter(f => f.id !== id));
    setPage(1);
  }

  function clearFilters() {
    setFilters([]);
    setPage(1);
  }

  function changeDateRange({ from, to }) {
    setDateFrom(from);
    setDateTo(to);
    setPage(1);
  }

  function clearDateRange() {
    setDateFrom('');
    setDateTo('');
    setPage(1);
  }

  return (
    <div className="app">
      <header>
        <h1>CSV Filter</h1>
        <p>Upload a CSV, filter by columns, browse 100 rows per page.</p>
      </header>

      <FileUpload onFile={handleFile} />
      {error && <p className="error">{error}</p>}

      <DateRangeFilter
        visible={Boolean(dateColumn)}
        from={dateFrom}
        to={dateTo}
        onRangeChange={changeDateRange}
        onClear={clearDateRange}
      />

      <FilterBar
        columns={columns}
        filters={filters}
        onAdd={addFilter}
        onChange={changeFilter}
        onRemove={removeFilter}
        onClear={clearFilters}
      />

      <DataTable
        columns={columns}
        rows={pageRows}
        totalFiltered={filteredRows.length}
        page={currentPage}
        totalPages={totalPages}
        pageSize={PAGE_SIZE}
        onPrev={() => setPage(p => Math.max(1, p - 1))}
        onNext={() => setPage(p => Math.min(totalPages, p + 1))}
      />
    </div>
  );
}
