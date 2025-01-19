import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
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
  Switch,
} from '@mui/material';
import { styled } from '@mui/system';
import { Delete, Edit, Menu as MenuIcon } from '@mui/icons-material';
import { Helmet } from 'react-helmet';
import { FetchWithToken } from '../services/DataBaseConnection';
import BurgerMenu from '../components/BurgerMenu';

const DashboardContainer = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  maxWidth: '1200px',
  margin: '0 auto',
  marginBottom: '-35px',
}));

const Content = styled(Box)(({ theme }) => ({
  flexGrow: 1,
  padding: theme.spacing(3),
  width: '120%',
}));

const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  width: '100%',
  marginTop: theme.spacing(2),
  maxHeight: '400px',
  overflowY: 'auto',
}));

const FormContainer = styled(Box)(({ theme }) => ({
  width: '60%',
  margin: '0 auto',
  marginTop: theme.spacing(4),
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  padding: theme.spacing(2),
  backgroundColor: theme.palette.background.paper,
  borderRadius: theme.shape.borderRadius,
  boxShadow: theme.shadows[2],
}));

const FixedIconButton = styled(IconButton)(({ theme }) => ({
  position: 'fixed',
  top: theme.spacing(14),
  left: theme.spacing(5),
  backgroundColor: theme.palette.secondary.main,
  color: theme.palette.primary.main,
  '&:hover': {
    backgroundColor: theme.palette.secondaryHover.main,
    color: theme.palette.black,
  },
}));

const DashboardUserPage = () => {
  const [users, setUsers] = useState([]);
  const [newFirstName, setNewFirstName] = useState('');
  const [newLastName, setNewLastName] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newDifficulty, setNewDifficulty] = useState(false);
  const [newImage, setNewImage] = useState(null);
  const [newImageName, setNewImageName] = useState('');
  const [newActive, setNewActive] = useState(true);
  const [newIsAdmin, setNewIsAdmin] = useState(false);
  const [validationErrors, setValidationErrors] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const fetchUsers = async () => {
    try {
      const query = `
        query {
          getEmployees {
            id
            first_name
            last_name
            difficulty
            active
            image
            is_admin
          }
        }
      `;
      const data = await FetchWithToken(query);
      setUsers(data.getEmployees);
    } catch (err) {
      console.error('Error fetching users:', err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleCreateUser = async () => {
    const errors = [];
    if (newFirstName.trim() === '') errors.push("First name can't be empty.");
    if (newLastName.trim() === '') errors.push("Last name can't be empty.");
    if (!editingUser && newPassword.length < 8)
      errors.push('Password must be at least 8 characters.');

    if (errors.length > 0) {
      setValidationErrors(errors);
      return;
    }

    try {
      const mutation = editingUser
        ? `
        mutation {
          updateEmployee(employee: {
            id: ${editingUser.id},
            difficulty: ${newDifficulty},
            active: ${newActive},
          }) {
            id
            difficulty
            active
          }
        }
      `
        : `
        mutation {
          createEmployee(employee: {
            first_name: "${newFirstName}",
            last_name: "${newLastName}",
            password: "${newPassword}",
            difficulty: ${newDifficulty},
            active: ${newActive},
            is_admin: ${newIsAdmin},
            image: "${newImage ? newImage : ''}"
          }) {
            id
          }
        }
      `;
      await FetchWithToken(mutation);
      fetchUsers();
      resetForm();
    } catch (error) {
      console.error('Error creating/updating user:', error);
    }
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setNewFirstName(user.first_name);
    setNewLastName(user.last_name);
    setNewPassword('');
    setNewDifficulty(user.difficulty);
    setNewImage(user.image);
    setNewActive(user.active);
    setNewIsAdmin(user.is_admin);
  };

  const handleDeleteUser = async (id) => {
    try {
      const mutation = `
        mutation {
          deleteEmployee(id: ${id}) {
            id
          }
        }
      `;
      await FetchWithToken(mutation);
      fetchUsers();
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  };

  const handleToggleActive = async (id, active) => {
    try {
      const mutation = `
      mutation {
        updateEmployee(employee: {
          id: ${id},
          active: ${active}
        }) {
          id
          active
        }
      }
    `;
      await FetchWithToken(mutation);
      setUsers((prevUsers) =>
        prevUsers.map((user) => (user.id === id ? { ...user, active } : user))
      );
    } catch (error) {
      console.error('Error toggling active status:', error);
    }
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewImageName(file.name);

      const formData = new FormData();
      formData.append('file', file);

      try {
        const token = localStorage.getItem('token');
        const response = await fetch(
          process.env.REACT_APP_API_URL + '/upload',
          {
            method: 'POST',
            headers: {
              Accept: 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: formData,
          }
        );

        const result = await response.json();
        if (response.ok) {
          setNewImage(
            `${process.env.REACT_APP_API_URL}/images/${result.fileName}`
          );
        } else {
          console.error('Error uploading file:', result.message);
        }
      } catch (error) {
        console.error('Error uploading file:', error);
      }
    } else {
      setNewImage(null);
      setNewImageName('');
    }
  };

  const toggleDrawer = (open) => (event) => {
    if (
      event.type === 'keydown' &&
      (event.key === 'Tab' || event.key === 'Shift')
    ) {
      return;
    }
    setDrawerOpen(open);
  };

  const resetForm = () => {
    setEditingUser(null);
    setNewFirstName('');
    setNewLastName('');
    setNewPassword('');
    setNewDifficulty(false);
    setNewImage(null);
    setNewImageName('');
    setNewActive(true);
    setNewIsAdmin(false);
    setValidationErrors([]);
  };

  return (
    <DashboardContainer>
      <Helmet>
        <title>Dashboard | Vzw Kompas</title>
      </Helmet>

      <FixedIconButton onClick={toggleDrawer(true)}>
        <MenuIcon />
      </FixedIconButton>

      <BurgerMenu drawerOpen={drawerOpen} toggleDrawer={toggleDrawer} />

      <Content>
        <Typography variant="h1" gutterBottom align="center">
          Gebruikersbeheer
        </Typography>

        <Typography variant="h6" gutterBottom fontWeight={'bold'}>
          Alle Gebruikers
        </Typography>
        <StyledTableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Afbeelding</TableCell>
                <TableCell>Voornaam</TableCell>
                <TableCell>Achternaam</TableCell>
                <TableCell>Moeilijkheid</TableCell>
                <TableCell>Actief</TableCell>
                <TableCell>Acties</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <img src={user.image} alt="User" width="50" height="50" />
                  </TableCell>
                  <TableCell>{user.first_name}</TableCell>
                  <TableCell>{user.last_name}</TableCell>
                  <TableCell>
                    {user.difficulty ? 'Extra Hulp' : 'Geen Hulp'}
                  </TableCell>
                  <TableCell>
                    <Switch
                      checked={user.active}
                      onChange={() => handleToggleActive(user.id, !user.active)}
                      color="secondary"
                    />
                  </TableCell>
                  <TableCell>
                    <IconButton onClick={() => handleEditUser(user)}>
                      <Edit />
                    </IconButton>
                    <IconButton onClick={() => handleDeleteUser(user.id)}>
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </StyledTableContainer>

        <FormContainer>
          <Typography variant="h6" gutterBottom fontWeight={'bold'}>
            {editingUser ? 'Gebruiker aanpassen' : 'Nieuwe gebruiker aanmaken'}
          </Typography>
          {validationErrors.length > 0 && (
            <Alert severity="error">
              {validationErrors.map((error, index) => (
                <div key={index}>{error}</div>
              ))}
            </Alert>
          )}
          <TextField
            label="Voornaam"
            value={newFirstName}
            onChange={(e) => setNewFirstName(e.target.value)}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Achternaam"
            value={newLastName}
            onChange={(e) => setNewLastName(e.target.value)}
            fullWidth
            margin="normal"
          />
          {!editingUser && (
            <TextField
              label="Wachtwoord"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              fullWidth
              margin="normal"
            />
          )}
          <Select
            value={newDifficulty ? 'Extra Hulp' : 'Geen Hulp'}
            onChange={(e) => setNewDifficulty(e.target.value === 'Extra Hulp')}
            fullWidth
            margin="normal"
          >
            <MenuItem value="Geen Hulp">Geen Hulp</MenuItem>
            <MenuItem value="Extra Hulp">Extra Hulp</MenuItem>
          </Select>
          <Box display="flex" alignItems="center" mt={2}>
            <Typography sx={{ marginLeft: 1 }}>Actief:</Typography>
            <Switch
              checked={newActive}
              onChange={(e) => setNewActive(e.target.checked)}
              color="secondary"
            />
            <Typography sx={{ marginLeft: 2 }}>Admin:</Typography>
            <Switch
              checked={newIsAdmin}
              onChange={(e) => setNewIsAdmin(e.target.checked)}
              color="secondary"
            />
          </Box>
          <Box display="flex" alignItems="center" mt={2} mb={2}>
            <Button
              variant="contained"
              component="label"
              sx={{ marginRight: 2 }}
            >
              Upload Afbeelding
              <input type="file" hidden onChange={handleImageChange} />
            </Button>
            {newImageName && <Typography>{newImageName}</Typography>}
          </Box>

          <Button
            variant="contained"
            color="primary"
            onClick={handleCreateUser}
            sx={{ marginTop: 2 }}
          >
            {editingUser ? 'Aanpassen' : 'Aanmaken'}
          </Button>
          {editingUser && (
            <Button
              variant="outlined"
              color="secondary"
              onClick={resetForm}
              sx={{ marginTop: 2 }}
            >
              Nieuwe Gebruiker aanmaken
            </Button>
          )}
        </FormContainer>
      </Content>
    </DashboardContainer>
  );
};

export default DashboardUserPage;
