"use server";
import { db } from "@/lib/db";
import { auth, clerkClient, currentUser } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import { isDemoUser, DEMO_DISABLED_MESSAGE } from "@/lib/demo";
import { isAdmin, isSignupRole } from "@/lib/access";
import { getViewer } from "@/lib/guard";

export async function createUser(name: string, role: string, location: string, mobile: string) {
  const user = await currentUser();
  if (!user) redirect("/sign-in");
  if (isDemoUser(user.id) || !isSignupRole(role)) redirect("/dashboard");

  try {
    await db.user.create({
      data: {
        id: user.id,
        name: (name || `${user.firstName ?? ""} ${user.lastName ?? ""}`).trim().slice(0, 80),
        email: user.emailAddresses[0].emailAddress,
        role,
        profileImage: user.imageUrl,
        location: location.slice(0, 120),
        mobile: mobile.slice(0, 13),
      },
    });
  } catch (e) {
    console.error("Could not create the profile");
  }
  redirect("/dashboard");
}

export async function deleteUser(id: string) {
  if (!isAdmin(await getViewer())) return { error: "Only an admin can remove accounts." };
  if (isDemoUser(auth().userId) || isDemoUser(id)) {
    return { error: DEMO_DISABLED_MESSAGE };
  }
  try {
    await db.payment.deleteMany({
      where: {
        userId: id,
      },
    });

    const testResults = await db.testResult.findMany({
      where: {
        userId: id,
      },
    });

    for (let testResult of testResults) {
      await db.questionResult.deleteMany({
        where: {
          testResultId: testResult.id,
        },
      });
    }

    await db.testResult.deleteMany({
      where: {
        userId: id,
      },
    });

    const tests = await db.test.findMany({
      where: {
        userId: id,
      },
    });

    for (let test of tests) {
      await db.question.deleteMany({
        where: {
          testId: test.id,
        },
      });
    }

    await db.test.deleteMany({
      where: {
        userId: id,
      },
    });

    await db.user.delete({
      where: {
        id: id,
      },
    });

  } catch (e) {
  }
  redirect("/dashboard/test-takers");
}

export async function deleteInstructor(id: string) {
  if (!isAdmin(await getViewer())) return { error: "Only an admin can remove accounts." };
  if (isDemoUser(auth().userId) || isDemoUser(id)) {
    return { error: DEMO_DISABLED_MESSAGE };
  }
  try {
    const tests = await db.test.findMany({
      where: {
        userId: id,
      },
    });

    for (let test of tests) {
      await db.question.deleteMany({
        where: {
          testId: test.id,
        },
      });

      await db.payment.deleteMany({
        where: {
          testId: test.id,
        },
      });
    }

    const testResults = await db.testResult.findMany({
      where: {
        userId: id,
      },
    });

    for (let testResult of testResults) {
      await db.questionResult.deleteMany({
        where: {
          testResultId: testResult.id,
        },
      });
    }

    await db.testResult.deleteMany({
      where: {
        userId: id,
      },
    });

    await db.test.deleteMany({
      where: {
        userId: id,
      },
    });

    await db.payment.deleteMany({
      where: {
        userId: id,
      },
    });

    await clerkClient.users.deleteUser(id);
    await db.user.delete({
      where: {
        id: id,
      },
    });
  } catch (e) {
  }
  redirect("/dashboard/instructors");
}
