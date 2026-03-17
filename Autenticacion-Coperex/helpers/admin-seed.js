import { User } from '../src/users/user.model.js';
import { ADMIN_ROLE } from './role-constants.js';
import { createNewUser, markEmailAsVerified } from './user-db.js';
import { setUserSingleRole } from './role-db.js';
import { hashPassword } from '../utils/password-utils.js';
import { sequelize } from '../configs/db.js';

/**
 * Crea o sincroniza el usuario administrador por defecto
 * Credenciales por defecto:
 * - Email: admin@coperex.com
 * - Password: Admin123!
 */
export const seedAdminUser = async () => {
  const adminEmail = 'admin@coperex.com';
  const adminPassword = 'Admin123!';

  try {
    // Verificar si ya existe un admin
    const existingAdmin = await User.findOne({
      where: { Email: adminEmail },
    });

    if (existingAdmin) {
      const hashedPassword = await hashPassword(adminPassword);

      await User.update(
        {
          Password: hashedPassword,
          Status: true,
        },
        { where: { Id: existingAdmin.Id } }
      );

      await markEmailAsVerified(existingAdmin.Id);
      await setUserSingleRole(existingAdmin, ADMIN_ROLE, sequelize);

      console.log('✓ Usuario administrador sincronizado exitosamente');
      console.log(`  Email: ${adminEmail}`);
      console.log(`  Password: ${adminPassword}`);
      return;
    }

    // Crear el usuario admin usando la función existente
    const adminUser = await createNewUser({
      name: 'Admin',
      surname: 'GestorDeOpiniones',
      username: 'admin',
      email: adminEmail,
      password: adminPassword,
      phone: '99999999',
      profilePicture: null, // Usa el avatar por defecto
    });

    // Actualizar el status a true (cuenta activada)
    await User.update(
      { Status: true },
      { where: { Id: adminUser.Id } }
    );

    // Actualizar email a verificado
    await markEmailAsVerified(adminUser.Id);

    // Asegurar que el rol sea ADMIN_ROLE
    await setUserSingleRole(adminUser, ADMIN_ROLE, sequelize);

    console.log('✓ Usuario administrador creado exitosamente');
    console.log(`  Email: ${adminEmail}`);
    console.log(`  Password: ${adminPassword}`);
    console.log('  ⚠️  IMPORTANTE: Cambia la contraseña después del primer login');
  } catch (error) {
    console.error('Error creando usuario administrador:', error);
    throw error;
  }
};
