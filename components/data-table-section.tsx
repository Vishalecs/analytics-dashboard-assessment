/**
 * Data Table Section Component
 * Displays the filtered dataset with search and pagination
 * 
 * EXPLANATION:
 * - Search is performed client-side for instant feedback
 * - Pagination limits the displayed rows to improve performance
 * - Selected columns: Make, Model, Year, Type, Range, State
 * - These columns provide the most important vehicle information
 */

'use client';

import { useState, useMemo } from 'react';
import type { EVRecord } from '@/lib/data-fetcher';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { Search } from 'lucide-react';

interface DataTableSectionProps {
  data: EVRecord[];
}

const ITEMS_PER_PAGE = 10;

export default function DataTableSection({ data }: DataTableSectionProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Filter data based on search term
  const filteredData = useMemo(() => {
    if (!searchTerm.trim()) return data;

    const term = searchTerm.toLowerCase();
    return data.filter(
      (record) =>
        record.Make?.toLowerCase().includes(term) ||
        record.Model?.toLowerCase().includes(term) ||
        record.State?.toLowerCase().includes(term) ||
        record.City?.toLowerCase().includes(term)
    );
  }, [data, searchTerm]);

  // Paginate data
  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedData = filteredData.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  // Reset to page 1 when search changes
  const handleSearch = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  return (
    <div className="rounded-lg border border-border bg-card p-6 shadow-sm transition-all duration-300 ease-out hover:shadow-lg hover:shadow-orange-500/20">
      <div className="mb-6">
        <h2 className="mb-4 text-3xl font-bold text-white">
          Vehicle Data
        </h2>

        {/* Search Bar */}
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-orange-500 group-focus-within:text-orange-400 transition-colors duration-300 ease-out" />
          <Input
            placeholder="Search by make, model, city, or state..."
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-12 py-3 rounded-lg border-2 border-border focus:border-orange-500 focus:ring-orange-500/20 transition-all duration-300 ease-out bg-card dark:bg-card"
          />
        </div>
      </div>

      {/* Results Info */}
      <div className="mb-4 text-sm font-medium bg-orange-600/20 border border-orange-600/50 rounded-lg px-4 py-2 text-white">
        Showing {paginatedData.length > 0 ? startIndex + 1 : 0} to{' '}
        {Math.min(startIndex + ITEMS_PER_PAGE, filteredData.length)} of{' '}
        <span className="font-bold text-orange-500">{filteredData.length}</span> vehicles
        {searchTerm && ` (filtered from ${data.length})`}
      </div>

      {/* Table */}
      {filteredData.length === 0 ? (
        <div className="flex h-40 items-center justify-center text-muted-foreground">
          No vehicles found matching your search.
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Make</TableHead>
                  <TableHead>Model</TableHead>
                  <TableHead>Year</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Range (mi)</TableHead>
                  <TableHead>State</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedData.map((record, index) => (
                  <TableRow key={`${record['VIN (1-10)']}-${index}`}>
                    <TableCell className="font-medium">
                      {record.Make || '-'}
                    </TableCell>
                    <TableCell>{record.Model || '-'}</TableCell>
                    <TableCell>{record['Model Year'] || '-'}</TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold transition-all duration-300 ease-out ${
                        record['Electric Vehicle Type'] === 'Battery Electric Vehicle (BEV)'
                          ? 'bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300'
                          : 'bg-pink-100 text-pink-700 dark:bg-pink-950/50 dark:text-pink-300'
                      }`}>
                        {record['Electric Vehicle Type'] ===
                        'Battery Electric Vehicle (BEV)'
                          ? 'BEV'
                          : record['Electric Vehicle Type'] ===
                              'Plug-in Hybrid Electric Vehicle (PHEV)'
                            ? 'PHEV'
                            : record['Electric Vehicle Type'] || '-'}
                      </span>
                    </TableCell>
                    <TableCell>{record['Electric Range'] || '-'}</TableCell>
                    <TableCell>{record.State || '-'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-6 flex justify-center">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      onClick={() =>
                        setCurrentPage((p) => Math.max(1, p - 1))
                      }
                      className={
                        currentPage === 1
                          ? 'pointer-events-none opacity-50'
                          : 'cursor-pointer'
                      }
                    />
                  </PaginationItem>

                  {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                    let pageNumber;
                    if (totalPages <= 5) {
                      pageNumber = i + 1;
                    } else if (currentPage <= 3) {
                      pageNumber = i + 1;
                    } else if (currentPage >= totalPages - 2) {
                      pageNumber = totalPages - 4 + i;
                    } else {
                      pageNumber = currentPage - 2 + i;
                    }

                    return (
                      <PaginationItem key={pageNumber}>
                        <PaginationLink
                          onClick={() => setCurrentPage(pageNumber)}
                          isActive={currentPage === pageNumber}
                          className="cursor-pointer"
                        >
                          {pageNumber}
                        </PaginationLink>
                      </PaginationItem>
                    );
                  })}

                  <PaginationItem>
                    <PaginationNext
                      onClick={() =>
                        setCurrentPage((p) => Math.min(totalPages, p + 1))
                      }
                      className={
                        currentPage === totalPages
                          ? 'pointer-events-none opacity-50'
                          : 'cursor-pointer'
                      }
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          )}
        </>
      )}
    </div>
  );
}
