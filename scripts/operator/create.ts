import { hashPassword, verifyPassword } from 'src/utils';

(async () => {
  const hashedPassword = await hashPassword('123456');
  console.log(`Hashed Password: ${hashedPassword}`);

  const verifiedPassword = await verifyPassword(hashedPassword, '123456');
  console.log(verifiedPassword ? 'Password matched' : 'Password does not match');
})();
