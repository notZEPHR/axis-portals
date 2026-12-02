import {redirect} from "next/navigation";

const Page = () => {
    const user = { id: 1, role: "admin" }
    // if (!user) {
    //     redirect("/sign-in");
    // }

    if (user.role === "admin") {
        redirect(`/admin/${user.id}`);
    }

    // redirect(`/client/${user.id}`);
}
export default Page
