import { Role, UserRole } from '../src/auth/role.model.js';
import { User } from '../src/users/user.model.js';
import { ALLOWED_ROLES, ADMIN_ROLE } from './role-constants.js';
import { Op } from 'sequelize';

export const seedRoles = async () => {
  const [adminRole] = await Role.findOrCreate({
    where: { Name: ADMIN_ROLE },
    defaults: { Name: ADMIN_ROLE },
  });

  const allUsers = await User.findAll({ attributes: ['Id'] });

  await UserRole.destroy({ where: {} });

  await Role.destroy({
    where: {
      Name: {
        [Op.notIn]: ALLOWED_ROLES,
      },
    },
  });

  if (allUsers.length > 0) {
    await UserRole.bulkCreate(
      allUsers.map((user) => ({
        UserId: user.Id,
        RoleId: adminRole.Id,
      }))
    );
  }
};
