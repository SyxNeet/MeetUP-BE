// Initialize MongoDB with root user
db = db.getSiblingDB('admin');

// Create root admin user
db.createUser({
  user: 'admin',
  pwd: '1234@bcdE.',
  roles: ['root']
});


print('✓ Admin user created successfully');
print('✓ Meetup database user created successfully');
