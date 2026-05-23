import { useRouter } from 'next/router';

export default function Floors() {
    const router = useRouter();
    const { floors } = router.query;

    return (
        <div>
            This is the floors page.
            {floors && <div>Floors: {floors}</div>}
        </div>
    );
}