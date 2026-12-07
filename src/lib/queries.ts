import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs";

export async function getRecentTestResultsbyTestTaker() {
  const { userId } = auth();
  const results = await db.testResult.findMany({
    where: {
      userId: userId as string,
    },
    include: {
      test: true,
    },
    orderBy: {
      createdAt: "desc",
    },
    take: 5,
  });

  return results;
}

export async function getRecentTestResult(testId: number) {
  const { userId } = auth();
  const result = await db.testResult.findFirst({
    where: {
      testId: Number(testId),
      userId: userId as string,
    },
    include: {
      questions: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return result;
}

export async function getAllTests() {
  try {
    const tests = await db.test.findMany();
    return tests;
  } catch (error) {
    console.error(error);
  }
}

export async function getSpecificTest(testId: number) {
  try {
    const test = await db.test.findUnique({
      where: {
        id: testId,
      },
      include: {
        questions: true,
      },
    });
    return test;
  } catch (error) {
    console.error(error);
  }
}

export async function getTestsByUserId(userId: string) {
  const userWithTests = await db.user.findUnique({
    where: {
      id: userId,
    },

    include: {
      test: {
        orderBy: {
          id: "desc",
        },
      },
    },
  });
  return userWithTests ? userWithTests.test : [];
}

export async function getPublishedTests(userId: string) {
  try {
    const tests = await db.test.findMany({
      where: {
        published: true,
      },
      include: {
        user: true,
      },
    });

    const payments = await db.payment.findMany({
      where: {
        userId: userId,
        status: "completed",
      },
      select: {
        testId: true,
      },
    });

    const purchasedTestIds = new Set(payments.map((payment) => payment.testId));

    const testsWithPurchaseStatus = tests.map((test) => {
      return {
        ...test,
        purchased: purchasedTestIds.has(test.id),
      };
    });

    return testsWithPurchaseStatus;
  } catch (error) {
    console.error(error);
  }
}

export async function getTotalEarningsByInstructor(userId: string) {
  try {
    const payments = await db.payment.findMany({
      where: {
        test: {
          userId: userId,
        },
        status: "completed",
      },
    });

    const totalEarnings = payments.reduce(
      (total, payment) => total + payment.amount,
      0
    );
    return totalEarnings;
  } catch (error) {
    console.error(error);
  }
}

export async function getTotalSpentByStudent(userId: string) {
  try {
    const payments = await db.payment.findMany({
      where: {
        userId: userId,
        status: "completed",
      },
    });

    const totalSpent = payments.reduce(
      (total, payment) => total + payment.amount,
      0
    );
    return totalSpent;
  } catch (error) {
    console.error(error);
  }
}

export async function getTotalTestsPurchasedByStudent(userId: string) {
  try {
    const payments = await db.payment.findMany({
      where: {
        userId: userId,
        status: "completed",
      },
    });

    return payments.length;
  } catch (error) {
    console.error(error);
  }
}

export async function getRecentlyPurchasedTestsByStudent(userId: string) {
  try {
    const payments = await db.payment.findMany({
      where: {
        userId: userId,
        status: "completed",
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 5,
      include: {
        test: true,
      },
    });

    return payments;
  } catch (error) {
    console.error(error);
  }
}

export async function getAllPublishedTests() {
  try {
    const tests = await db.test.findMany({
      where: {
        published: true,
      },
      include: {
        questions: true, // Include questions if needed
        user: true, // Include user details if needed
      },
    });
    return tests;
  } catch (error) {
    console.error("Error fetching published tests:", error);
  }
}

export async function getRecentPurchasedTests() {
  try {
    const payments = await db.payment.findMany({
      where: {
        status: "completed",
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 5,
      include: {
        test: true,
        user: true,
      },
    });

    return payments;
  } catch (error) {
    console.error(error);
  }
}

export async function countPublishedTests(userId: string) {
  const totalPublishedTests = await db.test.count({
    where: {
      userId: userId,
      published: true,
    },
  });

  return totalPublishedTests;
}

export async function getPurchasedTests(instructorId: string) {
  const payments = await db.payment.findMany({
    where: {
      status: "completed",
      test: {
        userId: instructorId,
      },
    },
    include: {
      user: true,
      test: true,
    },
    orderBy: {
      createdAt: "desc",
    },
    take: 5,
  });


  return payments;
}

export async function getRecentAddedTestsbyInstructor(userId: string) {
  const tests = await db.test.findMany({
    where: {
      userId: userId,
    },
    orderBy: {
      id: "desc",
    },
    take: 5,
  });

  return tests;
}

export async function getRole() {
  const { userId } = auth();
  try {
    const existingUser = await db.user.findUnique({
      where: {
        id: userId as string,
      },
    });

    if (existingUser) return existingUser?.role;
  } catch (e) {
  }
}

export async function getUserById(id: string) {
  try {
    const user = await db.user.findUnique({
      where: {
        id: id,
      },
    });
    return user;
  } catch (e) {
  }
}

export async function getRecentUsers() {
  try {
    const users = await db.user.findMany({
      where: {
        role: {
          not: 'admin',
        },
      },
      orderBy: {
        joinedAt: "desc",
      },
      take: 5,
    });
    return users;
  } catch (e) {
  }
}

export async function getTotalStudents() {
  try {
    const totalStudents = await db.user.count({
      where: {
        role: "student",
      },
    });
    return totalStudents;
  } catch (e) {
  }
}
