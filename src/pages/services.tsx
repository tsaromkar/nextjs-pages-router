import { useRouter } from 'next/router';

export default function Services() {
    const router = useRouter();
    const name = router.query.name;

    return (
        <div>
            This is the services page.
            {name && <div>Our services for {name}!</div>}
        </div>
    );
}