// index.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // 🔹 CREATE
  const newUser = await prisma.user.create({
    data: {
      name: '홍길동',
      email: 'hong@example.com',
    },
  });
  console.log('✅ 사용자 생성:', newUser);

  // 🔹 READ
  const allUsers = await prisma.user.findMany();
  console.log('📋 전체 사용자 목록:', allUsers);

  // 🔹 UPDATE
  const updatedUser = await prisma.user.update({
    where: { id: newUser.id },
    data: { name: '홍길순' },
  });
  console.log('✏️ 수정된 사용자:', updatedUser);

  // 🔹 DELETE
  const deletedUser = await prisma.user.delete({
    where: { id: newUser.id },
  });
  console.log('🗑️ 삭제된 사용자:', deletedUser);
}

// 실행
main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
