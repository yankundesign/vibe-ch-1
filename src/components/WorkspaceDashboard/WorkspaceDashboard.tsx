import React, { useState, useEffect, useMemo } from 'react';
import Papa from 'papaparse';
import { Text, Button } from '@momentum-design/components/react';
import {
    BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid,
    Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import styles from './WorkspaceDashboard.module.css';

interface WorkspaceData {
    'Workspace Id': string;
    'Workspace Name': string;
    'Location': string;
    'Type': string;
    'Capacity': string;
    'Contains(devices)': string;
    'Scheduling Service': string;
    'Email Address': string;
    'Calling Service': string;
    'Device Hosted Meetings': string;
    'HotDesking': string;
    'Check-in Enabled': string;
    'Occupied Hours': string;
    'Number of Ghosted Meetings': string;
    'Total Booked Meetings': string;
    '% of Ghosted Hours': string;
    'Total Booked Hours': string;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D', '#FFC658', '#FF6B9D', '#C49BFF', '#4ECDC4'];

const WorkspaceDashboard: React.FC = () => {
    const [data, setData] = useState<WorkspaceData[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortColumn, setSortColumn] = useState<keyof WorkspaceData | null>(null);
    const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 20;

    useEffect(() => {
        // Load and parse CSV
        fetch('/Workspace Usage Report_a1a22b1443584e30a87cf988757857c3_Cisco Systems, Inc._2025-09-08_2025-10-07.csv')
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.text();
            })
            .then(csvText => {
                Papa.parse<WorkspaceData>(csvText, {
                    header: true,
                    skipEmptyLines: true,
                    complete: (results) => {
                        setData(results.data);
                        setLoading(false);
                    },
                    error: (error: Error) => {
                        console.error('Error parsing CSV:', error);
                        setLoading(false);
                    }
                });
            })
            .catch(error => {
                console.error('Error loading CSV:', error);
                setLoading(false);
            });
    }, []);

    // Calculate KPIs
    const kpis = useMemo(() => {
        if (data.length === 0) return null;

        const totalWorkspaces = data.length;
        const totalOccupiedHours = data.reduce((sum, row) => sum + (parseFloat(row['Occupied Hours']) || 0), 0);
        const avgOccupiedHours = totalOccupiedHours / totalWorkspaces;
        const totalGhostedMeetings = data.reduce((sum, row) => sum + (parseInt(row['Number of Ghosted Meetings']) || 0), 0);
        const totalBookedMeetings = data.reduce((sum, row) => sum + (parseInt(row['Total Booked Meetings']) || 0), 0);
        const totalBookedHours = data.reduce((sum, row) => sum + (parseFloat(row['Total Booked Hours']) || 0), 0);
        const avgUtilization = totalBookedHours / totalWorkspaces;

        return {
            totalWorkspaces,
            avgOccupiedHours: avgOccupiedHours.toFixed(2),
            totalGhostedMeetings,
            avgUtilization: avgUtilization.toFixed(2),
            totalBookedMeetings,
            ghostedRate: totalBookedMeetings > 0 ? ((totalGhostedMeetings / totalBookedMeetings) * 100).toFixed(1) : '0'
        };
    }, [data]);

    // Workspace types distribution
    const typeDistribution = useMemo(() => {
        const typeCounts: Record<string, number> = {};
        data.forEach(row => {
            const type = row.Type || 'Unknown';
            typeCounts[type] = (typeCounts[type] || 0) + 1;
        });
        return Object.entries(typeCounts)
            .map(([name, value]) => ({ name, value }))
            .sort((a, b) => b.value - a.value);
    }, [data]);

    // Location distribution (top 10)
    const locationDistribution = useMemo(() => {
        const locationCounts: Record<string, number> = {};
        data.forEach(row => {
            const location = row.Location || 'Unknown';
            locationCounts[location] = (locationCounts[location] || 0) + 1;
        });
        return Object.entries(locationCounts)
            .map(([name, value]) => ({ name, value }))
            .sort((a, b) => b.value - a.value)
            .slice(0, 10);
    }, [data]);

    // Calling service distribution
    const callingServiceDistribution = useMemo(() => {
        const serviceCounts: Record<string, number> = {};
        data.forEach(row => {
            const service = row['Calling Service'] || 'Unknown';
            serviceCounts[service] = (serviceCounts[service] || 0) + 1;
        });
        return Object.entries(serviceCounts)
            .map(([name, value]) => ({ name, value }))
            .sort((a, b) => b.value - a.value);
    }, [data]);

    // Filter and sort data
    const filteredAndSortedData = useMemo(() => {
        let filtered = data.filter(row =>
            Object.values(row).some(value =>
                value?.toString().toLowerCase().includes(searchTerm.toLowerCase())
            )
        );

        if (sortColumn) {
            filtered = [...filtered].sort((a, b) => {
                const aVal = a[sortColumn] || '';
                const bVal = b[sortColumn] || '';
                
                // Try to parse as number
                const aNum = parseFloat(aVal);
                const bNum = parseFloat(bVal);
                
                if (!isNaN(aNum) && !isNaN(bNum)) {
                    return sortDirection === 'asc' ? aNum - bNum : bNum - aNum;
                }
                
                // String comparison
                return sortDirection === 'asc'
                    ? aVal.localeCompare(bVal)
                    : bVal.localeCompare(aVal);
            });
        }

        return filtered;
    }, [data, searchTerm, sortColumn, sortDirection]);

    // Pagination
    const paginatedData = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        return filteredAndSortedData.slice(startIndex, startIndex + itemsPerPage);
    }, [filteredAndSortedData, currentPage]);

    const totalPages = Math.ceil(filteredAndSortedData.length / itemsPerPage);

    const handleSort = (column: keyof WorkspaceData) => {
        if (sortColumn === column) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            setSortColumn(column);
            setSortDirection('asc');
        }
        setCurrentPage(1);
    };

    const exportToCSV = () => {
        const csv = Papa.unparse(filteredAndSortedData);
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'workspace-analytics-export.csv';
        a.click();
        window.URL.revokeObjectURL(url);
    };

    if (loading) {
        return (
            <div className={styles.loading}>
                <Text type="heading-small-medium">Loading workspace data...</Text>
            </div>
        );
    }

    if (!kpis) {
        return (
            <div className={styles.loading}>
                <Text type="heading-small-medium">No data available</Text>
            </div>
        );
    }

    return (
        <div className={styles.dashboard}>
            {/* KPI Cards */}
            <div className={styles.kpiGrid}>
                <div className={styles.kpiCard}>
                    <Text type="heading-small-bold" className={styles.kpiLabel}>Total Workspaces</Text>
                    <Text type="heading-xlarge-bold" className={styles.kpiValue}>{kpis.totalWorkspaces.toLocaleString()}</Text>
                </div>
                <div className={styles.kpiCard}>
                    <Text type="heading-small-bold" className={styles.kpiLabel}>Avg Occupied Hours</Text>
                    <Text type="heading-xlarge-bold" className={styles.kpiValue}>{kpis.avgOccupiedHours}h</Text>
                </div>
                <div className={styles.kpiCard}>
                    <Text type="heading-small-bold" className={styles.kpiLabel}>Total Ghosted Meetings</Text>
                    <Text type="heading-xlarge-bold" className={styles.kpiValue}>{kpis.totalGhostedMeetings.toLocaleString()}</Text>
                    <Text type="body-small-regular" className={styles.kpiSubtext}>
                        {kpis.ghostedRate}% of total bookings
                    </Text>
                </div>
                <div className={styles.kpiCard}>
                    <Text type="heading-small-bold" className={styles.kpiLabel}>Avg Booked Hours/Workspace</Text>
                    <Text type="heading-xlarge-bold" className={styles.kpiValue}>{kpis.avgUtilization}h</Text>
                </div>
            </div>

            {/* Charts */}
            <div className={styles.chartsGrid}>
                <div className={styles.chartCard}>
                    <Text type="heading-small-bold" className={styles.chartTitle}>Workspace Types</Text>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={typeDistribution}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="value" fill="#0088FE" name="Count" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className={styles.chartCard}>
                    <Text type="heading-small-bold" className={styles.chartTitle}>Top 10 Locations</Text>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={locationDistribution}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={(entry: any) => `${entry.name}: ${((entry.value / locationDistribution.reduce((sum, item) => sum + item.value, 0)) * 100).toFixed(0)}%`}
                                outerRadius={80}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {locationDistribution.map((_, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                <div className={styles.chartCard}>
                    <Text type="heading-small-bold" className={styles.chartTitle}>Calling Services</Text>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={callingServiceDistribution}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="value" fill="#00C49F" name="Count" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Data Table */}
            <div className={styles.tableSection}>
                <div className={styles.tableHeader}>
                    <Text type="heading-small-bold">Workspace Data</Text>
                    <div className={styles.tableControls}>
                        <input
                            type="text"
                            placeholder="Search workspaces..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className={styles.searchInput}
                        />
                        <Button variant="secondary" onClick={exportToCSV}>
                            Export CSV
                        </Button>
                    </div>
                </div>

                <div className={styles.tableWrapper}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th onClick={() => handleSort('Workspace Name')}>
                                    Workspace Name {sortColumn === 'Workspace Name' && (sortDirection === 'asc' ? '↑' : '↓')}
                                </th>
                                <th onClick={() => handleSort('Location')}>
                                    Location {sortColumn === 'Location' && (sortDirection === 'asc' ? '↑' : '↓')}
                                </th>
                                <th onClick={() => handleSort('Type')}>
                                    Type {sortColumn === 'Type' && (sortDirection === 'asc' ? '↑' : '↓')}
                                </th>
                                <th onClick={() => handleSort('Capacity')}>
                                    Capacity {sortColumn === 'Capacity' && (sortDirection === 'asc' ? '↑' : '↓')}
                                </th>
                                <th onClick={() => handleSort('Occupied Hours')}>
                                    Occupied Hours {sortColumn === 'Occupied Hours' && (sortDirection === 'asc' ? '↑' : '↓')}
                                </th>
                                <th onClick={() => handleSort('Number of Ghosted Meetings')}>
                                    Ghosted {sortColumn === 'Number of Ghosted Meetings' && (sortDirection === 'asc' ? '↑' : '↓')}
                                </th>
                                <th onClick={() => handleSort('Total Booked Meetings')}>
                                    Booked {sortColumn === 'Total Booked Meetings' && (sortDirection === 'asc' ? '↑' : '↓')}
                                </th>
                                <th onClick={() => handleSort('Calling Service')}>
                                    Calling Service {sortColumn === 'Calling Service' && (sortDirection === 'asc' ? '↑' : '↓')}
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedData.map((row, index) => (
                                <tr key={row['Workspace Id'] || index}>
                                    <td>{row['Workspace Name']}</td>
                                    <td>{row['Location']}</td>
                                    <td>{row['Type']}</td>
                                    <td>{row['Capacity']}</td>
                                    <td>{parseFloat(row['Occupied Hours'] || '0').toFixed(2)}</td>
                                    <td>{row['Number of Ghosted Meetings']}</td>
                                    <td>{row['Total Booked Meetings']}</td>
                                    <td>{row['Calling Service']}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className={styles.pagination}>
                    <Text type="body-small-regular">
                        Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredAndSortedData.length)} of {filteredAndSortedData.length} workspaces
                    </Text>
                    <div className={styles.paginationButtons}>
                        <Button
                            variant="tertiary"
                            disabled={currentPage === 1}
                            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                        >
                            Previous
                        </Button>
                        <Text type="body-small-medium">Page {currentPage} of {totalPages}</Text>
                        <Button
                            variant="tertiary"
                            disabled={currentPage === totalPages}
                            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                        >
                            Next
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WorkspaceDashboard;

