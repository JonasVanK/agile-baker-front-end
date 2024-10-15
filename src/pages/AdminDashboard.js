import React from 'react';
import { Typography, Table, TableBody, TableCell, TableHead, TableRow, Button } from '@mui/material';

const AdminDashboard = () => {
    return (
        <div>
            <Typography variant="h4" gutterBottom>
                Admin Dashboard
            </Typography>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>Product</TableCell>
                        <TableCell>Price</TableCell>
                        <TableCell>Actions</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {/* Example row */}
                    <TableRow>
                        <TableCell>Sourdough Bread</TableCell>
                        <TableCell>$5.99</TableCell>
                        <TableCell>
                            <Button variant="contained" color="secondary">Edit</Button>
                            <Button variant="contained" color="error" sx={{ ml: 1 }}>Delete</Button>
                        </TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </div>
    );
};

export default AdminDashboard;
