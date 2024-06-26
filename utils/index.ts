


export const goTo = (path: string) => {

    const localePath = useLocalePath();
    const router = useRouter();

    router.push(localePath(path))
}