/**
 * Data Fetcher Utility
 * Handles CSV fetching and parsing from the GitHub URL
 * 
 * EXPLANATION: We fetch the CSV directly from the GitHub raw URL on the client side.
 * This approach:
 * - Avoids backend dependency for this assessment
 * - Allows real-time data loading
 * - Uses Papa Parse (installed in package.json) for robust CSV parsing
 */

import Papa from 'papaparse';

export interface EVRecord {
  'VIN (1-10)': string;
  'County': string;
  'City': string;
  'State': string;
  'Postal Code': string;
  'Model Year': string;
  'Make': string;
  'Model': string;
  'Electric Vehicle Type': string;
  'Clean Fuel Vehicle (CFV) Eligibility': string;
  'Electric Range': string;
  'Base MSRP': string;
  'Legislative District': string;
  'DOL Vehicle ID': string;
  'Vehicle Location': string;
  'Electric Utility': string;
  'Census Tract': string;
}

const CSV_URL = 'https://raw.githubusercontent.com/vedant-patil-mapup/analytics-dashboard-assessment/refs/heads/main/data-to-visualize/Electric_Vehicle_Population_Data.csv';

/**
 * Fetches and parses the CSV file
 * Returns a promise that resolves to an array of EV records
 */
export async function fetchEVData(): Promise<EVRecord[]> {
  return new Promise((resolve, reject) => {
    Papa.parse(CSV_URL, {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        // Papa Parse returns objects with header keys
        resolve(results.data as EVRecord[]);
      },
      error: (error) => {
        console.error('CSV parsing error:', error);
        reject(new Error(`Failed to parse CSV: ${error.message}`));
      },
    });
  });
}

/**
 * Type guards and data validation
 */
export function isValidEVRecord(record: any): record is EVRecord {
  return (
    typeof record === 'object' &&
    record !== null &&
    'Make' in record &&
    'Model' in record &&
    'Model Year' in record &&
    'Electric Vehicle Type' in record
  );
}
