import { prisma } from "./lib/prisma";



async function run() {
    // const createUser = await prisma.user.create({
    //     data: {
    //         name: "Raisa",
    //         email: "Raisa@example.com",
    //         role: "USER",
    //     }
    // })
    // console.log("createdUser", createUser)


    // const createdPost = await prisma.post.create({
    //     data: {
    //         title: "My First Post",
    //         content: "This is the content of my first post.",
    //         authorId: createUser.id
    //     }
    // })

    // console.log("createdPost", createdPost)


    // const createdProfile = await prisma.profile.create({
    //     data: {
    //         bio: "This is my bio.",
    //         userId: createUser.id
    //     }
    // })
    // console.log("createdProfile", createdProfile)



    // const user = await prisma.user.findMany({
    //     include: {
    //         posts: true,
    //         profile: true
    //     }
    // })
    // console.dir(user, { depth: Infinity })



    //update user data
    // const updatedUser = await prisma.user.update({
    //     where: {
    //         id: 1
    //     },
    //     data: {
    //         name: "Raisa Updated",
    //         email: "RaisaUpdated@example.com"
    //     }
    // })
    //  console.log("updatedUser",updatedUser)



    const deletedUser = await prisma.user.delete({
        where: {
            id: 2
        }
    })
    console.log("deletedUser", deletedUser)

}

run()

