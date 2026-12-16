import bcrypt from 'bcrypt';

const users = [
  {
    id: 1,
    username: 'Yurii',
    email: 'yurii@example.com',
    password: bcrypt.hashSync('user1234', 10),
    role: 'user',
  },
  {
    id: 2,
    username: 'Admin',
    email: 'admin@example.com',
    password: bcrypt.hashSync('admin1234', 10),
    role: 'admin',
  },
];

export default users;
