import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Stack,
  TextField,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Select,
  MenuItem,
  IconButton,
  // Drawer,
  // List,
  // ListItem,
  // ListItemText,
} from '@mui/material';
import { styled } from '@mui/system';
import { Delete, Edit } from '@mui/icons-material';
import { Helmet } from 'react-helmet';

const DashboardContainer = styled(Box)(() => ({
  display: 'flex',
}));

// const Sidebar = styled(Drawer)(({ theme }) => ({
//   '& .MuiDrawer-paper': {
//     width: 240,
//     backgroundColor: theme.palette.primary.main,
//     color: theme.palette.primary.contrastText,
//   },
// }));

const Content = styled(Box)(({ theme }) => ({
  flexGrow: 1,
  padding: theme.spacing(3),
}));

const AdminDashboardPage = () => {
  const [users, setUsers] = useState([]);
  const [newUsername, setNewUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [validationErrors, setValidationErrors] = useState([]);
  // const [selectedDifficulty, setSelectedDifficulty] = useState('');

  useEffect(() => {
    // Fetch users from backend (mock data for now)
    const fetchUsers = async () => {
      const mockUsers = [
        {
          id: 1,
          name: 'John Doe',
          image: '/images/john_doe.png',
          difficulty: 'Green Thumb',
        },
        {
          id: 2,
          name: 'Jane Smith',
          image: '/images/jane_smith.png',
          difficulty: 'Extra Help',
        },
        {
          id: 3,
          name: 'Jim Beam',
          image: '/images/jim_beam.png',
          difficulty: 'Green Thumb',
        },
      ];
      setUsers(mockUsers);
    };

    fetchUsers();
  }, []);

  const handleCreateUser = () => {
    const errors = [];
    if (newUsername.trim() === '') errors.push("Username can't be empty.");
    if (newPassword.length < 8)
      errors.push('Password must be at least 8 characters.');

    if (errors.length > 0) {
      setValidationErrors(errors);
    } else {
      const newUser = {
        id: users.length + 1,
        name: newUsername,
        image: '/images/default-profile.jpg',
        difficulty: 'Green Thumb',
      };
      setUsers([...users, newUser]);
      setNewUsername('');
      setNewPassword('');
      setValidationErrors([]);
    }
  };

  const handleDeleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  const handleDifficultyChange = (id, newDifficulty) => {
    setUsers(
      users.map((user) =>
        user.id === id ? { ...user, difficulty: newDifficulty } : user
      )
    );
  };

  return (
    <DashboardContainer>
      <Helmet>
        <title>Dashboard | Vzw Kompas</title>
      </Helmet>

      {/* Sidebar */}
      {/*<Sidebar variant="permanent">*/}
      {/*  <List>*/}
      {/*    <ListItem button>*/}
      {/*      <ListItemText primary="Dashboard" />*/}
      {/*    </ListItem>*/}
      {/*    <ListItem button>*/}
      {/*      <ListItemText primary="Manage Users" />*/}
      {/*    </ListItem>*/}
      {/*    <ListItem button>*/}
      {/*      <ListItemText primary="Orders" />*/}
      {/*    </ListItem>*/}
      {/*    <ListItem button>*/}
      {/*      <ListItemText primary="Settings" />*/}
      {/*    </ListItem>*/}
      {/*  </List>*/}
      {/*</Sidebar>*/}

      {/* Main Content */}
      <Content>
        <Typography variant="h1" gutterBottom>
          Admin Dashboard
        </Typography>

        {/* User Management Table */}
        <Typography variant="h6" gutterBottom>
          Current Users
        </Typography>
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Image</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Difficulty</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <img
                      src={user.image}
                      alt={user.name}
                      style={{ width: 50, height: 50, borderRadius: '50%' }}
                    />
                  </TableCell>
                  <TableCell>{user.name}</TableCell>
                  <TableCell>
                    <Select
                      value={user.difficulty}
                      onChange={(e) =>
                        handleDifficultyChange(user.id, e.target.value)
                      }
                      fullWidth
                    >
                      <MenuItem value="Green Thumb">Green Thumb</MenuItem>
                      <MenuItem value="Extra Help">Extra Help</MenuItem>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <IconButton
                      color="error"
                      onClick={() => handleDeleteUser(user.id)}
                    >
                      <Delete />
                    </IconButton>
                    <IconButton color="primary">
                      <Edit />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Create User Form */}
        <Stack spacing={2} sx={{ mt: 4 }}>
          <Typography variant="h6">Create a New User</Typography>
          <TextField
            label="Username"
            value={newUsername}
            onChange={(e) => setNewUsername(e.target.value)}
            fullWidth
          />
          <TextField
            label="Password"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            fullWidth
          />
          {validationErrors.length > 0 && (
            <Alert severity="error">
              {validationErrors.map((error, index) => (
                <Typography key={index}>{error}</Typography>
              ))}
            </Alert>
          )}
          <Button variant="contained" onClick={handleCreateUser}>
            Create User
          </Button>
        </Stack>
      </Content>
    </DashboardContainer>
  );
};

export default AdminDashboardPage;
