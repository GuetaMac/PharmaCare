const bcrypt = require("bcrypt");

const passwords = {
  manager: "manager123",
  owner: "owner123",
};

const saltRounds = 10;

async function hashPasswords() {
  for (const role in passwords) {
    const plain = passwords[role];
    const hashed = await bcrypt.hash(plain, saltRounds);
    console.log(`${role} hashed password: ${hashed}`);
  }
}

hashPasswords();
